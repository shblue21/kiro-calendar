import { useAppApi, useAppInfo } from "@kirocrew/app-sdk";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Notice } from "../i18n/notice.ts";
import { notice } from "../i18n/notice.ts";
import { collectionNotice, errorNotice } from "./api";
import { applySavedItem } from "./records";
import {
  parseItemsResponse,
  parseConnectionsResponse,
  parsePreferencesResponse,
  parseEventsResponse,
} from "./responses";
import {
  CREW_DESTINATION,
  type CalendarItem,
  type CalendarEvent,
  type Connection,
  type CalendarPreferences as Preferences,
} from "./types";

type RefreshSource = "timezone" | "records" | "connection" | "preferences";
type RefreshPhase = "idle" | "sources" | "events";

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
  setFeedback: (value: Notice | null, tone?: "info" | "error") => void,
) {
  const api = useRef(useAppApi()),
    { name } = useAppInfo();
  const base = `/api/apps/${name}`;
  const [records, setRecords] = useState<CalendarItem[]>([]),
    [events, setEvents] = useState<CalendarEvent[]>([]),
    [connections, setConnections] = useState<Connection[]>([]);
  const [recordError, setRecordError] = useState<Notice | null>(null),
    [eventError, setEventError] = useState<Notice | null>(null),
    [connectionError, setConnectionError] = useState<Notice | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshPhase, setRefreshPhase] = useState<RefreshPhase>("idle");
  const [eventRefresh, setEventRefresh] = useState(0);
  const eventRefreshPending = useRef(false);
  const previousLinks = useRef(new Set<string>());
  const [preferences, setPreferences] = useState<Preferences>({
    defaultDestination: CREW_DESTINATION,
    showCrew: true,
  });
  const [preferencesReady, setPreferencesReady] = useState(false);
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
  const selected = JSON.stringify(
    connections.map((c) => [c.id, c.state, c.selectedCalendarIds]),
  );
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
        setLoading(false);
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
  const loadPreferences = useCallback(async () => {
    const seq = ++preferenceSequence.current;
    pendingSources.current?.add("preferences");
    try {
      const body = parsePreferencesResponse(
        await api.current.get(`${base}/calendar/preferences`),
      );
      if (seq === preferenceSequence.current) {
        setPreferences(body.preferences);
        setPreferencesReady(true);
      }
    } catch (error) {
      if (seq === preferenceSequence.current)
        setFeedback(
          notice("settings.loadError", { error: errorNotice(error) }),
          "error",
        );
    } finally {
      if (seq === preferenceSequence.current) finishSource("preferences");
    }
  }, [base, setFeedback, finishSource]);
  const loadEvents = useCallback(async () => {
    const seq = ++eventSequence.current;
    try {
      if (!connections.some((c) => c.selectedCalendarIds.length)) {
        setEvents([]);
        setEventError(null);
        return;
      }
      const body = parseEventsResponse(
        await api.current.get(
          `${base}/calendar/events?start=${encodeURIComponent(rangeStart)}&end=${encodeURIComponent(rangeEnd)}`,
        ),
      );
      if (seq === eventSequence.current) {
        setEvents(body.events);
        setEventError(collectionNotice(body.errors));
      }
    } catch (error) {
      if (seq === eventSequence.current) {
        setEvents([]);
        setEventError(notice("calendar.lookupError", { error: errorNotice(error) }));
      }
    } finally {
      if (seq === eventSequence.current)
        setRefreshPhase((phase) => (phase === "events" ? "idle" : phase));
    }
  }, [base, rangeStart, rangeEnd, selected]);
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
  useEffect(() => {
    setEvents([]);
    setEventError(null);
  }, [loadEvents]);
  // Wait for the latest range, calendar selection and external links before querying.
  const waitingForSources = loading || refreshPhase === "sources";
  useEffect(() => {
    if (waitingForSources) {
      eventSequence.current++;
      return;
    }
    void loadEvents();
  }, [loadEvents, eventRefresh, waitingForSources]);
  const deliveryChanged = useCallback(
    (item: CalendarItem) => {
      if (item.delivery || item.externalRef)
        setRecords((current) => applySavedItem(current, item));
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
    events,
    connections,
    recordError,
    eventError,
    connectionError,
    loading,
    refreshing: refreshPhase !== "idle",
    preferences,
    preferencesReady,
    loadRecords,
    loadConnection,
    loadPreferences,
    recordChanged,
    deliveryChanged,
    refreshTimezone,
    refresh,
  };
}
