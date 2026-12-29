import { SettingsPage } from "./settings/SettingsLayout";
import { ControlCell } from "./layout/Controls";
import { WorkspacePage } from "./layout/WorkspacePage";
import type { EventSeed } from "./calendar/creation";
import { useAppApi, useAppInfo, useChatLauncher } from "@kirocrew/app-sdk";
import { Btn, PageHeader, SegmentedControl } from "@kirocrew/app-sdk/ui";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useId,
} from "react";
import { CalendarPage } from "./calendar/CalendarPage";
import { dateKey, dayOffset, monday, shift } from "./calendar/dates";
import { calendarRange } from "./calendar/period";
import {
  dateRangeInstants,
  eventStartDates,
  zonedDay,
  zonedInput,
} from "./calendar/time";
import type { CalendarLayout, CalendarView } from "./calendar/types";
import { t } from "./i18n/index.ts";
import { formatDate } from "./i18n/format.ts";
import type { Notice } from "./i18n/notice.ts";
import { notice, NoticeError, renderNotice } from "./i18n/notice.ts";
import { useLocale } from "./i18n/useLocale";
import { errorNotice, renderCalendarErrors } from "./live/api";
import { parseTimezoneResponse, parseItemResponse } from "./live/responses";
import { useCalendarData } from "./live/useCalendarData";
import { CalendarConnections } from "./live/CalendarConnections";
import { CalendarPreferences } from "./live/CalendarPreferences";
import { DraftList } from "./live/DraftList";
import { EventEditor, type EventEditorState } from "./live/EventEditors";
import { ActivityPage } from "./live/ActivityPage";
import { ExternalSavePanel } from "./live/ExternalSavePanel";
import { overlapsRange } from "./live/eventFields";
import { calendarItems, eventItems, mergeCalendarItems } from "./live/projection";
import type { CalendarItem } from "./live/types";
import { can } from "./live/types";
import { AlertCircle, Plus, RotateCcw, Settings2 } from "./platform/kiro/icons";
import { ProposalSettings } from "./settings/ProposalSettings";
import styles from "./styles.css?inline";

const TIMEZONE_RETRY_MS = 4000;
const MAX_TIMEZONE_RETRIES = 4;

type EditorState = { key: string } & (
  | EventEditorState
  | { kind: "delivery"; item: CalendarItem; startImmediately: boolean }
);

export default function CalendarApp() {
  useLocale();
  const api = useRef(useAppApi()),
    { name } = useAppInfo();
  const [zone, setZone] = useState(""),
    [error, setError] = useState<Notice | null>(null);
  const timezoneSequence = useRef(0);
  const refreshTimezone = useCallback(
    async (retry?: () => void) => {
      const seq = ++timezoneSequence.current;
      try {
        const { timezone } = parseTimezoneResponse(
          await api.current.get(`/api/apps/${name}/calendar/timezone`),
        );
        if (seq === timezoneSequence.current) {
          setZone(timezone);
          setError(null);
        }
        return timezone;
      } catch (error) {
        const loadError = notice("timezone.loadError");
        const notFound =
          error instanceof Error && "status" in error && error.status === 404;
        if (seq === timezoneSequence.current) {
          if (retry && notFound) retry();
          else setError(loadError);
        }
        throw new NoticeError(loadError);
      }
    },
    [name],
  );
  useEffect(() => {
    if (zone) return;
    // Crew can load the updated UI before it registers the new timezone route.
    let attempts = 0;
    let timer: number | undefined;
    const retry = () => {
      timer = window.setTimeout(load, TIMEZONE_RETRY_MS);
    };
    const load = () => {
      window.clearTimeout(timer);
      const canRetry = !error && attempts < MAX_TIMEZONE_RETRIES;
      attempts++;
      void refreshTimezone(canRetry ? retry : undefined).catch(() => {});
    };
    if (error) window.addEventListener("focus", load);
    else load();
    return () => {
      timezoneSequence.current++;
      window.clearTimeout(timer);
      window.removeEventListener("focus", load);
    };
  }, [refreshTimezone, zone, error]);
  if (!zone)
    return (
      <div className="cc-calendar">
        <style>{styles}</style>
        <p role="status">{renderNotice(error) || t("common.loadingCalendar")}</p>
        {error && (
          <Btn onClick={() => void refreshTimezone().catch(() => {})}>
            {t("common.checkAgain")}
          </Btn>
        )}
      </div>
    );
  return <CalendarWorkspace timezone={zone} refreshTimezone={refreshTimezone} />;
}
function CalendarWorkspace({
  timezone,
  refreshTimezone: readTimezone,
}: {
  timezone: string;
  refreshTimezone: () => Promise<string>;
}) {
  const language = useLocale();
  const workspaceTabsId = useId();
  const api = useRef(useAppApi()),
    { name } = useAppInfo(),
    { openChat } = useChatLauncher();
  const base = `/api/apps/${name}`;
  const [clock, setClock] = useState(() => new Date()),
    [weekStart] = useState(() => monday(zonedDay(new Date(), timezone)));
  const [focusDate, setFocusDate] = useState(() => zonedDay(new Date(), timezone)),
    [view, setView] = useState<CalendarView>("week"),
    [layout, setLayout] = useState<CalendarLayout>("calendar");
  const [page, setPage] = useState<"calendar" | "proposals" | "activity" | "settings">(
    () =>
      new URLSearchParams(window.location.search).get("view") === "drafts"
        ? "proposals"
        : "calendar",
  );
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [jump, setJump] = useState<{
    id: string;
    serial: number;
  }>();
  const [pendingSave, setPendingSave] = useState<Pick<
    CalendarItem,
    "id" | "revision"
  > | null>(null);
  const [feedback, setFeedbackState] = useState<{
    notice: Notice;
    kind: "info" | "error" | "saved";
    undo?: CalendarItem;
  } | null>(null);
  const undo = feedback?.undo;
  const setFeedback = useCallback(
    (value: Notice | null, kind: "info" | "error" = "info") => {
      setFeedbackState(value ? { notice: value, kind } : null);
    },
    [],
  );
  const clearSaveNotice = useCallback(() => {
    setFeedbackState((current) => (current?.kind === "saved" ? null : current));
  }, []);

  const trashInFlight = useRef(false);
  const [trashBusy, setTrashBusy] = useState(false);

  const range = calendarRange(focusDate, view, weekStart, layout);
  const first = shift(weekStart, range.first),
    last = shift(weekStart, range.end);
  const { start: rangeStart, end: rangeEnd } = dateRangeInstants(
    dateKey(first),
    dateKey(last),
    timezone,
  );
  const {
    records,
    events,
    connections,
    connectionsLoading,
    externalLoading,
    recordError,
    eventError,
    connectionError,
    recordsLoading,
    refreshing,
    preferences,
    preferenceError,
    preferencesLoading,
    loadRecords,
    loadConnection,
    savePreferences,
    recordChanged,
    deliveryChanged,
    refreshTimezone,
    refresh,
  } = useCalendarData(rangeStart, rangeEnd, readTimezone, setFeedback);
  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const showCrew = preferences?.showCrew ?? false;
  useLayoutEffect(clearSaveNotice, [
    clearSaveNotice,
    page,
    view,
    layout,
    rangeStart,
    rangeEnd,
    showCrew,
    language,
    timezone,
  ]);
  const recordItems = useMemo(
    () => calendarItems(records, weekStart, range, timezone, showCrew, connections),
    [
      records,
      weekStart,
      range.first,
      range.end,
      timezone,
      showCrew,
      connections,
      language,
    ],
  );
  const externalItems = useMemo(
    () => events.flatMap((e) => eventItems(e, weekStart, range, timezone)),
    [events, weekStart, range.first, range.end, timezone, language],
  );
  const items = useMemo(
    () => mergeCalendarItems(recordItems, externalItems),
    [recordItems, externalItems],
  );
  const offset = Math.floor(dayOffset(dateKey(focusDate), weekStart) / 7);
  const wallClock = zonedInput(clock, timezone);
  const reference = {
    day: dayOffset(wallClock.slice(0, 10), weekStart),
    instant: clock.toISOString(),
  };
  function create(seed: EventSeed = { date: focusDate }) {
    if (!preferences) return;
    clearSaveNotice();
    setEditor({ key: crypto.randomUUID(), kind: "new", seed });
  }
  function edit(item: CalendarItem) {
    if (!can(item, "edit")) {
      openDelivery(item);
      return;
    }
    if (can(item, "accept") && !preferences) return;
    clearSaveNotice();
    setEditor({
      key: crypto.randomUUID(),
      kind: item.status === "proposed" ? "proposal" : "edit",
      item,
    });
  }
  function openDelivery(item: CalendarItem, startImmediately = false) {
    clearSaveNotice();
    setEditor({
      key: crypto.randomUUID(),
      item,
      kind: "delivery",
      startImmediately,
    });
  }
  function selectDraft(draft: CalendarItem) {
    const { displayDate } = eventStartDates(draft.start, timezone);
    setFocusDate(displayDate);
    setPage("calendar");
    setJump({
      id: `draft:${draft.id}@${dayOffset(dateKey(displayDate), weekStart)}`,
      serial: Date.now(),
    });
    edit(draft);
  }
  async function saved(item: CalendarItem) {
    if (item.status === "confirmed" && item.destination.connectionId !== "crew") {
      openDelivery(item, true);
    } else {
      setEditor(null);
      if (item.status === "confirmed" && !item.deletedAt && !item.externalRef)
        setPendingSave({ id: item.id, revision: item.revision });
    }
    await recordChanged(item);
  }
  function finishSaveCheck(filterNotice: Notice | null) {
    if (!pendingSave) return;
    setPendingSave(null);
    const item = records.find((r) => r.id === pendingSave.id);
    if (!item || item.revision !== pendingSave.revision) return;

    const dateNotice = (key: "calendar.savedOnDate" | "calendar.savedOutsideRange") => {
      const { localDate, displayDate } = eventStartDates(item.start, timezone);
      const date = formatDate(localDate, { dateStyle: "long" });
      if (localDate.equals(displayDate)) return notice(key, { date });
      return notice("calendar.savedOnDifferentDay", {
        date,
        displayDate: formatDate(displayDate, { dateStyle: "long" }),
      });
    };
    let message = filterNotice;
    if (page !== "calendar") message = dateNotice("calendar.savedOnDate");
    else if (preferences?.showCrew === false)
      message = notice("calendar.savedCrewHidden");
    else if (!overlapsRange(item, Date.parse(rangeStart), Date.parse(rangeEnd)))
      message = dateNotice("calendar.savedOutsideRange");
    if (!message) return;
    setFeedbackState((current) =>
      current?.undo || current?.kind === "error"
        ? current
        : { notice: message, kind: "saved" },
    );
  }
  async function changeTrash(item: CalendarItem, action: "delete" | "restore") {
    // Block a second click before React renders the disabled buttons.
    if (trashInFlight.current) return;
    trashInFlight.current = true;
    setTrashBusy(true);
    try {
      const result = parseItemResponse(
        await api.current.post(`${base}/calendar/items/${item.id}/${action}`, {
          revision: item.revision,
        }),
      );
      if (action === "delete") {
        setFeedbackState({
          notice: notice("common.eventDeleted"),
          kind: "info",
          undo: result.item,
        });
        setEditor((current) => (current?.key === editor?.key ? null : current));
      } else {
        setFeedback(notice("common.eventRestored"));
      }
      await recordChanged(result.item);
    } finally {
      trashInFlight.current = false;
      setTrashBusy(false);
    }
  }
  function restore(item: CalendarItem) {
    void changeTrash(item, "restore").catch((e) =>
      setFeedback(errorNotice(e), "error"),
    );
  }
  function origin(key?: string) {
    if (key?.startsWith("dashboard:"))
      openChat({ slotKey: key.slice("dashboard:".length) });
  }
  async function dismiss(draft: CalendarItem) {
    try {
      const result = parseItemResponse(
        await api.current.post(`${base}/calendar/items/${draft.id}/dismiss`, {
          revision: draft.revision,
        }),
      );
      await recordChanged(result.item);
    } catch (error) {
      setFeedback(errorNotice(error), "error");
    }
  }
  function actions(id: string) {
    const item = items.find((i) => i.id === id);
    if (!item) return null;
    const draft = records.find((d) => d.id === item.itemId);
    const session = draft?.origin.sessionKey || item.providerEvent?.origin?.sessionKey;
    return (
      <div className="cc-inline-actions">
        {session?.startsWith("dashboard:") && (
          <Btn onClick={() => origin(session)}>{t("common.returnToConversation")}</Btn>
        )}
        {item.storage !== "external" && draft && can(draft, "edit") && (
          <Btn
            disabled={can(draft, "accept") && !preferences}
            onClick={() => edit(draft)}
          >
            {can(draft, "accept") ? t("common.reviewAndSave") : t("common.edit")}
          </Btn>
        )}
        {draft?.status === "confirmed" && draft.destination.connectionId !== "crew" && (
          <Btn onClick={() => openDelivery(draft)}>
            {t("common.externalSaveStatus")}
          </Btn>
        )}
        {item.storage !== "external" && draft && can(draft, "delete") && (
          <Btn
            danger
            disabled={trashBusy}
            onClick={() =>
              void changeTrash(draft, "delete").catch((e) =>
                setFeedback(errorNotice(e), "error"),
              )
            }
          >
            {t("common.delete")}
          </Btn>
        )}
      </div>
    );
  }
  function renderLoadError(...errors: (Notice | null)[]) {
    const message = renderCalendarErrors(...errors);
    if (!message) return null;
    return (
      <div className="cc-feedback cc-feedback--error" role="alert">
        <AlertCircle size={16} aria-hidden="true" />
        {message}
        <Btn disabled={refreshing} onClick={refresh}>
          {t("common.checkAgain")}
        </Btn>
      </div>
    );
  }
  const editorDestination =
    preferences?.defaultDestination ??
    (editor && editor.kind !== "new" ? editor.item.destination : null);
  const visibleDrafts = records.filter((d) => d.status === "proposed" && !d.deletedAt);
  const draftCount =
    recordsLoading || (recordError && !visibleDrafts.length)
      ? undefined
      : visibleDrafts.length;
  const calendarStatus = recordsLoading
    ? "loading"
    : preferencesLoading || externalLoading
      ? "partial"
      : "ready";
  return (
    <div className="cc-calendar">
      <style>{styles}</style>
      <header className="cc-app-header">
        <PageHeader
          title={<h1 className="cc-app-title">Calendar</h1>}
          subtitle={timezone}
          actions={
            <>
              <ControlCell>
                <Btn
                  aria-label={t("common.refreshEvents")}
                  disabled={refreshing}
                  onClick={refresh}
                >
                  <RotateCcw size={14} />
                </Btn>
              </ControlCell>
              <ControlCell>
                <Btn disabled={!preferences} onClick={() => create()}>
                  <Plus size={15} />
                  {t("common.addEvent")}
                </Btn>
              </ControlCell>
              <ControlCell>
                <Btn
                  aria-label={t("common.calendarSettings")}
                  aria-pressed={page === "settings"}
                  onClick={() => setPage(page === "settings" ? "calendar" : "settings")}
                >
                  <Settings2 size={16} />
                </Btn>
              </ControlCell>
            </>
          }
        />
      </header>
      <nav className="cc-work-nav" aria-label={t("navigation.label")}>
        <SegmentedControl
          ariaLabel={t("navigation.label")}
          layoutId={workspaceTabsId}
          collapse={false}
          value={page}
          onChange={setPage}
          segments={[
            { key: "calendar", label: t("common.calendar") },
            {
              key: "proposals",
              label: t("navigation.proposals"),
              count: draftCount,
            },
            { key: "activity", label: t("navigation.activity") },
          ]}
        />
      </nav>
      {feedback && (
        <div
          className={`cc-feedback ${feedback.kind === "error" ? "cc-feedback--error" : ""}`}
          role={feedback.kind === "error" ? "alert" : "status"}
        >
          {feedback.kind === "error" && <AlertCircle size={16} aria-hidden="true" />}
          {renderNotice(feedback.notice)}
          {undo && (
            <Btn disabled={trashBusy} onClick={() => restore(undo)}>
              {t("common.undo")}
            </Btn>
          )}
          <Btn
            aria-label={t("common.dismissMessage")}
            onClick={() => setFeedback(null)}
          >
            ×
          </Btn>
        </div>
      )}
      <div
        className="cc-route-panel"
        hidden={page !== "calendar"}
        role="region"
        aria-label={t("common.calendar")}
      >
        <CalendarPage
          timezone={timezone}
          items={items}
          savedId={pendingSave?.id}
          onSaveChecked={finishSaveCheck}
          onFiltersChange={clearSaveNotice}
          weekStart={weekStart}
          referenceTime={reference}
          view={view}
          layout={layout}
          onView={setView}
          onLayout={setLayout}
          focusDate={focusDate}
          onFocusDate={setFocusDate}
          offset={offset}
          jump={jump}
          status={calendarStatus}
          refreshing={refreshing}
          onReload={refresh}
          onAdd={create}
          eventActions={actions}
          loadError={renderLoadError(
            recordError,
            eventError,
            connectionError,
            preferenceError,
          )}
        />
      </div>
      <SettingsPage title={t("common.settings")} hidden={page !== "settings"}>
        {page === "settings" && <ProposalSettings />}
        {renderLoadError(preferenceError)}
        {preferences && (
          <CalendarPreferences
            value={preferences}
            connections={connections}
            onSave={savePreferences}
          />
        )}
        <CalendarConnections
          loading={connectionsLoading}
          connections={connections}
          error={connectionError}
          onRefresh={loadConnection}
        />
      </SettingsPage>
      {page === "proposals" && (
        <WorkspacePage label={t("navigation.proposals")}>
          <DraftList
            loading={recordsLoading}
            drafts={visibleDrafts}
            timezone={timezone}
            error={recordError}
            onRefresh={() => void loadRecords()}
            onSelect={selectDraft}
            onDismiss={(d) => void dismiss(d)}
            onOrigin={origin}
          />
        </WorkspacePage>
      )}
      {page === "activity" && (
        <ActivityPage
          loading={recordsLoading}
          records={records}
          timezone={timezone}
          error={recordError}
          trashBusy={trashBusy}
          onOpenDelivery={openDelivery}
          onRestore={restore}
        />
      )}
      {editor &&
        (editor.kind === "delivery" ? (
          <ExternalSavePanel
            connections={connections}
            refreshTimezone={refreshTimezone}
            key={editor.key}
            item={editor.item}
            timezone={timezone}
            startImmediately={editor.startImmediately}
            onClose={() => setEditor(null)}
            onChanged={deliveryChanged}
            onEdit={edit}
            deleteDisabled={trashBusy}
            onDelete={(item) => changeTrash(item, "delete")}
          />
        ) : (
          editorDestination && (
            <EventEditor
              editor={editor}
              refreshTimezone={refreshTimezone}
              key={editor.key}
              date={focusDate}
              timezone={timezone}
              connections={connections}
              defaultDestination={editorDestination}
              onClose={() => setEditor(null)}
              onSaved={saved}
            />
          )
        ))}
    </div>
  );
}
