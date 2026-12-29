import { useAppApi, useAppInfo } from "@kirocrew/app-sdk";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Notice } from "../i18n/notice.ts";
import { notice } from "../i18n/notice.ts";
import { collectionNotice, errorNotice } from "./api";
import { applySavedItem, selectPreferences } from "./records";
import {
  parseItemsResponse,
  parseConnectionsResponse,
  parsePreferencesResponse,
  parseEventsResponse,
} from "./responses";
import type {
  CalendarItem,
  CalendarEvent,
  Connection,
  CalendarPreferences as Preferences,
  PreferenceChange,
} from "./types";

type RefreshSource = "timezone" | "records" | "connection" | "preferences";
type RefreshPhase = "idle" | "sources" | "events";
type EventResult = {
  key: string;
  events: readonly CalendarEvent[];
  error: Notice | null;
};
const EMPTY_EVENTS: readonly CalendarEvent[] = [];

function externalLinks(items: readonly CalendarItem[]) {
  const links = new Set<string>();
  for (const { id, externalRef } of items) {
    if (!externalRef) continue;
    const { connectionId, calendarId, eventId } = externalRef;
    links.add(JSON.stringify([id, connectionId, calendarId, eventId]));
  }
  return links;
}

/** Owns calendar query snapshots and refreshes; editors and navigation stay in the workspace. */
export function useCalendarData(
  rangeStart: string,
  rangeEnd: string,
  readTimezone: () => Promise<string>,
  setFeedback: (value: Notice | null, kind?: "info" | "error") => void,
) {
  const api = useRef(useAppApi()),
    { name } = useAppInfo();
  const base = `/api/apps/${name}`;
  const [records, setRecords] = useState<CalendarItem[]>([]),
    [eventResult, setEventResult] = useState<EventResult | null>(null),
    [connections, setConnections] = useState<Connection[] | null>(null);
  const [recordError, setRecordError] = useState<Notice | null>(null),
    [connectionError, setConnectionError] = useState<Notice | null>(null);
  const [recordsLoading, setRecordsLoading] = useState(true);
  const [refreshPhase, setRefreshPhase] = useState<RefreshPhase>("idle");
  const [eventRefresh, setEventRefresh] = useState(0);
  const eventRefreshPending = useRef(false);
  const previousLinks = useRef(new Set<string>());
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [preferenceError, setPreferenceError] = useState<Notice | null>(null);
  const recordSequence = useRef(0),
    eventSequence = useRef(0),
    connectionSequence = useRef(0),
    preferenceSequence = useRef(0);
  const pendingSources = useRef<Set<RefreshSource> | null>(null);
  const finishSource = useCallback((source: RefreshSource) => {
    const pending = pendingSources.current;
    if (!pending) return;
    pending.delete(source);
    if (pending.size > 0) return;
    pendingSources.current = null;
    setRefreshPhase("events");
  }, []);
  const timezoneSequence = useRef(0);
  const refreshTimezone = useCallback(async () => {
    const seq = ++timezoneSequence.current;
    pendingSources.current?.add("timezone");
    try {
      return await readTimezone();
    } catch (error) {
      if (seq === timezoneSequence.current && pendingSources.current)
        setFeedback(errorNotice(error), "error");
      throw error;
    } finally {
      if (seq === timezoneSequence.current) finishSource("timezone");
    }
  }, [readTimezone, finishSource, setFeedback]);
  useEffect(() => {
    const handleFocus = () => void refreshTimezone().catch(() => {});
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [refreshTimezone]);
  const shouldLoadEvents =
    rangeStart !== rangeEnd &&
    (connections?.some((c) => c.selectedCalendarIds.length) ?? false);
  const eventKey = JSON.stringify([
    base,
    rangeStart,
    rangeEnd,
    connections?.map((c) => [c.id, c.state, c.selectedCalendarIds]),
  ]);
  const currentEvents =
    shouldLoadEvents && eventResult?.key === eventKey ? eventResult : null;
  const loadRecords = useCallback(async () => {
    const seq = ++recordSequence.current;
    pendingSources.current?.add("records");
    try {
      const body = parseItemsResponse(await api.current.get(`${base}/calendar/items`));
      if (seq === recordSequence.current) {
        // Delivery can finish after its panel closes, without changing the revision.
        const previous = previousLinks.current;
        const next = externalLinks(body.items);
        previousLinks.current = next;
        if (!pendingSources.current && !eventRefreshPending.current) {
          const linksChanged =
            next.size !== previous.size || [...next].some((key) => !previous.has(key));
          if (linksChanged) eventRefreshPending.current = true;
        }
        setRecords(body.items);
        setRecordError(collectionNotice(body.errors));
      }
    } catch (error) {
      if (seq === recordSequence.current)
        setRecordError(notice("calendar.loadError", { error: errorNotice(error) }));
    } finally {
      if (seq === recordSequence.current) {
        setRecordsLoading(false);
        // Manual refresh already schedules the external query.
        if (eventRefreshPending.current) {
          eventRefreshPending.current = false;
          if (!pendingSources.current) setEventRefresh((version) => version + 1);
        }
        finishSource("records");
      }
    }
  }, [base, finishSource]);
  const loadConnection = useCallback(async () => {
    const seq = ++connectionSequence.current;
    pendingSources.current?.add("connection");
    try {
      const body = parseConnectionsResponse(
        await api.current.get(`${base}/calendar/connection`),
      );
      if (seq === connectionSequence.current) {
        setConnections(body.connections);
        setConnectionError(null);
      }
    } catch (error) {
      if (seq === connectionSequence.current) {
        setConnectionError(
          notice("calendar.connectionLoadError", { error: errorNotice(error) }),
        );
        setConnections([]);
      }
    } finally {
      if (seq === connectionSequence.current) finishSource("connection");
    }
  }, [base, finishSource]);
  const applyPreferences = useCallback((incoming: Preferences, seq: number) => {
    const superseded = seq !== preferenceSequence.current;
    setPreferences((current) => selectPreferences(current, incoming, superseded));
  }, []);
  const loadPreferences = useCallback(async () => {
    const seq = ++preferenceSequence.current;
    pendingSources.current?.add("preferences");
    try {
      const body = parsePreferencesResponse(
        await api.current.get(`${base}/calendar/preferences`),
      );
      applyPreferences(body.preferences, seq);
      if (seq === preferenceSequence.current) setPreferenceError(null);
    } catch (error) {
      if (seq === preferenceSequence.current) {
        setPreferenceError(notice("settings.loadError", { error: errorNotice(error) }));
      }
    } finally {
      if (seq === preferenceSequence.current) finishSource("preferences");
    }
  }, [base, finishSource, applyPreferences]);
  async function savePreferences(change: PreferenceChange) {
    const seq = preferenceSequence.current;
    const body = parsePreferencesResponse(
      await api.current.put(`${base}/calendar/preferences`, change),
    );
    applyPreferences(body.preferences, seq);
    // A refresh started during the save may have seen a newer change.
    if (seq !== preferenceSequence.current) return loadPreferences();
    setPreferenceError(null);
    preferenceSequence.current++;
    finishSource("preferences");
  }
  const loadEvents = useCallback(async () => {
    const seq = ++eventSequence.current;
    try {
      if (!shouldLoadEvents) {
        setEventResult(null);
        return;
      }
      const body = parseEventsResponse(
        await api.current.get(
          `${base}/calendar/events?start=${encodeURIComponent(rangeStart)}&end=${encodeURIComponent(rangeEnd)}`,
        ),
      );
      if (seq === eventSequence.current) {
        setEventResult({
          key: eventKey,
          events: body.events,
          error: collectionNotice(body.errors),
        });
      }
    } catch (error) {
      if (seq === eventSequence.current) {
        setEventResult({
          key: eventKey,
          events: EMPTY_EVENTS,
          error: notice("calendar.lookupError", { error: errorNotice(error) }),
        });
      }
    } finally {
      if (seq === eventSequence.current)
        setRefreshPhase((phase) => (phase === "events" ? "idle" : phase));
    }
  }, [base, rangeStart, rangeEnd, eventKey, shouldLoadEvents]);
  useEffect(() => {
    void loadRecords();
    void loadConnection();
    void loadPreferences();
  }, [loadRecords, loadConnection, loadPreferences]);
  function refresh() {
    setRefreshPhase((phase) => (phase === "idle" ? "sources" : phase));
  }
  useEffect(() => {
    if (refreshPhase !== "sources") return;
    // A newer request for the same source takes over its place in this refresh.
    pendingSources.current = new Set([
      "timezone",
      "records",
      "connection",
      "preferences",
    ]);
    void refreshTimezone().catch(() => {});
    void loadRecords();
    void loadConnection();
    void loadPreferences();
  }, [refreshPhase, refreshTimezone, loadRecords, loadConnection, loadPreferences]);
  // Wait for the latest range, calendar selection and external links before querying.
  const waitingForSources = recordsLoading || refreshPhase === "sources";
  useEffect(() => {
    if (waitingForSources) {
      eventSequence.current++;
      return;
    }
    void loadEvents();
  }, [loadEvents, eventRefresh, waitingForSources]);
  const deliveryChanged = useCallback(
    (item: CalendarItem, before?: CalendarItem) => {
      setRecords((current) => applySavedItem(current, item, before));
      eventRefreshPending.current = true;
      return loadRecords();
    },
    [loadRecords],
  );
  function recordChanged(item: CalendarItem) {
    // A replay can return an item already linked to an external event.
    if (item.externalRef) return deliveryChanged(item);
    setRecords((current) => applySavedItem(current, item));
    return loadRecords();
  }
  return {
    records,
    events: currentEvents?.events ?? EMPTY_EVENTS,
    connections: connections ?? [],
    connectionsLoading: connections === null,
    externalLoading:
      connections === null || (shouldLoadEvents && currentEvents === null),
    recordError,
    eventError: currentEvents?.error ?? null,
    connectionError,
    recordsLoading,
    refreshing: refreshPhase !== "idle",
    preferences,
    preferenceError,
    preferencesLoading: preferences === null && preferenceError === null,
    loadRecords,
    loadConnection,
    savePreferences,
    recordChanged,
    deliveryChanged,
    refreshTimezone,
    refresh,
  };
}
