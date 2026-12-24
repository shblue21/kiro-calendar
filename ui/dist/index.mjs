var Dl = Object.defineProperty;
var El = (t, e, n) => e in t ? Dl(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Mn = (t, e, n) => El(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as E, Fragment as ln } from "react/jsx-runtime";
import { useId as jo, useRef as le, useState as L, useLayoutEffect as wi, useCallback as yt, Fragment as kl, useEffect as Ye, useMemo as xo } from "react";
import { useLanguageGeneration as Tl, activeLocale as _l, useAppApi as qt, useAppInfo as Zt, useChatLauncher as Ml } from "@kirocrew/app-sdk";
import { Badge as Ki, Input as Fo, Btn as U, SegmentedControl as zs, Toggle as Nl, PageHeader as Rl } from "@kirocrew/app-sdk/ui";
import * as Ia from "lucide-react";
function Eo({ label: t, hidden: e = !1, children: n }) {
  return /* @__PURE__ */ p("section", { className: "cc-workspace-page", "aria-label": t, hidden: e, children: n });
}
function eo({
  title: t,
  actions: e,
  description: n,
  children: r
}) {
  const o = jo();
  return /* @__PURE__ */ E("section", { className: "cc-section", "aria-labelledby": o, children: [
    /* @__PURE__ */ E("header", { className: "cc-section-header", children: [
      /* @__PURE__ */ p("h3", { id: o, children: t }),
      e && /* @__PURE__ */ p("div", { className: "cc-section-actions", children: e })
    ] }),
    /* @__PURE__ */ E("div", { className: "cc-section-body", children: [
      n && /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: n }),
      r
    ] })
  ] });
}
function bi({
  title: t,
  children: e
}) {
  return /* @__PURE__ */ E("details", { className: "cc-disclosure", children: [
    /* @__PURE__ */ p("summary", { children: t }),
    /* @__PURE__ */ p("div", { className: "cc-disclosure-body", children: e })
  ] });
}
function Ol({
  title: t,
  hidden: e,
  children: n
}) {
  return /* @__PURE__ */ p(Eo, { label: t, hidden: e, children: /* @__PURE__ */ E("div", { className: "cc-settings-content", children: [
    /* @__PURE__ */ p("header", { className: "cc-page-heading", children: /* @__PURE__ */ p("h2", { children: t }) }),
    n
  ] }) });
}
function La({
  children: t,
  action: e
}) {
  return /* @__PURE__ */ E("div", { className: "cc-settings-row", children: [
    /* @__PURE__ */ p("div", { className: "cc-settings-row-content", children: t }),
    /* @__PURE__ */ p("div", { className: "cc-settings-row-action", children: e })
  ] });
}
function vt({ children: t }) {
  return /* @__PURE__ */ p("div", { className: "cc-control-cell", children: t });
}
function Us({
  field: t,
  action: e,
  meta: n,
  fieldMaxWidth: r
}) {
  return /* @__PURE__ */ E("div", { className: "cc-control-row", children: [
    /* @__PURE__ */ p("div", { className: "cc-control-field", style: { maxInlineSize: r }, children: /* @__PURE__ */ p(vt, { children: t }) }),
    n != null && /* @__PURE__ */ p("span", { className: "cc-control-meta", children: n }),
    /* @__PURE__ */ p(vt, { children: e })
  ] });
}
function $l() {
  const t = le(null), [e, n] = L(0);
  return wi(() => {
    const r = t.current;
    if (!r) return;
    const o = new ResizeObserver(([a]) => n(a.contentRect.width)), i = getComputedStyle(r);
    return n(
      r.clientWidth - parseFloat(i.paddingLeft) - parseFloat(i.paddingRight)
    ), o.observe(r), () => o.disconnect();
  }, []), { ref: t, width: e };
}
const Ur = Object.freeze({
  hourHeightPx: 64,
  minimumEventHeightPx: 42,
  compactEventThresholdPx: 46,
  minimumDurationMarkPx: 2
}), pn = 64;
function xi(t, e) {
  return Math.round(t * e.hourHeightPx * pn / 60);
}
function ui(t) {
  return Math.round(t * pn);
}
function Vn(t, e = Ur) {
  return xi(t, e) / pn;
}
function Il(t, e = Ur) {
  const n = xi(t.start, e), o = Math.max(
    n,
    xi(t.end ?? t.start, e)
  ) - n, i = Math.max(o, ui(e.minimumEventHeightPx)), a = Math.max(o, ui(e.minimumDurationMarkPx)), s = n + Math.max(i, a);
  return {
    topUnit: n,
    occupiedEndUnit: s,
    topPx: n / pn,
    heightPx: i / pn,
    durationHeightPx: o / pn,
    durationMarkHeightPx: a / pn,
    occupiedHeightPx: (s - n) / pn,
    compact: o < ui(e.compactEventThresholdPx)
  };
}
function Ll(t, e = Ur) {
  const n = [...t].filter((c) => !c.allDay).sort((c, l) => c.start - l.start), r = [];
  let o = [], i = [], a = -1;
  const s = () => {
    const c = Math.max(1, ...i.map((l) => l.lane + 1));
    i.forEach((l) => l.lanes = c), i = [];
  };
  return n.forEach((c) => {
    const l = Il(c, e);
    l.topUnit >= a && (s(), o = []), o = o.filter((g) => g.end > l.topUnit);
    let d = 0;
    for (; o.some((g) => g.lane === d); ) d++;
    const u = l.occupiedEndUnit;
    o.push({ end: u, lane: d }), a = Math.max(a, u);
    const f = { item: c, lane: d, lanes: 1, geometry: l };
    r.push(f), i.push(f);
  }), s(), r;
}
const Sa = Object.freeze({
  listBelowPx: 760,
  dockDetailAbovePx: 1440
}), Sl = {
  "timezone.loadError": "Could not read the system time zone.",
  "common.loadingCalendar": "Loading calendar…",
  "common.checkAgain": "Check again",
  "calendar.loadError": "Could not load events. {error}",
  "calendar.connectionLoadError": "Could not load calendar connections. External events may be missing from this view. {error}",
  "settings.loadError": "Could not load calendar preferences. {error}",
  "calendar.lookupError": "Event lookup failed. {error}",
  "editor.titleTooLong": "Use no more than 120 characters for the title.",
  "editor.notesTooLong": "Use no more than 2,000 characters for the description.",
  "editor.destinationLoading": "Wait for the default calendar to load, then try again.",
  "common.eventDeleted": "Event deleted.",
  "common.eventRestored": "Event restored.",
  "common.returnToConversation": "Return to conversation",
  "common.reviewAndSave": "Review and save",
  "common.edit": "Edit",
  "common.externalSaveStatus": "External save status",
  "common.delete": "Delete",
  "common.calendar": "Calendar",
  "common.refreshEvents": "Refresh events",
  "common.addEvent": "Add event",
  "common.calendarSettings": "Calendar settings",
  "common.undo": "Undo",
  "common.dismissMessage": "Dismiss message",
  "common.settings": "Settings",
  "common.externalSaveHistory": "External save history",
  "common.saveStatus": "Save status",
  "common.day": "day",
  "common.today": "Today",
  "common.search": "Search",
  "calendar.searchPlaceholder": "Search titles, descriptions, sources and status in {period}",
  "common.thisYear": "this year",
  "common.theDisplayedCalendar": "the displayed calendar",
  "common.thisWeek": "this week",
  "common.close": "Close",
  "common.calendarGrid": "Calendar grid",
  "common.loadingEvents": "Loading events",
  "calendar.loadingDescription": "Reading events from your selected calendars.",
  "common.loading": "Loading…",
  "calendar.noMatches": "No events match your filters",
  "calendar.empty": "No events to display yet",
  "calendar.periodEmpty": "No events in this period",
  "calendar.filtersHint": "Check your search and display filters.",
  "calendar.emptyDescription": "Your Crew events, saved drafts and events from selected calendars appear here.",
  "calendar.periodEmptyDescription": "Choose another period or add an event.",
  "common.resetSearchAndFilters": "Reset search and filters",
  "common.reload": "Reload",
  "common.previous": "Previous {period}",
  "common.periodMonth": "month",
  "common.periodYear": "year",
  "common.week": "week",
  "common.next": "Next {period}",
  "common.searchEvents": "Search events",
  "common.displayPeriod": "Display period",
  "common.viewWeek": "Week",
  "common.viewMonth": "Month",
  "common.viewYear": "Year",
  "common.displayLayout": "Display layout",
  "common.list": "List",
  "common.show": "Show",
  "common.itemsToDisplay": "Items to display",
  "common.eventsAndDrafts": "Events and drafts",
  "common.selectedEventDetails": "Selected event details",
  "common.draftForReview": "Draft for review",
  "common.closeDetails": "Close details",
  "common.date": "Date",
  "common.time": "Time",
  "common.save": "Save",
  "details.externalEditHint": "Edit or delete this event in its original calendar.",
  "common.allDay": "All day",
  "calendar.dayOverflow": {
    one: "Show {count} more event on {date}",
    other: "Show {count} more events on {date}"
  },
  "calendar.clockChangeNotice": "Clocks change this week. Check the time labels in each day column.",
  "calendar.dayLabel": "{month}/{day} ({weekday})",
  "common.now": "Now",
  "calendar.yearLegend": "Dots mark days with matching events. Select a month to see details.",
  "calendar.monthSummary": {
    one: "Show {year}-{month}, {count} event",
    other: "Show {year}-{month}, {count} events"
  },
  "calendar.eventCount": {
    one: "{count} event",
    other: "{count} events"
  },
  "common.event": "Event",
  "common.checkTheDateAndTime": "Check the date and time.",
  "time.ambiguousOrMissing": "This time does not exist or occurs twice due to a clock change. Choose another time.",
  "common.checkTheDateRange": "Check the date range.",
  "time.offsetRequired": "Choose a UTC offset for the repeated time.",
  "time.invalid": "This date or time does not exist. Choose another time.",
  "common.externalCalendarConnections": "External calendar connections",
  "common.refreshConnections": "Refresh connections",
  "connections.empty": "No external connections. You can still use Crew Calendar.",
  "common.checkThePermissionPrompt": "Check the permission prompt…",
  "common.chooseTheCalendarsToDisplay": "Choose the calendars to display.",
  "common.readOnly": "· Read-only",
  "common.defaultCalendar": "Default calendar",
  "settings.localStorageDescription": "Crew Calendar stores events in this Crew installation without an external account. Events do not sync between Crew installations.",
  "common.defaultSaveCalendar": "Default save calendar",
  "common.showCrewCalendar": "Show Crew Calendar",
  "common.saveToCalendar": "Save to calendar",
  "editor.destinationUnavailable": "The previous calendar is unavailable. Choose another calendar.",
  "common.eventDrafts": "Saved drafts",
  "common.refreshDrafts": "Refresh drafts",
  "common.noDraftsToReview": "No drafts to review.",
  "drafts.emptyHint": "In a conversation, ask “Keep this as a draft for later review” to add it here. Automatic suggestions stay in the conversation; they do not create saved drafts.",
  "common.saveConfirmed": "Save confirmed",
  "common.awaitingSaveConfirmation": "Awaiting save confirmation",
  "common.saveNeedsVerification": "Save needs verification",
  "common.reviewAndEdit": "Review and edit",
  "common.checkSaveStatus": "Check save status",
  "common.originalConversation": "Original conversation",
  "common.dismiss": "Dismiss",
  "common.newEvent": "New event",
  "common.reviewSuggestion": "Review draft",
  "common.saveAsEvent": "Save as event",
  "common.saveDraftChanges": "Save draft changes",
  "common.editEventDetails": "Edit event details",
  "common.editExternalSaveDetails": "Edit external save details",
  "common.saveChanges": "Save changes",
  "editor.timezoneChanged": "The system time zone changed. Times have been updated. Review them before saving again.",
  "editor.invalidFields": "Check the title, start and end times.",
  "common.closeEditor": "Close editor",
  "common.title": "Title",
  "common.start": "Start",
  "common.end": "End",
  "common.description": "Description",
  "common.discardYourUnsavedChanges": "Discard your unsaved changes?",
  "common.keepEditing": "Keep editing",
  "common.discardAndClose": "Discard and close",
  "common.cancel": "Cancel",
  "common.saving": "Saving…",
  "common.restore": "Restore",
  "common.noDeletedEvents": "No deleted events.",
  "common.externalCalendar": "External calendar",
  "common.closeSaveStatus": "Close save status",
  "delivery.notSubmitted": "Not saved to the external calendar yet.",
  "delivery.reviewHint": "Ready to save.",
  "delivery.changedBeforeSave": "This event changed. Review the latest details before saving again.",
  "common.checkingTheSaveResult": "Checking the save result.",
  "delivery.confirmed": "Save confirmed · verified in the external calendar.",
  "delivery.noUpdate": "No new verification result is available. Try again shortly.",
  "delivery.savedPreviously": "This event was previously saved to the external calendar.",
  "delivery.cancelled": "External save cancelled.",
  "delivery.failed": "Could not save to the external calendar.",
  "delivery.unknown": "The save result is uncertain. Verify it before trying again to avoid duplicates.",
  "delivery.eventChanged": "The original event changed or is unavailable.",
  "delivery.checking": "Checking the current status of the existing save request.",
  "common.editDetails": "Edit details",
  "common.deleteRequest": "Delete request",
  "common.saveToThisCalendar": "Save to this calendar",
  "common.continueExternalSave": "Continue external save",
  "common.checkCurrentSaveStatus": "Check current save status",
  "common.verifySaveResult": "Verify save result",
  "common.thisTimeOccursTwice": "This time occurs twice.",
  "time.offsetLabel": "{field} UTC offset",
  "common.chooseWhichOccurrence": "Choose which occurrence",
  "errors.requestFailed": "Could not complete the request. Try again.",
  "errors.invalidResponse": "The server returned an invalid response. Refresh and try again.",
  "common.draft": "Draft",
  "calendar.statusPending": "Pending",
  "calendar.statusAwaiting": "Confirming",
  "calendar.statusUnknown": "Unverified",
  "calendar.statusUnavailable": "Save record unavailable",
  "calendar.statusFailed": "Save failed",
  "calendar.statusCancelled": "Save cancelled",
  "common.crewSuggestion": "Crew suggestion",
  "common.awaitingExternalSaveConfirmation": "Awaiting external save confirmation",
  "common.externalSaveNeedsVerification": "External save needs verification",
  "common.externalSaveRecordsNeedRecovery": "External save records need recovery",
  "common.externalSaveFailed": "External save failed",
  "common.externalSaveCancelled": "External save cancelled",
  "common.externalSavePending": "External save pending",
  "suggestions.loadError": "Could not load settings. Try again.",
  "suggestions.saveError": "Could not confirm the change. Refresh settings before trying again.",
  "common.eventSuggestionsInConversations": "Event suggestions in conversations",
  "suggestions.showExample": "View conversation example",
  "suggestions.hideExample": "Hide conversation example",
  "suggestions.description": "Crew can suggest a useful time to act during your conversation.",
  "suggestions.reviewHint": "Choose a reply in chat. Events are added to Crew Calendar only after you agree.",
  "common.checking": "Checking",
  "common.savingStatus": "Saving",
  "suggestions.activationHint": "Applies from the next message in selected conversations. May use additional tokens.",
  "common.refreshSettings": "Refresh settings",
  "suggestions.policyBlocked": "Crew policy does not allow this hook to run.",
  "suggestions.setupRequired": "Connect suggestions once to get started.",
  "suggestions.scopeHint": "Currently available in selected regular conversations only. Private, temporary and subagent conversations are excluded.",
  "common.closedConversation": "Closed conversation",
  "common.remove": "Remove",
  "common.conversationForSuggestions": "Conversation for suggestions",
  "common.chooseAConversation": "Choose a conversation",
  "common.add": "Add",
  "common.connectSuggestions": "Connect suggestions",
  "suggestions.setupInstructions": "In Crew agent features → Hooks, register the command below for UserPromptSubmit. Name it Crew Calendar · schedule suggestions, leave the condition empty and enable it. Then refresh settings.",
  "suggestions.exampleUser": "Me: “The application is due Friday. I can spare Thursday, 19:00–19:30, to start writing.”",
  "suggestions.exampleAssistant": "Crew: “Shall I add application writing on Thursday, 19:00–19:30, to Crew Calendar?” — Register as shown / Change time / Not now",
  "suggestions.registered": "The hook is registered. A run in a conversation has not been verified yet.",
  "suggestions.runTimeout": "The latest hook run timed out. Check Crew hook history.",
  "suggestions.runBlocked": "The latest hook run was blocked by policy. Check Crew hook history.",
  "suggestions.runFailed": "The latest hook run failed. Check Crew hook history.",
  "suggestions.runUnknown": "The hook is registered, but its recent run status is unavailable.",
  "editor.timezoneHint": "Time zone: {zone}. Saves a single event without repeats or invitations. This app does not send reminders.",
  "trash.count": "Deleted events · {count}",
  "suggestions.conversationCount": "Enabled conversations · {count}",
  "time.occurrenceOffset": "Occurrence {occurrence} · UTC{offset}",
  "common.moreEvents": "+{count} more",
  "delivery.confirmInProvider": "Confirm in calendar app",
  "delivery.confirmOnMac": "Confirm on Mac",
  "delivery.providerPending": "Confirm the event in the calendar app. Closing this panel does not cancel that confirmation.",
  "connections.authorize": "Connect calendar",
  "connections.permissionRequired": "Allow calendar access to read and save events.",
  "connections.permissionDenied": "Calendar access is denied. Check system privacy settings.",
  "connections.unsupported": "This calendar connection is not supported on this device.",
  "connections.unavailable": "Could not reach the calendar connection. Try again.",
  "errors.staleEvent": "This event changed elsewhere. Reload it before editing.",
  "errors.requestConflict": "This save request has different contents. Reload the event.",
  "errors.actionUnavailable": "Check the current save status before continuing.",
  "errors.operationChanged": "This save request was replaced. Check the current event.",
  "errors.storageUnavailable": "Could not read or save calendar data. Try again.",
  "errors.deliveryUnavailable": "The save record needs recovery before this event can be changed.",
  "errors.readOnly": "This calendar is read-only. Choose another calendar.",
  "errors.calendarMissing": "The selected calendar is unavailable. Check the connection.",
  "errors.connectionMissing": "The original connection is unavailable. Choose a destination explicitly.",
  "errors.connectionChanged": "The connection changed. Review the save request again.",
  "errors.helperMissing": "To connect Apple Calendar, install Xcode Command Line Tools on the Mac running Crew. Run /bin/bash native/build.sh in the installed app folder, then refresh.",
  "errors.helperOutdated": "Rebuild the Apple Calendar helper with /bin/bash native/build.sh in the installed app folder, then refresh.",
  "errors.helperTimeout": "The calendar helper did not respond in time. Check the save status.",
  "errors.helperUnavailable": "Could not contact the calendar helper. Check the connection.",
  "errors.appDisabled": "Calendar is disabled. Enable it before saving.",
  "errors.providerResponse": "Could not verify the calendar response. Check the connection and save status.",
  "errors.itemUnavailable": "Could not read this event. Its stored data is preserved.",
  "errors.recordUnavailable": "Could not read event {id}. Its stored data is preserved.",
  "errors.ownerRequired": "Open Calendar in the owner dashboard to continue.",
  "connections.appleLocal": "Apple Calendar · This Mac",
  "errors.eventsTruncated": {
    one: "Reached the limit of {count} external calendar event. Try a shorter date range.",
    other: "Reached the limit of {count} external calendar events. Try a shorter date range."
  },
  "errors.eventsIncomplete": "Some events are not shown. Shorten the date range and try again.",
  "destination.unavailable": "Calendar unavailable",
  "delivery.statusLabel": "Save status",
  "common.source": "Source",
  "navigation.label": "Calendar workspace",
  "navigation.proposals": "Saved drafts",
  "navigation.activity": "History",
  "common.viewDay": "Day",
  "common.thisDay": "this day",
  "calendar.chooseDate": "Choose a date",
  "calendar.goToDate": "Go to date",
  "calendar.openDay": "Show {date}",
  "calendar.addOnDate": "Add an event on {date}"
}, Pl = (t) => /^ko(?:-|$)/i.test(t) ? "ko" : "en";
let Co = () => typeof document > "u" ? "en" : document.documentElement.lang || navigator.language;
function Yl(t) {
  const e = Co;
  return Co = t, () => {
    Co = e;
  };
}
const Et = () => Pl(Co()), Pa = /* @__PURE__ */ new Map(), Ya = /* @__PURE__ */ new Map(), za = /* @__PURE__ */ new Map(), Ua = /* @__PURE__ */ new Map();
function Gi(t) {
  const e = JSON.stringify([Et(), t]);
  let n = Pa.get(e);
  return n || (n = new Intl.DateTimeFormat(Et(), t), Pa.set(e, n)), n;
}
function zl(t) {
  let e = Ya.get(Et());
  return e || (e = new Intl.NumberFormat(Et()), Ya.set(Et(), e)), e.format(t);
}
function Ul(t) {
  let e = za.get(Et());
  return e || (e = new Intl.PluralRules(Et()), za.set(Et(), e)), e.select(t);
}
const It = (t, e = { dateStyle: "medium" }) => Gi({ ...e, timeZone: "UTC" }).format(
  /* @__PURE__ */ new Date(`${t.toString()}T12:00:00Z`)
), Al = (t, e) => Gi({
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: e
}).format(new Date(t));
function Ar() {
  let t = Ua.get(Et());
  if (!t) {
    const e = Gi({ weekday: "short", timeZone: "UTC" });
    t = Object.freeze(
      Array.from(
        { length: 7 },
        (n, r) => e.format(new Date(Date.UTC(2026, 9, 5 + r)))
      )
    ), Ua.set(Et(), t);
  }
  return t;
}
const jl = {
  "timezone.loadError": "OS 시스템 시간대를 확인하지 못했습니다.",
  "common.loadingCalendar": "캘린더를 불러오고 있습니다.",
  "common.checkAgain": "다시 확인",
  "calendar.loadError": "일정을 불러오지 못했습니다. {error}",
  "calendar.connectionLoadError": "캘린더 연결 정보를 불러오지 못했습니다. 외부 일정이 이 화면에 표시되지 않을 수 있습니다. {error}",
  "settings.loadError": "기본 캘린더 설정을 불러오지 못했습니다. {error}",
  "calendar.lookupError": "일정 조회 실패. {error}",
  "editor.titleTooLong": "제목은 120자 이내로 입력하세요.",
  "editor.notesTooLong": "설명은 2,000자 이내로 입력하세요.",
  "editor.destinationLoading": "기본 저장 위치를 불러온 뒤 다시 시도하세요.",
  "common.eventDeleted": "일정을 삭제했습니다.",
  "common.eventRestored": "일정을 복원했습니다.",
  "common.returnToConversation": "원래 대화로 돌아가기",
  "common.reviewAndSave": "검토·저장",
  "common.edit": "수정",
  "common.externalSaveStatus": "외부 저장 상태",
  "common.delete": "삭제",
  "common.calendar": "캘린더",
  "common.refreshEvents": "일정 새로고침",
  "common.addEvent": "일정 추가",
  "common.calendarSettings": "캘린더 설정",
  "common.undo": "실행 취소",
  "common.dismissMessage": "안내 닫기",
  "common.settings": "설정",
  "common.externalSaveHistory": "외부 저장 기록",
  "common.saveStatus": "저장 상태",
  "common.day": "일",
  "common.today": "오늘",
  "common.search": "검색어",
  "calendar.searchPlaceholder": "{period}의 제목·설명·출처·상태 검색",
  "common.thisYear": "이 해",
  "common.theDisplayedCalendar": "표시된 달력",
  "common.thisWeek": "이 주",
  "common.close": "닫기",
  "common.calendarGrid": "달력",
  "common.loadingEvents": "일정을 불러오고 있습니다",
  "calendar.loadingDescription": "선택한 캘린더에서 일정을 읽고 있습니다.",
  "common.loading": "불러오는 중",
  "calendar.noMatches": "검색·표시 조건에 맞는 항목이 없습니다",
  "calendar.empty": "아직 표시할 일정이 없습니다",
  "calendar.periodEmpty": "이 기간에는 일정이 없습니다",
  "calendar.filtersHint": "검색어와 표시 조건을 확인하세요.",
  "calendar.emptyDescription": "Crew 일정, 보관한 초안과 선택한 외부 캘린더의 일정이 표시됩니다.",
  "calendar.periodEmptyDescription": "다른 기간으로 이동하거나 새 일정을 추가하세요.",
  "common.resetSearchAndFilters": "검색·필터 초기화",
  "common.reload": "다시 불러오기",
  "common.previous": "이전 {period}",
  "common.periodMonth": "달",
  "common.periodYear": "해",
  "common.week": "주",
  "common.next": "다음 {period}",
  "common.searchEvents": "일정 검색",
  "common.displayPeriod": "표시 기간",
  "common.viewWeek": "주간",
  "common.viewMonth": "월간",
  "common.viewYear": "연간",
  "common.displayLayout": "표시 방식",
  "common.list": "목록",
  "common.show": "표시",
  "common.itemsToDisplay": "표시할 항목",
  "common.eventsAndDrafts": "일정·초안",
  "common.selectedEventDetails": "선택한 일정 상세",
  "common.draftForReview": "검토용 초안",
  "common.closeDetails": "상세 닫기",
  "common.date": "날짜",
  "common.time": "시간",
  "common.save": "저장",
  "details.externalEditHint": "기존 일정의 수정·삭제는 원본 캘린더에서 해주세요.",
  "common.allDay": "종일",
  "calendar.dayOverflow": {
    one: "{date} 일정 {count}개 더 보기",
    other: "{date} 일정 {count}개 더 보기"
  },
  "calendar.clockChangeNotice": "시각 변경이 있는 주입니다. 각 날짜 열의 시각을 기준으로 확인하세요.",
  "calendar.dayLabel": "{month}월 {day}일 {weekday}요일",
  "common.now": "현재",
  "calendar.yearLegend": "점은 표시 조건에 맞는 일정이 있는 날입니다. 월을 눌러 자세히 보세요.",
  "calendar.monthSummary": {
    one: "{year}년 {month}월 보기, {count}건",
    other: "{year}년 {month}월 보기, {count}건"
  },
  "calendar.eventCount": {
    one: "{count}건",
    other: "{count}건"
  },
  "common.event": "일정",
  "common.checkTheDateAndTime": "날짜와 시간을 확인하세요.",
  "time.ambiguousOrMissing": "존재하지 않거나 시간 변경으로 두 번 존재하는 시각입니다. 다른 시각을 선택하세요.",
  "common.checkTheDateRange": "조회 날짜 범위를 확인하세요.",
  "time.offsetRequired": "반복되는 시각의 UTC 오프셋을 선택하세요.",
  "time.invalid": "존재하지 않는 날짜·시각입니다. 다른 시각을 선택하세요.",
  "common.externalCalendarConnections": "외부 캘린더 연결",
  "common.refreshConnections": "연결 다시 확인",
  "connections.empty": "외부 연결이 없습니다. Crew Calendar는 계속 사용할 수 있습니다.",
  "common.checkThePermissionPrompt": "접근 허용을 확인하세요…",
  "common.chooseTheCalendarsToDisplay": "표시할 캘린더를 선택하세요.",
  "common.readOnly": "· 읽기 전용",
  "common.defaultCalendar": "기본 캘린더",
  "settings.localStorageDescription": "일정은 이 Crew 설치의 저장소에 보관됩니다. 외부 계정 없이 사용할 수 있으며, 다른 Crew 설치와 동기화되지 않습니다.",
  "common.defaultSaveCalendar": "기본 저장 캘린더",
  "common.showCrewCalendar": "Crew Calendar 표시",
  "common.saveToCalendar": "저장할 캘린더",
  "editor.destinationUnavailable": "기존 저장 위치에 접근할 수 없습니다. 다른 캘린더를 선택하세요.",
  "common.eventDrafts": "보관한 초안",
  "common.refreshDrafts": "초안 다시 불러오기",
  "common.noDraftsToReview": "보관 중인 초안이 없습니다.",
  "drafts.emptyHint": "대화에서 “나중에 검토할 초안으로 보관해 줘”라고 요청하면 이곳에서 검토할 수 있습니다. 자동 제안은 대화에만 남으며 초안을 만들지 않습니다.",
  "common.saveConfirmed": "저장 확인됨",
  "common.awaitingSaveConfirmation": "저장 확인 대기",
  "common.saveNeedsVerification": "저장 결과 확인 필요",
  "common.reviewAndEdit": "검토·수정",
  "common.checkSaveStatus": "저장 상태 확인",
  "common.originalConversation": "원래 대화",
  "common.dismiss": "넘기기",
  "common.newEvent": "새 일정",
  "common.reviewSuggestion": "초안 검토",
  "common.saveAsEvent": "일정으로 저장",
  "common.saveDraftChanges": "초안 수정 저장",
  "common.editEventDetails": "일정 수정",
  "common.editExternalSaveDetails": "외부 저장 내용 수정",
  "common.saveChanges": "변경 저장",
  "editor.timezoneChanged": "시스템 시간대가 변경되어 입력 시각을 갱신했습니다. 내용을 확인한 뒤 다시 저장하세요.",
  "editor.invalidFields": "제목과 시작·종료 시간을 확인하세요.",
  "common.closeEditor": "작성 패널 닫기",
  "common.title": "제목",
  "common.start": "시작",
  "common.end": "종료",
  "common.description": "설명",
  "common.discardYourUnsavedChanges": "저장하지 않은 변경 내용을 버릴까요?",
  "common.keepEditing": "계속 작성",
  "common.discardAndClose": "버리고 닫기",
  "common.cancel": "취소",
  "common.saving": "저장 중…",
  "common.restore": "복원",
  "common.noDeletedEvents": "삭제한 일정이 없습니다.",
  "common.externalCalendar": "외부 캘린더",
  "common.closeSaveStatus": "저장 상태 닫기",
  "delivery.notSubmitted": "아직 외부 캘린더에 저장되지 않았습니다.",
  "delivery.reviewHint": "저장 준비가 완료되었습니다.",
  "delivery.changedBeforeSave": "일정이 변경되었습니다. 최신 내용을 확인한 뒤 다시 저장하세요.",
  "common.checkingTheSaveResult": "저장 결과를 확인하고 있습니다.",
  "delivery.confirmed": "저장 확인됨 · 외부 캘린더에서 다시 조회했습니다.",
  "delivery.noUpdate": "새 확인 결과가 없습니다. 잠시 후 다시 확인해 주세요.",
  "delivery.savedPreviously": "외부 캘린더에 저장한 기록이 있습니다.",
  "delivery.cancelled": "외부 저장을 취소했습니다.",
  "delivery.failed": "외부 캘린더에 저장하지 못했습니다.",
  "delivery.unknown": "저장 결과 확인 필요 · 중복 생성을 막기 위해 결과를 먼저 확인하세요.",
  "delivery.eventChanged": "원본 일정이 변경되었거나 조회할 수 없습니다.",
  "delivery.checking": "기존 저장 요청의 현재 상태를 확인하고 있습니다.",
  "common.editDetails": "내용 수정",
  "common.deleteRequest": "요청 삭제",
  "common.saveToThisCalendar": "이 캘린더에 저장",
  "common.continueExternalSave": "외부 저장 진행",
  "common.checkCurrentSaveStatus": "현재 저장 상태 확인",
  "common.verifySaveResult": "저장 결과 다시 확인",
  "common.thisTimeOccursTwice": "이 시각은 두 번 발생합니다.",
  "time.offsetLabel": "{field} UTC 오프셋",
  "common.chooseWhichOccurrence": "어느 시각인지 선택하세요",
  "errors.requestFailed": "요청을 완료하지 못했습니다. 다시 확인해 주세요.",
  "errors.invalidResponse": "서버 응답의 형식이 올바르지 않습니다. 새로고침 후 다시 시도하세요.",
  "common.draft": "초안",
  "calendar.statusPending": "저장 대기",
  "calendar.statusAwaiting": "확인 대기",
  "calendar.statusUnknown": "확인 필요",
  "calendar.statusUnavailable": "기록 확인 필요",
  "calendar.statusFailed": "저장 실패",
  "calendar.statusCancelled": "저장 취소",
  "common.crewSuggestion": "Crew 제안",
  "common.awaitingExternalSaveConfirmation": "외부 저장 확인 대기",
  "common.externalSaveNeedsVerification": "외부 저장 결과 확인 필요",
  "common.externalSaveRecordsNeedRecovery": "외부 저장 기록 복구 필요",
  "common.externalSaveFailed": "외부 저장 실패",
  "common.externalSaveCancelled": "외부 저장 취소됨",
  "common.externalSavePending": "외부 저장 대기",
  "suggestions.loadError": "설정을 확인하지 못했어요. 다시 시도해 주세요.",
  "suggestions.saveError": "변경 사항이 저장됐는지 확인하지 못했어요. 설정을 다시 확인한 뒤 시도해 주세요.",
  "common.eventSuggestionsInConversations": "대화 중 일정 제안",
  "suggestions.showExample": "대화 예시 보기",
  "suggestions.hideExample": "대화 예시 닫기",
  "suggestions.description": "대화에서 실행할 일이 생기면 시간을 잡아볼지 자연스럽게 제안해요.",
  "suggestions.reviewHint": "대화의 선택지로 답하고, 동의한 일정만 Crew Calendar에 등록해요.",
  "common.checking": "확인 중",
  "common.savingStatus": "저장 중",
  "suggestions.activationHint": "선택한 대화의 다음 메시지부터 적용해요. 추가 토큰이 사용될 수 있어요.",
  "common.refreshSettings": "설정 다시 확인",
  "suggestions.policyBlocked": "Crew 정책에서 연결 실행을 허용하지 않았어요.",
  "suggestions.setupRequired": "제안 기능을 처음 한 번 연결해야 해요.",
  "suggestions.scopeHint": "초기 버전은 선택한 일반 대화에서만 동작해요. 비공개·임시 대화와 서브에이전트는 제외합니다.",
  "common.closedConversation": "닫힌 대화",
  "common.remove": "제외",
  "common.conversationForSuggestions": "제안을 적용할 대화",
  "common.chooseAConversation": "대화 선택",
  "common.add": "추가",
  "common.connectSuggestions": "처음 한 번 연결하기",
  "suggestions.setupInstructions": "Crew의 에이전트 기능 → 훅에서 아래 명령을 UserPromptSubmit 이벤트로 등록해 주세요. 이름은 Crew Calendar · schedule suggestions, 조건은 비워두고 활성화합니다. 등록 후 설정 다시 확인을 누르세요.",
  "suggestions.exampleUser": "나 · “금요일 마감인데 지원서 아직 못 썼네. 목요일 저녁 7시부터 30분은 비어.”",
  "suggestions.exampleAssistant": "Crew · “목요일 19:00–19:30에 지원서 작성 시간을 Crew Calendar에 추가할까요?” — 이대로 등록 / 시간 바꾸기 / 지금은 괜찮아",
  "suggestions.registered": "연결은 등록됐어요. 실제 대화에서의 실행은 아직 확인하지 않았어요.",
  "suggestions.runTimeout": "최근 연결 실행이 시간 초과됐어요. Crew 훅 기록을 확인해 주세요.",
  "suggestions.runBlocked": "최근 연결 실행이 정책에 의해 차단됐어요. Crew 훅 기록을 확인해 주세요.",
  "suggestions.runFailed": "최근 연결 실행에 실패했어요. Crew 훅 기록을 확인해 주세요.",
  "suggestions.runUnknown": "연결은 등록됐지만 최근 실행 상태를 확인하지 못했어요.",
  "editor.timezoneHint": "표시·입력 시간대: {zone}. 단일 일정만 저장하며 반복·초대는 추가하지 않습니다. 이 앱은 알림을 보내지 않습니다.",
  "trash.count": "삭제한 일정 · {count}개",
  "suggestions.conversationCount": "적용 대화 {count}개",
  "time.occurrenceOffset": "{occurrence}번째 · UTC{offset}",
  "common.moreEvents": "+{count}개 더",
  "delivery.confirmInProvider": "캘린더 앱에서 확인",
  "delivery.confirmOnMac": "Mac에서 최종 확인",
  "delivery.providerPending": "캘린더 앱에서 일정을 확인하세요. 이 패널을 닫아도 확인 창은 취소되지 않습니다.",
  "connections.authorize": "캘린더 연결",
  "connections.permissionRequired": "일정 조회와 저장을 위해 캘린더 접근을 허용하세요.",
  "connections.permissionDenied": "캘린더 접근이 거부되었습니다. 시스템 개인정보 보호 설정을 확인하세요.",
  "connections.unsupported": "이 기기에서는 이 캘린더 연결을 지원하지 않습니다.",
  "connections.unavailable": "캘린더 연결 상태를 확인하지 못했습니다. 다시 시도하세요.",
  "errors.staleEvent": "다른 곳에서 변경된 일정입니다. 다시 불러온 뒤 수정하세요.",
  "errors.requestConflict": "같은 저장 요청의 내용이 달라졌습니다. 일정을 다시 불러오세요.",
  "errors.actionUnavailable": "계속하기 전에 현재 저장 상태를 확인하세요.",
  "errors.operationChanged": "이 저장 요청이 교체되었습니다. 현재 일정을 확인하세요.",
  "errors.storageUnavailable": "일정 데이터를 읽거나 저장하지 못했습니다. 다시 시도하세요.",
  "errors.deliveryUnavailable": "이 일정을 변경하려면 저장 기록을 복구해야 합니다.",
  "errors.readOnly": "이 캘린더는 읽기 전용입니다. 다른 캘린더를 선택하세요.",
  "errors.calendarMissing": "선택한 캘린더에 접근할 수 없습니다. 연결을 확인하세요.",
  "errors.connectionMissing": "원래 연결에 접근할 수 없습니다. 저장 위치를 직접 선택하세요.",
  "errors.connectionChanged": "연결이 변경되었습니다. 저장 요청을 다시 검토하세요.",
  "errors.helperMissing": "Apple Calendar를 연결하려면 Crew가 실행되는 Mac에 Xcode 명령줄 도구를 설치한 뒤 설치된 앱 폴더에서 /bin/bash native/build.sh를 실행하고 새로고침하세요.",
  "errors.helperOutdated": "설치된 앱 폴더에서 /bin/bash native/build.sh를 실행해 Apple Calendar 연결 프로그램을 다시 빌드하고 새로고침하세요.",
  "errors.helperTimeout": "캘린더 연결 응답 시간이 초과됐습니다. 저장 상태를 확인하세요.",
  "errors.helperUnavailable": "캘린더 연결 프로그램에 접근하지 못했습니다. 연결을 확인하세요.",
  "errors.appDisabled": "Calendar가 비활성화되어 있습니다. 저장 전에 활성화하세요.",
  "errors.providerResponse": "캘린더 응답을 확인하지 못했습니다. 연결과 저장 상태를 확인하세요.",
  "errors.itemUnavailable": "이 일정을 읽지 못했습니다. 저장된 원본은 보존되어 있습니다.",
  "errors.recordUnavailable": "일정 {id}을 읽지 못했습니다. 저장된 원본은 보존되어 있습니다.",
  "errors.ownerRequired": "계속하려면 소유자 대시보드에서 Calendar를 여세요.",
  "connections.appleLocal": "Apple Calendar · 이 Mac",
  "errors.eventsTruncated": {
    one: "외부 캘린더 조회 한도인 {count}건에 도달했습니다. 조회 기간을 줄여 보세요.",
    other: "외부 캘린더 조회 한도인 {count}건에 도달했습니다. 조회 기간을 줄여 보세요."
  },
  "errors.eventsIncomplete": "일부 일정이 표시되지 않았습니다. 조회 기간을 줄이고 다시 확인하세요.",
  "destination.unavailable": "캘린더 확인 필요",
  "delivery.statusLabel": "저장 상태",
  "common.source": "출처",
  "navigation.label": "캘린더 작업 공간",
  "navigation.proposals": "보관한 초안",
  "navigation.activity": "기록",
  "common.viewDay": "일간",
  "common.thisDay": "이 날",
  "calendar.chooseDate": "날짜 선택",
  "calendar.goToDate": "이동",
  "calendar.openDay": "{date} 일간 보기",
  "calendar.addOnDate": "{date}에 일정 추가"
};
function v(t, ...e) {
  const n = e[0] ?? {}, r = (Et() === "ko" ? jl : Sl)[t];
  return (typeof r == "string" ? r : r[Ul(Number(n.count)) === "one" ? "one" : "other"]).replace(
    /\{([a-zA-Z][a-zA-Z0-9]*)\}/g,
    (i, a) => a === "count" && typeof n[a] == "number" ? zl(n[a]) : String(n[a])
  );
}
function Aa(t) {
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function wn(t) {
  return t.allDay ? v("common.allDay") : t.timeLabels ? `${t.timeLabels.start}–${t.timeLabels.end}` : `${Aa(t.start)}–${t.end == null ? v("common.now") : Aa(t.end)}`;
}
function Ci(t) {
  switch (t) {
    case "awaiting_confirmation":
      return v("common.awaitingExternalSaveConfirmation");
    case "unknown":
      return v("common.externalSaveNeedsVerification");
    case "unavailable":
      return v("common.externalSaveRecordsNeedRecovery");
    case "failed":
      return v("common.externalSaveFailed");
    case "cancelled":
      return v("common.externalSaveCancelled");
    case "prepared":
    case "unsubmitted":
      return v("common.externalSavePending");
    default:
      return "";
  }
}
function ko(t) {
  return t.calendarLocation || t.source;
}
function jr(t) {
  if (t.storage === "draft") return v("common.draft");
  switch (t.deliveryState) {
    case "prepared":
    case "unsubmitted":
      return v("calendar.statusPending");
    case "awaiting_confirmation":
      return v("calendar.statusAwaiting");
    case "unknown":
      return v("calendar.statusUnknown");
    case "unavailable":
      return v("calendar.statusUnavailable");
    case "failed":
      return v("calendar.statusFailed");
    case "cancelled":
      return v("calendar.statusCancelled");
    default:
      return "";
  }
}
const Fl = Ia.default ?? Ia, {
  AlertCircle: ja,
  ArrowUpRight: ql,
  CalendarDays: qo,
  ChevronDown: As,
  ChevronLeft: Zl,
  ChevronRight: js,
  Clock3: Hl,
  Plus: Fs,
  RotateCcw: Wl,
  Search: Kl,
  Settings2: Gl,
  SlidersHorizontal: Vl,
  X: Xl
} = Fl;
function To({
  eventId: t,
  registerButton: e,
  selected: n,
  className: r,
  ...o
}) {
  const i = yt(
    (a) => e(t, a),
    [t, e]
  );
  return /* @__PURE__ */ p(
    "button",
    {
      ...o,
      ref: i,
      type: "button",
      className: `cc-event-button ${r}`,
      "aria-pressed": n
    }
  );
}
function Fr(t) {
  return {
    "--cc-calendar-color": t ?? "var(--accent)"
  };
}
class h extends Array {
  constructor(e, n) {
    if (super(e), this.sign = n, Object.setPrototypeOf(this, h.prototype), e > h.__kMaxLength) throw new RangeError("Maximum BigInt size exceeded");
  }
  static BigInt(e) {
    var n = Math.floor, r = Number.isFinite;
    if (typeof e == "number") {
      if (e === 0) return h.__zero();
      if (h.__isOneDigitInt(e)) return 0 > e ? h.__oneDigit(-e, !0) : h.__oneDigit(e, !1);
      if (!r(e) || n(e) !== e) throw new RangeError("The number " + e + " cannot be converted to BigInt because it is not an integer");
      return h.__fromDouble(e);
    }
    if (typeof e == "string") {
      const o = h.__fromString(e);
      if (o === null) throw new SyntaxError("Cannot convert " + e + " to a BigInt");
      return o;
    }
    if (typeof e == "boolean") return e === !0 ? h.__oneDigit(1, !1) : h.__zero();
    if (typeof e == "object") {
      if (e.constructor === h) return e;
      const o = h.__toPrimitive(e);
      return h.BigInt(o);
    }
    throw new TypeError("Cannot convert " + e + " to a BigInt");
  }
  toDebugString() {
    const e = ["BigInt["];
    for (const n of this) e.push((n && (n >>> 0).toString(16)) + ", ");
    return e.push("]"), e.join("");
  }
  toString(e = 10) {
    if (2 > e || 36 < e) throw new RangeError("toString() radix argument must be between 2 and 36");
    return this.length === 0 ? "0" : (e & e - 1) == 0 ? h.__toStringBasePowerOfTwo(this, e) : h.__toStringGeneric(this, e, !1);
  }
  valueOf() {
    throw new Error("Convert JSBI instances to native numbers using `toNumber`.");
  }
  static toNumber(e) {
    const n = e.length;
    if (n === 0) return 0;
    if (n === 1) {
      const x = e.__unsignedDigit(0);
      return e.sign ? -x : x;
    }
    const r = e.__digit(n - 1), o = h.__clz30(r), i = 30 * n - o;
    if (1024 < i) return e.sign ? -1 / 0 : 1 / 0;
    let a = i - 1, s = r, c = n - 1;
    const l = o + 3;
    let d = l === 32 ? 0 : s << l;
    d >>>= 12;
    const u = l - 12;
    let f = 12 <= l ? 0 : s << 20 + l, g = 20 + l;
    for (0 < u && 0 < c && (c--, s = e.__digit(c), d |= s >>> 30 - u, f = s << u + 2, g = u + 2); 0 < g && 0 < c; ) c--, s = e.__digit(c), f |= 30 <= g ? s << g - 30 : s >>> 30 - g, g -= 30;
    const y = h.__decideRounding(e, g, c, s);
    if ((y === 1 || y === 0 && (1 & f) == 1) && (f = f + 1 >>> 0, f === 0 && (d++, d >>> 20 != 0 && (d = 0, a++, 1023 < a)))) return e.sign ? -1 / 0 : 1 / 0;
    const w = e.sign ? -2147483648 : 0;
    return a = a + 1023 << 20, h.__kBitConversionInts[h.__kBitConversionIntHigh] = w | a | d, h.__kBitConversionInts[h.__kBitConversionIntLow] = f, h.__kBitConversionDouble[0];
  }
  static unaryMinus(e) {
    if (e.length === 0) return e;
    const n = e.__copy();
    return n.sign = !e.sign, n;
  }
  static bitwiseNot(e) {
    return e.sign ? h.__absoluteSubOne(e).__trim() : h.__absoluteAddOne(e, !0);
  }
  static exponentiate(e, n) {
    if (n.sign) throw new RangeError("Exponent must be positive");
    if (n.length === 0) return h.__oneDigit(1, !1);
    if (e.length === 0) return e;
    if (e.length === 1 && e.__digit(0) === 1) return e.sign && (1 & n.__digit(0)) == 0 ? h.unaryMinus(e) : e;
    if (1 < n.length) throw new RangeError("BigInt too big");
    let r = n.__unsignedDigit(0);
    if (r === 1) return e;
    if (r >= h.__kMaxLengthBits) throw new RangeError("BigInt too big");
    if (e.length === 1 && e.__digit(0) === 2) {
      const a = 1 + (0 | r / 30), s = e.sign && (1 & r) != 0, c = new h(a, s);
      c.__initializeDigits();
      const l = 1 << r % 30;
      return c.__setDigit(a - 1, l), c;
    }
    let o = null, i = e;
    for ((1 & r) != 0 && (o = e), r >>= 1; r !== 0; r >>= 1) i = h.multiply(i, i), (1 & r) != 0 && (o === null ? o = i : o = h.multiply(o, i));
    return o;
  }
  static multiply(e, n) {
    if (e.length === 0) return e;
    if (n.length === 0) return n;
    let r = e.length + n.length;
    30 <= e.__clzmsd() + n.__clzmsd() && r--;
    const o = new h(r, e.sign !== n.sign);
    o.__initializeDigits();
    for (let i = 0; i < e.length; i++) h.__multiplyAccumulate(n, e.__digit(i), o, i);
    return o.__trim();
  }
  static divide(e, n) {
    if (n.length === 0) throw new RangeError("Division by zero");
    if (0 > h.__absoluteCompare(e, n)) return h.__zero();
    const r = e.sign !== n.sign, o = n.__unsignedDigit(0);
    let i;
    if (n.length === 1 && 32767 >= o) {
      if (o === 1) return r === e.sign ? e : h.unaryMinus(e);
      i = h.__absoluteDivSmall(e, o, null);
    } else i = h.__absoluteDivLarge(e, n, !0, !1);
    return i.sign = r, i.__trim();
  }
  static remainder(e, n) {
    if (n.length === 0) throw new RangeError("Division by zero");
    if (0 > h.__absoluteCompare(e, n)) return e;
    const r = n.__unsignedDigit(0);
    if (n.length === 1 && 32767 >= r) {
      if (r === 1) return h.__zero();
      const i = h.__absoluteModSmall(e, r);
      return i === 0 ? h.__zero() : h.__oneDigit(i, e.sign);
    }
    const o = h.__absoluteDivLarge(e, n, !1, !0);
    return o.sign = e.sign, o.__trim();
  }
  static add(e, n) {
    const r = e.sign;
    return r === n.sign ? h.__absoluteAdd(e, n, r) : 0 <= h.__absoluteCompare(e, n) ? h.__absoluteSub(e, n, r) : h.__absoluteSub(n, e, !r);
  }
  static subtract(e, n) {
    const r = e.sign;
    return r === n.sign ? 0 <= h.__absoluteCompare(e, n) ? h.__absoluteSub(e, n, r) : h.__absoluteSub(n, e, !r) : h.__absoluteAdd(e, n, r);
  }
  static leftShift(e, n) {
    return n.length === 0 || e.length === 0 ? e : n.sign ? h.__rightShiftByAbsolute(e, n) : h.__leftShiftByAbsolute(e, n);
  }
  static signedRightShift(e, n) {
    return n.length === 0 || e.length === 0 ? e : n.sign ? h.__leftShiftByAbsolute(e, n) : h.__rightShiftByAbsolute(e, n);
  }
  static unsignedRightShift() {
    throw new TypeError("BigInts have no unsigned right shift; use >> instead");
  }
  static lessThan(e, n) {
    return 0 > h.__compareToBigInt(e, n);
  }
  static lessThanOrEqual(e, n) {
    return 0 >= h.__compareToBigInt(e, n);
  }
  static greaterThan(e, n) {
    return 0 < h.__compareToBigInt(e, n);
  }
  static greaterThanOrEqual(e, n) {
    return 0 <= h.__compareToBigInt(e, n);
  }
  static equal(e, n) {
    if (e.sign !== n.sign || e.length !== n.length) return !1;
    for (let r = 0; r < e.length; r++) if (e.__digit(r) !== n.__digit(r)) return !1;
    return !0;
  }
  static notEqual(e, n) {
    return !h.equal(e, n);
  }
  static bitwiseAnd(e, n) {
    var r = Math.max;
    if (!e.sign && !n.sign) return h.__absoluteAnd(e, n).__trim();
    if (e.sign && n.sign) {
      const o = r(e.length, n.length) + 1;
      let i = h.__absoluteSubOne(e, o);
      const a = h.__absoluteSubOne(n);
      return i = h.__absoluteOr(i, a, i), h.__absoluteAddOne(i, !0, i).__trim();
    }
    return e.sign && ([e, n] = [n, e]), h.__absoluteAndNot(e, h.__absoluteSubOne(n)).__trim();
  }
  static bitwiseXor(e, n) {
    var r = Math.max;
    if (!e.sign && !n.sign) return h.__absoluteXor(e, n).__trim();
    if (e.sign && n.sign) {
      const a = r(e.length, n.length), s = h.__absoluteSubOne(e, a), c = h.__absoluteSubOne(n);
      return h.__absoluteXor(s, c, s).__trim();
    }
    const o = r(e.length, n.length) + 1;
    e.sign && ([e, n] = [n, e]);
    let i = h.__absoluteSubOne(n, o);
    return i = h.__absoluteXor(i, e, i), h.__absoluteAddOne(i, !0, i).__trim();
  }
  static bitwiseOr(e, n) {
    var r = Math.max;
    const o = r(e.length, n.length);
    if (!e.sign && !n.sign) return h.__absoluteOr(e, n).__trim();
    if (e.sign && n.sign) {
      let a = h.__absoluteSubOne(e, o);
      const s = h.__absoluteSubOne(n);
      return a = h.__absoluteAnd(a, s, a), h.__absoluteAddOne(a, !0, a).__trim();
    }
    e.sign && ([e, n] = [n, e]);
    let i = h.__absoluteSubOne(n, o);
    return i = h.__absoluteAndNot(i, e, i), h.__absoluteAddOne(i, !0, i).__trim();
  }
  static asIntN(e, n) {
    var r = Math.floor;
    if (n.length === 0) return n;
    if (e = r(e), 0 > e) throw new RangeError("Invalid value: not (convertible to) a safe integer");
    if (e === 0) return h.__zero();
    if (e >= h.__kMaxLengthBits) return n;
    const o = 0 | (e + 29) / 30;
    if (n.length < o) return n;
    const i = n.__unsignedDigit(o - 1), a = 1 << (e - 1) % 30;
    if (n.length === o && i < a) return n;
    if ((i & a) !== a) return h.__truncateToNBits(e, n);
    if (!n.sign) return h.__truncateAndSubFromPowerOfTwo(e, n, !0);
    if ((i & a - 1) == 0) {
      for (let s = o - 2; 0 <= s; s--) if (n.__digit(s) !== 0) return h.__truncateAndSubFromPowerOfTwo(e, n, !1);
      return n.length === o && i === a ? n : h.__truncateToNBits(e, n);
    }
    return h.__truncateAndSubFromPowerOfTwo(e, n, !1);
  }
  static asUintN(e, n) {
    var r = Math.floor;
    if (n.length === 0) return n;
    if (e = r(e), 0 > e) throw new RangeError("Invalid value: not (convertible to) a safe integer");
    if (e === 0) return h.__zero();
    if (n.sign) {
      if (e > h.__kMaxLengthBits) throw new RangeError("BigInt too big");
      return h.__truncateAndSubFromPowerOfTwo(e, n, !1);
    }
    if (e >= h.__kMaxLengthBits) return n;
    const o = 0 | (e + 29) / 30;
    if (n.length < o) return n;
    const i = e % 30;
    return n.length == o && (i === 0 || !(n.__digit(o - 1) >>> i)) ? n : h.__truncateToNBits(e, n);
  }
  static ADD(e, n) {
    if (e = h.__toPrimitive(e), n = h.__toPrimitive(n), typeof e == "string") return typeof n != "string" && (n = n.toString()), e + n;
    if (typeof n == "string") return e.toString() + n;
    if (e = h.__toNumeric(e), n = h.__toNumeric(n), h.__isBigInt(e) && h.__isBigInt(n)) return h.add(e, n);
    if (typeof e == "number" && typeof n == "number") return e + n;
    throw new TypeError("Cannot mix BigInt and other types, use explicit conversions");
  }
  static LT(e, n) {
    return h.__compare(e, n, 0);
  }
  static LE(e, n) {
    return h.__compare(e, n, 1);
  }
  static GT(e, n) {
    return h.__compare(e, n, 2);
  }
  static GE(e, n) {
    return h.__compare(e, n, 3);
  }
  static EQ(e, n) {
    for (; ; ) {
      if (h.__isBigInt(e)) return h.__isBigInt(n) ? h.equal(e, n) : h.EQ(n, e);
      if (typeof e == "number") {
        if (h.__isBigInt(n)) return h.__equalToNumber(n, e);
        if (typeof n != "object") return e == n;
        n = h.__toPrimitive(n);
      } else if (typeof e == "string") {
        if (h.__isBigInt(n)) return e = h.__fromString(e), e !== null && h.equal(e, n);
        if (typeof n != "object") return e == n;
        n = h.__toPrimitive(n);
      } else if (typeof e == "boolean") {
        if (h.__isBigInt(n)) return h.__equalToNumber(n, +e);
        if (typeof n != "object") return e == n;
        n = h.__toPrimitive(n);
      } else if (typeof e == "symbol") {
        if (h.__isBigInt(n)) return !1;
        if (typeof n != "object") return e == n;
        n = h.__toPrimitive(n);
      } else if (typeof e == "object") {
        if (typeof n == "object" && n.constructor !== h) return e == n;
        e = h.__toPrimitive(e);
      } else return e == n;
    }
  }
  static NE(e, n) {
    return !h.EQ(e, n);
  }
  static DataViewGetBigInt64(e, n, r = !1) {
    return h.asIntN(64, h.DataViewGetBigUint64(e, n, r));
  }
  static DataViewGetBigUint64(e, n, r = !1) {
    const [o, i] = r ? [4, 0] : [0, 4], a = e.getUint32(n + o, r), s = e.getUint32(n + i, r), c = new h(3, !1);
    return c.__setDigit(0, 1073741823 & s), c.__setDigit(1, (268435455 & a) << 2 | s >>> 30), c.__setDigit(2, a >>> 28), c.__trim();
  }
  static DataViewSetBigInt64(e, n, r, o = !1) {
    h.DataViewSetBigUint64(e, n, r, o);
  }
  static DataViewSetBigUint64(e, n, r, o = !1) {
    r = h.asUintN(64, r);
    let i = 0, a = 0;
    if (0 < r.length && (a = r.__digit(0), 1 < r.length)) {
      const l = r.__digit(1);
      a |= l << 30, i = l >>> 2, 2 < r.length && (i |= r.__digit(2) << 28);
    }
    const [s, c] = o ? [4, 0] : [0, 4];
    e.setUint32(n + s, i, o), e.setUint32(n + c, a, o);
  }
  static __zero() {
    return new h(0, !1);
  }
  static __oneDigit(e, n) {
    const r = new h(1, n);
    return r.__setDigit(0, e), r;
  }
  __copy() {
    const e = new h(this.length, this.sign);
    for (let n = 0; n < this.length; n++) e[n] = this[n];
    return e;
  }
  __trim() {
    let e = this.length, n = this[e - 1];
    for (; n === 0; ) e--, n = this[e - 1], this.pop();
    return e === 0 && (this.sign = !1), this;
  }
  __initializeDigits() {
    for (let e = 0; e < this.length; e++) this[e] = 0;
  }
  static __decideRounding(e, n, r, o) {
    if (0 < n) return -1;
    let i;
    if (0 > n) i = -n - 1;
    else {
      if (r === 0) return -1;
      r--, o = e.__digit(r), i = 29;
    }
    let a = 1 << i;
    if ((o & a) == 0) return -1;
    if (a -= 1, (o & a) != 0) return 1;
    for (; 0 < r; ) if (r--, e.__digit(r) !== 0) return 1;
    return 0;
  }
  static __fromDouble(e) {
    h.__kBitConversionDouble[0] = e;
    const n = 2047 & h.__kBitConversionInts[h.__kBitConversionIntHigh] >>> 20, r = n - 1023, o = (0 | r / 30) + 1, i = new h(o, 0 > e);
    let a = 1048575 & h.__kBitConversionInts[h.__kBitConversionIntHigh] | 1048576, s = h.__kBitConversionInts[h.__kBitConversionIntLow];
    const c = 20, l = r % 30;
    let d, u = 0;
    if (l < 20) {
      const f = c - l;
      u = f + 32, d = a >>> f, a = a << 32 - f | s >>> f, s <<= 32 - f;
    } else if (l === 20) u = 32, d = a, a = s, s = 0;
    else {
      const f = l - c;
      u = 32 - f, d = a << f | s >>> 32 - f, a = s << f, s = 0;
    }
    i.__setDigit(o - 1, d);
    for (let f = o - 2; 0 <= f; f--) 0 < u ? (u -= 30, d = a >>> 2, a = a << 30 | s >>> 2, s <<= 30) : d = 0, i.__setDigit(f, d);
    return i.__trim();
  }
  static __isWhitespace(e) {
    return 13 >= e && 9 <= e || (159 >= e ? e == 32 : 131071 >= e ? e == 160 || e == 5760 : 196607 >= e ? (e &= 131071, 10 >= e || e == 40 || e == 41 || e == 47 || e == 95 || e == 4096) : e == 65279);
  }
  static __fromString(e, n = 0) {
    let r = 0;
    const o = e.length;
    let i = 0;
    if (i === o) return h.__zero();
    let a = e.charCodeAt(i);
    for (; h.__isWhitespace(a); ) {
      if (++i === o) return h.__zero();
      a = e.charCodeAt(i);
    }
    if (a === 43) {
      if (++i === o) return null;
      a = e.charCodeAt(i), r = 1;
    } else if (a === 45) {
      if (++i === o) return null;
      a = e.charCodeAt(i), r = -1;
    }
    if (n === 0) {
      if (n = 10, a === 48) {
        if (++i === o) return h.__zero();
        if (a = e.charCodeAt(i), a === 88 || a === 120) {
          if (n = 16, ++i === o) return null;
          a = e.charCodeAt(i);
        } else if (a === 79 || a === 111) {
          if (n = 8, ++i === o) return null;
          a = e.charCodeAt(i);
        } else if (a === 66 || a === 98) {
          if (n = 2, ++i === o) return null;
          a = e.charCodeAt(i);
        }
      }
    } else if (n === 16 && a === 48) {
      if (++i === o) return h.__zero();
      if (a = e.charCodeAt(i), a === 88 || a === 120) {
        if (++i === o) return null;
        a = e.charCodeAt(i);
      }
    }
    if (r != 0 && n !== 10) return null;
    for (; a === 48; ) {
      if (++i === o) return h.__zero();
      a = e.charCodeAt(i);
    }
    const s = o - i;
    let c = h.__kMaxBitsPerChar[n], l = h.__kBitsPerCharTableMultiplier - 1;
    if (s > 1073741824 / c) return null;
    const d = c * s + l >>> h.__kBitsPerCharTableShift, u = new h(0 | (d + 29) / 30, !1), f = 10 > n ? n : 10, g = 10 < n ? n - 10 : 0;
    if ((n & n - 1) == 0) {
      c >>= h.__kBitsPerCharTableShift;
      const y = [], w = [];
      let x = !1;
      do {
        let b = 0, k = 0;
        for (; ; ) {
          let C;
          if (a - 48 >>> 0 < f) C = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) C = (32 | a) - 87;
          else {
            x = !0;
            break;
          }
          if (k += c, b = b << c | C, ++i === o) {
            x = !0;
            break;
          }
          if (a = e.charCodeAt(i), 30 < k + c) break;
        }
        y.push(b), w.push(k);
      } while (!x);
      h.__fillFromParts(u, y, w);
    } else {
      u.__initializeDigits();
      let y = !1, w = 0;
      do {
        let x = 0, b = 1;
        for (; ; ) {
          let C;
          if (a - 48 >>> 0 < f) C = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) C = (32 | a) - 87;
          else {
            y = !0;
            break;
          }
          const M = b * n;
          if (1073741823 < M) break;
          if (b = M, x = x * n + C, w++, ++i === o) {
            y = !0;
            break;
          }
          a = e.charCodeAt(i);
        }
        l = 30 * h.__kBitsPerCharTableMultiplier - 1;
        const k = 0 | (c * w + l >>> h.__kBitsPerCharTableShift) / 30;
        u.__inplaceMultiplyAdd(b, x, k);
      } while (!y);
    }
    if (i !== o) {
      if (!h.__isWhitespace(a)) return null;
      for (i++; i < o; i++) if (a = e.charCodeAt(i), !h.__isWhitespace(a)) return null;
    }
    return u.sign = r == -1, u.__trim();
  }
  static __fillFromParts(e, n, r) {
    let o = 0, i = 0, a = 0;
    for (let s = n.length - 1; 0 <= s; s--) {
      const c = n[s], l = r[s];
      i |= c << a, a += l, a === 30 ? (e.__setDigit(o++, i), a = 0, i = 0) : 30 < a && (e.__setDigit(o++, 1073741823 & i), a -= 30, i = c >>> l - a);
    }
    if (i !== 0) {
      if (o >= e.length) throw new Error("implementation bug");
      e.__setDigit(o++, i);
    }
    for (; o < e.length; o++) e.__setDigit(o, 0);
  }
  static __toStringBasePowerOfTwo(e, n) {
    const r = e.length;
    let o = n - 1;
    o = (85 & o >>> 1) + (85 & o), o = (51 & o >>> 2) + (51 & o), o = (15 & o >>> 4) + (15 & o);
    const i = o, a = n - 1, s = e.__digit(r - 1), c = h.__clz30(s);
    let l = 0 | (30 * r - c + i - 1) / i;
    if (e.sign && l++, 268435456 < l) throw new Error("string too long");
    const d = Array(l);
    let u = l - 1, f = 0, g = 0;
    for (let w = 0; w < r - 1; w++) {
      const x = e.__digit(w), b = (f | x << g) & a;
      d[u--] = h.__kConversionChars[b];
      const k = i - g;
      for (f = x >>> k, g = 30 - k; g >= i; ) d[u--] = h.__kConversionChars[f & a], f >>>= i, g -= i;
    }
    const y = (f | s << g) & a;
    for (d[u--] = h.__kConversionChars[y], f = s >>> i - g; f !== 0; ) d[u--] = h.__kConversionChars[f & a], f >>>= i;
    if (e.sign && (d[u--] = "-"), u != -1) throw new Error("implementation bug");
    return d.join("");
  }
  static __toStringGeneric(e, n, r) {
    const o = e.length;
    if (o === 0) return "";
    if (o === 1) {
      let w = e.__unsignedDigit(0).toString(n);
      return r === !1 && e.sign && (w = "-" + w), w;
    }
    const i = 30 * o - h.__clz30(e.__digit(o - 1)), a = h.__kMaxBitsPerChar[n], s = a - 1;
    let c = i * h.__kBitsPerCharTableMultiplier;
    c += s - 1, c = 0 | c / s;
    const l = c + 1 >> 1, d = h.exponentiate(h.__oneDigit(n, !1), h.__oneDigit(l, !1));
    let u, f;
    const g = d.__unsignedDigit(0);
    if (d.length === 1 && 32767 >= g) {
      u = new h(e.length, !1), u.__initializeDigits();
      let w = 0;
      for (let x = 2 * e.length - 1; 0 <= x; x--) {
        const b = w << 15 | e.__halfDigit(x);
        u.__setHalfDigit(x, 0 | b / g), w = 0 | b % g;
      }
      f = w.toString(n);
    } else {
      const w = h.__absoluteDivLarge(e, d, !0, !0);
      u = w.quotient;
      const x = w.remainder.__trim();
      f = h.__toStringGeneric(x, n, !0);
    }
    u.__trim();
    let y = h.__toStringGeneric(u, n, !0);
    for (; f.length < l; ) f = "0" + f;
    return r === !1 && e.sign && (y = "-" + y), y + f;
  }
  static __unequalSign(e) {
    return e ? -1 : 1;
  }
  static __absoluteGreater(e) {
    return e ? -1 : 1;
  }
  static __absoluteLess(e) {
    return e ? 1 : -1;
  }
  static __compareToBigInt(e, n) {
    const r = e.sign;
    if (r !== n.sign) return h.__unequalSign(r);
    const o = h.__absoluteCompare(e, n);
    return 0 < o ? h.__absoluteGreater(r) : 0 > o ? h.__absoluteLess(r) : 0;
  }
  static __compareToNumber(e, n) {
    if (h.__isOneDigitInt(n)) {
      const r = e.sign, o = 0 > n;
      if (r !== o) return h.__unequalSign(r);
      if (e.length === 0) {
        if (o) throw new Error("implementation bug");
        return n === 0 ? 0 : -1;
      }
      if (1 < e.length) return h.__absoluteGreater(r);
      const i = Math.abs(n), a = e.__unsignedDigit(0);
      return a > i ? h.__absoluteGreater(r) : a < i ? h.__absoluteLess(r) : 0;
    }
    return h.__compareToDouble(e, n);
  }
  static __compareToDouble(e, n) {
    if (n !== n) return n;
    if (n === 1 / 0) return -1;
    if (n === -1 / 0) return 1;
    const r = e.sign;
    if (r !== 0 > n) return h.__unequalSign(r);
    if (n === 0) throw new Error("implementation bug: should be handled elsewhere");
    if (e.length === 0) return -1;
    h.__kBitConversionDouble[0] = n;
    const o = 2047 & h.__kBitConversionInts[h.__kBitConversionIntHigh] >>> 20;
    if (o == 2047) throw new Error("implementation bug: handled elsewhere");
    const i = o - 1023;
    if (0 > i) return h.__absoluteGreater(r);
    const a = e.length;
    let s = e.__digit(a - 1);
    const c = h.__clz30(s), l = 30 * a - c, d = i + 1;
    if (l < d) return h.__absoluteLess(r);
    if (l > d) return h.__absoluteGreater(r);
    let u = 1048576 | 1048575 & h.__kBitConversionInts[h.__kBitConversionIntHigh], f = h.__kBitConversionInts[h.__kBitConversionIntLow];
    const g = 20, y = 29 - c;
    if (y !== (0 | (l - 1) % 30)) throw new Error("implementation bug");
    let w, x = 0;
    if (20 > y) {
      const b = g - y;
      x = b + 32, w = u >>> b, u = u << 32 - b | f >>> b, f <<= 32 - b;
    } else if (y === 20) x = 32, w = u, u = f, f = 0;
    else {
      const b = y - g;
      x = 32 - b, w = u << b | f >>> 32 - b, u = f << b, f = 0;
    }
    if (s >>>= 0, w >>>= 0, s > w) return h.__absoluteGreater(r);
    if (s < w) return h.__absoluteLess(r);
    for (let b = a - 2; 0 <= b; b--) {
      0 < x ? (x -= 30, w = u >>> 2, u = u << 30 | f >>> 2, f <<= 30) : w = 0;
      const k = e.__unsignedDigit(b);
      if (k > w) return h.__absoluteGreater(r);
      if (k < w) return h.__absoluteLess(r);
    }
    if (u !== 0 || f !== 0) {
      if (x === 0) throw new Error("implementation bug");
      return h.__absoluteLess(r);
    }
    return 0;
  }
  static __equalToNumber(e, n) {
    var r = Math.abs;
    return h.__isOneDigitInt(n) ? n === 0 ? e.length === 0 : e.length === 1 && e.sign === 0 > n && e.__unsignedDigit(0) === r(n) : h.__compareToDouble(e, n) === 0;
  }
  static __comparisonResultToBool(e, n) {
    return n === 0 ? 0 > e : n === 1 ? 0 >= e : n === 2 ? 0 < e : n === 3 ? 0 <= e : void 0;
  }
  static __compare(e, n, r) {
    if (e = h.__toPrimitive(e), n = h.__toPrimitive(n), typeof e == "string" && typeof n == "string") switch (r) {
      case 0:
        return e < n;
      case 1:
        return e <= n;
      case 2:
        return e > n;
      case 3:
        return e >= n;
    }
    if (h.__isBigInt(e) && typeof n == "string") return n = h.__fromString(n), n !== null && h.__comparisonResultToBool(h.__compareToBigInt(e, n), r);
    if (typeof e == "string" && h.__isBigInt(n)) return e = h.__fromString(e), e !== null && h.__comparisonResultToBool(h.__compareToBigInt(e, n), r);
    if (e = h.__toNumeric(e), n = h.__toNumeric(n), h.__isBigInt(e)) {
      if (h.__isBigInt(n)) return h.__comparisonResultToBool(h.__compareToBigInt(e, n), r);
      if (typeof n != "number") throw new Error("implementation bug");
      return h.__comparisonResultToBool(h.__compareToNumber(e, n), r);
    }
    if (typeof e != "number") throw new Error("implementation bug");
    if (h.__isBigInt(n)) return h.__comparisonResultToBool(h.__compareToNumber(n, e), 2 ^ r);
    if (typeof n != "number") throw new Error("implementation bug");
    return r === 0 ? e < n : r === 1 ? e <= n : r === 2 ? e > n : r === 3 ? e >= n : void 0;
  }
  __clzmsd() {
    return h.__clz30(this.__digit(this.length - 1));
  }
  static __absoluteAdd(e, n, r) {
    if (e.length < n.length) return h.__absoluteAdd(n, e, r);
    if (e.length === 0) return e;
    if (n.length === 0) return e.sign === r ? e : h.unaryMinus(e);
    let o = e.length;
    (e.__clzmsd() === 0 || n.length === e.length && n.__clzmsd() === 0) && o++;
    const i = new h(o, r);
    let a = 0, s = 0;
    for (; s < n.length; s++) {
      const c = e.__digit(s) + n.__digit(s) + a;
      a = c >>> 30, i.__setDigit(s, 1073741823 & c);
    }
    for (; s < e.length; s++) {
      const c = e.__digit(s) + a;
      a = c >>> 30, i.__setDigit(s, 1073741823 & c);
    }
    return s < i.length && i.__setDigit(s, a), i.__trim();
  }
  static __absoluteSub(e, n, r) {
    if (e.length === 0) return e;
    if (n.length === 0) return e.sign === r ? e : h.unaryMinus(e);
    const o = new h(e.length, r);
    let i = 0, a = 0;
    for (; a < n.length; a++) {
      const s = e.__digit(a) - n.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    for (; a < e.length; a++) {
      const s = e.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    return o.__trim();
  }
  static __absoluteAddOne(e, n, r = null) {
    const o = e.length;
    r === null ? r = new h(o, n) : r.sign = n;
    let i = 1;
    for (let a = 0; a < o; a++) {
      const s = e.__digit(a) + i;
      i = s >>> 30, r.__setDigit(a, 1073741823 & s);
    }
    return i != 0 && r.__setDigitGrow(o, 1), r;
  }
  static __absoluteSubOne(e, n) {
    const r = e.length;
    n = n || r;
    const o = new h(n, !1);
    let i = 1;
    for (let a = 0; a < r; a++) {
      const s = e.__digit(a) - i;
      i = 1 & s >>> 30, o.__setDigit(a, 1073741823 & s);
    }
    if (i != 0) throw new Error("implementation bug");
    for (let a = r; a < n; a++) o.__setDigit(a, 0);
    return o;
  }
  static __absoluteAnd(e, n, r = null) {
    let o = e.length, i = n.length, a = i;
    if (o < i) {
      a = o;
      const l = e, d = o;
      e = n, o = i, n = l, i = d;
    }
    let s = a;
    r === null ? r = new h(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, e.__digit(c) & n.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteAndNot(e, n, r = null) {
    const o = e.length, i = n.length;
    let a = i;
    o < i && (a = o);
    let s = o;
    r === null ? r = new h(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, e.__digit(c) & ~n.__digit(c));
    for (; c < o; c++) r.__setDigit(c, e.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteOr(e, n, r = null) {
    let o = e.length, i = n.length, a = i;
    if (o < i) {
      a = o;
      const l = e, d = o;
      e = n, o = i, n = l, i = d;
    }
    let s = o;
    r === null ? r = new h(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, e.__digit(c) | n.__digit(c));
    for (; c < o; c++) r.__setDigit(c, e.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteXor(e, n, r = null) {
    let o = e.length, i = n.length, a = i;
    if (o < i) {
      a = o;
      const l = e, d = o;
      e = n, o = i, n = l, i = d;
    }
    let s = o;
    r === null ? r = new h(s, !1) : s = r.length;
    let c = 0;
    for (; c < a; c++) r.__setDigit(c, e.__digit(c) ^ n.__digit(c));
    for (; c < o; c++) r.__setDigit(c, e.__digit(c));
    for (; c < s; c++) r.__setDigit(c, 0);
    return r;
  }
  static __absoluteCompare(e, n) {
    const r = e.length - n.length;
    if (r != 0) return r;
    let o = e.length - 1;
    for (; 0 <= o && e.__digit(o) === n.__digit(o); ) o--;
    return 0 > o ? 0 : e.__unsignedDigit(o) > n.__unsignedDigit(o) ? 1 : -1;
  }
  static __multiplyAccumulate(e, n, r, o) {
    if (n === 0) return;
    const i = 32767 & n, a = n >>> 15;
    let s = 0, c = 0;
    for (let l, d = 0; d < e.length; d++, o++) {
      l = r.__digit(o);
      const u = e.__digit(d), f = 32767 & u, g = u >>> 15, y = h.__imul(f, i), w = h.__imul(f, a), x = h.__imul(g, i), b = h.__imul(g, a);
      l += c + y + s, s = l >>> 30, l &= 1073741823, l += ((32767 & w) << 15) + ((32767 & x) << 15), s += l >>> 30, c = b + (w >>> 15) + (x >>> 15), r.__setDigit(o, 1073741823 & l);
    }
    for (; s != 0 || c !== 0; o++) {
      let l = r.__digit(o);
      l += s + c, c = 0, s = l >>> 30, r.__setDigit(o, 1073741823 & l);
    }
  }
  static __internalMultiplyAdd(e, n, r, o, i) {
    let a = r, s = 0;
    for (let c = 0; c < o; c++) {
      const l = e.__digit(c), d = h.__imul(32767 & l, n), u = h.__imul(l >>> 15, n), f = d + ((32767 & u) << 15) + s + a;
      a = f >>> 30, s = u >>> 15, i.__setDigit(c, 1073741823 & f);
    }
    if (i.length > o) for (i.__setDigit(o++, a + s); o < i.length; ) i.__setDigit(o++, 0);
    else if (a + s !== 0) throw new Error("implementation bug");
  }
  __inplaceMultiplyAdd(e, n, r) {
    r > this.length && (r = this.length);
    const o = 32767 & e, i = e >>> 15;
    let a = 0, s = n;
    for (let c = 0; c < r; c++) {
      const l = this.__digit(c), d = 32767 & l, u = l >>> 15, f = h.__imul(d, o), g = h.__imul(d, i), y = h.__imul(u, o), w = h.__imul(u, i);
      let x = s + f + a;
      a = x >>> 30, x &= 1073741823, x += ((32767 & g) << 15) + ((32767 & y) << 15), a += x >>> 30, s = w + (g >>> 15) + (y >>> 15), this.__setDigit(c, 1073741823 & x);
    }
    if (a != 0 || s !== 0) throw new Error("implementation bug");
  }
  static __absoluteDivSmall(e, n, r = null) {
    r === null && (r = new h(e.length, !1));
    let o = 0;
    for (let i, a = 2 * e.length - 1; 0 <= a; a -= 2) {
      i = (o << 15 | e.__halfDigit(a)) >>> 0;
      const s = 0 | i / n;
      o = 0 | i % n, i = (o << 15 | e.__halfDigit(a - 1)) >>> 0;
      const c = 0 | i / n;
      o = 0 | i % n, r.__setDigit(a >>> 1, s << 15 | c);
    }
    return r;
  }
  static __absoluteModSmall(e, n) {
    let r = 0;
    for (let o = 2 * e.length - 1; 0 <= o; o--)
      r = 0 | ((r << 15 | e.__halfDigit(o)) >>> 0) % n;
    return r;
  }
  static __absoluteDivLarge(e, n, r, o) {
    const i = n.__halfDigitLength(), a = n.length, s = e.__halfDigitLength() - i;
    let c = null;
    r && (c = new h(s + 2 >>> 1, !1), c.__initializeDigits());
    const l = new h(i + 2 >>> 1, !1);
    l.__initializeDigits();
    const d = h.__clz15(n.__halfDigit(i - 1));
    0 < d && (n = h.__specialLeftShift(n, d, 0));
    const u = h.__specialLeftShift(e, d, 1), f = n.__halfDigit(i - 1);
    let g = 0;
    for (let y, w = s; 0 <= w; w--) {
      y = 32767;
      const x = u.__halfDigit(w + i);
      if (x !== f) {
        const k = (x << 15 | u.__halfDigit(w + i - 1)) >>> 0;
        y = 0 | k / f;
        let C = 0 | k % f;
        const M = n.__halfDigit(i - 2), _ = u.__halfDigit(w + i - 2);
        for (; h.__imul(y, M) >>> 0 > (C << 16 | _) >>> 0 && (y--, C += f, !(32767 < C)); ) ;
      }
      h.__internalMultiplyAdd(n, y, 0, a, l);
      let b = u.__inplaceSub(l, w, i + 1);
      b !== 0 && (b = u.__inplaceAdd(n, w, i), u.__setHalfDigit(w + i, 32767 & u.__halfDigit(w + i) + b), y--), r && (1 & w ? g = y << 15 : c.__setDigit(w >>> 1, g | y));
    }
    if (o) return u.__inplaceRightShift(d), r ? { quotient: c, remainder: u } : u;
    if (r) return c;
    throw new Error("unreachable");
  }
  static __clz15(e) {
    return h.__clz30(e) - 15;
  }
  __inplaceAdd(e, n, r) {
    let o = 0;
    for (let i = 0; i < r; i++) {
      const a = this.__halfDigit(n + i) + e.__halfDigit(i) + o;
      o = a >>> 15, this.__setHalfDigit(n + i, 32767 & a);
    }
    return o;
  }
  __inplaceSub(e, n, r) {
    let o = 0;
    if (1 & n) {
      n >>= 1;
      let i = this.__digit(n), a = 32767 & i, s = 0;
      for (; s < r - 1 >>> 1; s++) {
        const d = e.__digit(s), u = (i >>> 15) - (32767 & d) - o;
        o = 1 & u >>> 15, this.__setDigit(n + s, (32767 & u) << 15 | 32767 & a), i = this.__digit(n + s + 1), a = (32767 & i) - (d >>> 15) - o, o = 1 & a >>> 15;
      }
      const c = e.__digit(s), l = (i >>> 15) - (32767 & c) - o;
      if (o = 1 & l >>> 15, this.__setDigit(n + s, (32767 & l) << 15 | 32767 & a), n + s + 1 >= this.length) throw new RangeError("out of bounds");
      (1 & r) == 0 && (i = this.__digit(n + s + 1), a = (32767 & i) - (c >>> 15) - o, o = 1 & a >>> 15, this.__setDigit(n + e.length, 1073709056 & i | 32767 & a));
    } else {
      n >>= 1;
      let i = 0;
      for (; i < e.length - 1; i++) {
        const d = this.__digit(n + i), u = e.__digit(i), f = (32767 & d) - (32767 & u) - o;
        o = 1 & f >>> 15;
        const g = (d >>> 15) - (u >>> 15) - o;
        o = 1 & g >>> 15, this.__setDigit(n + i, (32767 & g) << 15 | 32767 & f);
      }
      const a = this.__digit(n + i), s = e.__digit(i), c = (32767 & a) - (32767 & s) - o;
      o = 1 & c >>> 15;
      let l = 0;
      (1 & r) == 0 && (l = (a >>> 15) - (s >>> 15) - o, o = 1 & l >>> 15), this.__setDigit(n + i, (32767 & l) << 15 | 32767 & c);
    }
    return o;
  }
  __inplaceRightShift(e) {
    if (e === 0) return;
    let n = this.__digit(0) >>> e;
    const r = this.length - 1;
    for (let o = 0; o < r; o++) {
      const i = this.__digit(o + 1);
      this.__setDigit(o, 1073741823 & i << 30 - e | n), n = i >>> e;
    }
    this.__setDigit(r, n);
  }
  static __specialLeftShift(e, n, r) {
    const o = e.length, i = new h(o + r, !1);
    if (n === 0) {
      for (let s = 0; s < o; s++) i.__setDigit(s, e.__digit(s));
      return 0 < r && i.__setDigit(o, 0), i;
    }
    let a = 0;
    for (let s = 0; s < o; s++) {
      const c = e.__digit(s);
      i.__setDigit(s, 1073741823 & c << n | a), a = c >>> 30 - n;
    }
    return 0 < r && i.__setDigit(o, a), i;
  }
  static __leftShiftByAbsolute(e, n) {
    const r = h.__toShiftAmount(n);
    if (0 > r) throw new RangeError("BigInt too big");
    const o = 0 | r / 30, i = r % 30, a = e.length, s = i !== 0 && e.__digit(a - 1) >>> 30 - i != 0, c = a + o + (s ? 1 : 0), l = new h(c, e.sign);
    if (i === 0) {
      let d = 0;
      for (; d < o; d++) l.__setDigit(d, 0);
      for (; d < c; d++) l.__setDigit(d, e.__digit(d - o));
    } else {
      let d = 0;
      for (let u = 0; u < o; u++) l.__setDigit(u, 0);
      for (let u = 0; u < a; u++) {
        const f = e.__digit(u);
        l.__setDigit(u + o, 1073741823 & f << i | d), d = f >>> 30 - i;
      }
      if (s) l.__setDigit(a + o, d);
      else if (d !== 0) throw new Error("implementation bug");
    }
    return l.__trim();
  }
  static __rightShiftByAbsolute(e, n) {
    const r = e.length, o = e.sign, i = h.__toShiftAmount(n);
    if (0 > i) return h.__rightShiftByMaximum(o);
    const a = 0 | i / 30, s = i % 30;
    let c = r - a;
    if (0 >= c) return h.__rightShiftByMaximum(o);
    let l = !1;
    if (o) {
      if ((e.__digit(a) & (1 << s) - 1) != 0) l = !0;
      else for (let u = 0; u < a; u++) if (e.__digit(u) !== 0) {
        l = !0;
        break;
      }
    }
    l && s === 0 && ~e.__digit(r - 1) == 0 && c++;
    let d = new h(c, o);
    if (s === 0) {
      d.__setDigit(c - 1, 0);
      for (let u = a; u < r; u++) d.__setDigit(u - a, e.__digit(u));
    } else {
      let u = e.__digit(a) >>> s;
      const f = r - a - 1;
      for (let g = 0; g < f; g++) {
        const y = e.__digit(g + a + 1);
        d.__setDigit(g, 1073741823 & y << 30 - s | u), u = y >>> s;
      }
      d.__setDigit(f, u);
    }
    return l && (d = h.__absoluteAddOne(d, !0, d)), d.__trim();
  }
  static __rightShiftByMaximum(e) {
    return e ? h.__oneDigit(1, !0) : h.__zero();
  }
  static __toShiftAmount(e) {
    if (1 < e.length) return -1;
    const n = e.__unsignedDigit(0);
    return n > h.__kMaxLengthBits ? -1 : n;
  }
  static __toPrimitive(e, n = "default") {
    if (typeof e != "object" || e.constructor === h) return e;
    if (typeof Symbol < "u" && typeof Symbol.toPrimitive == "symbol" && e[Symbol.toPrimitive]) {
      const i = e[Symbol.toPrimitive](n);
      if (typeof i != "object") return i;
      throw new TypeError("Cannot convert object to primitive value");
    }
    const r = e.valueOf;
    if (r) {
      const i = r.call(e);
      if (typeof i != "object") return i;
    }
    const o = e.toString;
    if (o) {
      const i = o.call(e);
      if (typeof i != "object") return i;
    }
    throw new TypeError("Cannot convert object to primitive value");
  }
  static __toNumeric(e) {
    return h.__isBigInt(e) ? e : +e;
  }
  static __isBigInt(e) {
    return typeof e == "object" && e !== null && e.constructor === h;
  }
  static __truncateToNBits(e, n) {
    const r = 0 | (e + 29) / 30, o = new h(r, n.sign), i = r - 1;
    for (let s = 0; s < i; s++) o.__setDigit(s, n.__digit(s));
    let a = n.__digit(i);
    if (e % 30 != 0) {
      const s = 32 - e % 30;
      a = a << s >>> s;
    }
    return o.__setDigit(i, a), o.__trim();
  }
  static __truncateAndSubFromPowerOfTwo(e, n, r) {
    var o = Math.min;
    const i = 0 | (e + 29) / 30, a = new h(i, r);
    let s = 0;
    const c = i - 1;
    let l = 0;
    for (const g = o(c, n.length); s < g; s++) {
      const y = 0 - n.__digit(s) - l;
      l = 1 & y >>> 30, a.__setDigit(s, 1073741823 & y);
    }
    for (; s < c; s++) a.__setDigit(s, 0 | 1073741823 & -l);
    let d = c < n.length ? n.__digit(c) : 0;
    const u = e % 30;
    let f;
    if (u == 0) f = 0 - d - l, f &= 1073741823;
    else {
      const g = 32 - u;
      d = d << g >>> g;
      const y = 1 << 32 - g;
      f = y - d - l, f &= y - 1;
    }
    return a.__setDigit(c, f), a.__trim();
  }
  __digit(e) {
    return this[e];
  }
  __unsignedDigit(e) {
    return this[e] >>> 0;
  }
  __setDigit(e, n) {
    this[e] = 0 | n;
  }
  __setDigitGrow(e, n) {
    this[e] = 0 | n;
  }
  __halfDigitLength() {
    const e = this.length;
    return 32767 >= this.__unsignedDigit(e - 1) ? 2 * e - 1 : 2 * e;
  }
  __halfDigit(e) {
    return 32767 & this[e >>> 1] >>> 15 * (1 & e);
  }
  __setHalfDigit(e, n) {
    const r = e >>> 1, o = this.__digit(r), i = 1 & e ? 32767 & o | n << 15 : 1073709056 & o | 32767 & n;
    this.__setDigit(r, i);
  }
  static __digitPow(e, n) {
    let r = 1;
    for (; 0 < n; ) 1 & n && (r *= e), n >>>= 1, e *= e;
    return r;
  }
  static __detectBigEndian() {
    return h.__kBitConversionDouble[0] = -0, h.__kBitConversionInts[0] !== 0;
  }
  static __isOneDigitInt(e) {
    return (1073741823 & e) === e;
  }
}
h.__kMaxLength = 33554432, h.__kMaxLengthBits = h.__kMaxLength << 5, h.__kMaxBitsPerChar = [0, 0, 32, 51, 64, 75, 83, 90, 96, 102, 107, 111, 115, 119, 122, 126, 128, 131, 134, 136, 139, 141, 143, 145, 147, 149, 151, 153, 154, 156, 158, 159, 160, 162, 163, 165, 166], h.__kBitsPerCharTableShift = 5, h.__kBitsPerCharTableMultiplier = 1 << h.__kBitsPerCharTableShift, h.__kConversionChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"], h.__kBitConversionBuffer = new ArrayBuffer(8), h.__kBitConversionDouble = new Float64Array(h.__kBitConversionBuffer), h.__kBitConversionInts = new Int32Array(h.__kBitConversionBuffer), h.__kBitConversionIntHigh = h.__detectBigEndian() ? 0 : 1, h.__kBitConversionIntLow = h.__detectBigEndian() ? 1 : 0, h.__clz30 = Math.clz32 ? function(t) {
  return Math.clz32(t) - 2;
} : function(t) {
  return t === 0 ? 30 : 0 | 29 - (0 | Math.log(t >>> 0) / Math.LN2);
}, h.__imul = Math.imul || function(t, e) {
  return 0 | t * e;
};
const ht = h.BigInt(0), qr = h.BigInt(1), Vi = h.BigInt(2), Ql = h.BigInt(10), Bl = h.BigInt(24), Jl = h.BigInt(60), ed = h.BigInt(1e3), to = h.BigInt(1e6), Ir = h.BigInt(1e9), qs = h.multiply(h.BigInt(3600), Ir), td = h.multiply(Jl, Ir), xn = h.multiply(qs, Bl);
function Qt(t) {
  return typeof t == "bigint" ? h.BigInt(t.toString(10)) : t;
}
function Zs(t) {
  return h.equal(h.remainder(t, Vi), ht);
}
function Rn(t) {
  return h.lessThan(t, ht) ? h.unaryMinus(t) : t;
}
function _o(t, e) {
  return h.lessThan(t, e) ? -1 : h.greaterThan(t, e) ? 1 : 0;
}
function kr(t, e) {
  return { quotient: h.divide(t, e), remainder: h.remainder(t, e) };
}
var Fa, qa;
const Y = "slot-epochNanoSeconds", z = "slot-iso-date", de = "slot-iso-date-time", me = "slot-time", T = "slot-calendar", Hs = "slot-date-brand", Ws = "slot-year-month-brand", Ks = "slot-month-day-brand", re = "slot-time-zone", Ze = "slot-years", He = "slot-months", ot = "slot-weeks", We = "slot-days", Ke = "slot-hours", Ge = "slot-minutes", Ve = "slot-seconds", Xe = "slot-milliseconds", Qe = "slot-microseconds", it = "slot-nanoseconds", Gs = "date", Vs = "ym", Xs = "md", Qs = "time", Bs = "datetime", Js = "instant", Hn = "original", Jn = "timezone-canonical", Di = "timezone-original", Tr = "calendar-id", ec = "locale", Ei = "options", tc = /* @__PURE__ */ new WeakMap(), ki = Symbol.for("@@Temporal__GetSlots");
(Fa = globalThis)[ki] || (Fa[ki] = function(t) {
  return tc.get(t);
});
const Zo = globalThis[ki], Ti = Symbol.for("@@Temporal__CreateSlots");
(qa = globalThis)[Ti] || (qa[Ti] = function(t) {
  tc.set(t, /* @__PURE__ */ Object.create(null));
});
const un = globalThis[Ti];
function nt(t, ...e) {
  if (!t || typeof t != "object") return !1;
  const n = Zo(t);
  return !!n && e.every(((r) => r in n));
}
function m(t, e) {
  var r;
  const n = (r = Zo(t)) == null ? void 0 : r[e];
  if (n === void 0) throw new TypeError(`Missing internal slot ${e}`);
  return n;
}
function q(t, e, n) {
  const r = Zo(t);
  if (r === void 0) throw new TypeError("Missing slots for the given container");
  if (r[e]) throw new TypeError(`${e} already has set`);
  r[e] = n;
}
const _i = {};
function hn(t, e) {
  Object.defineProperty(t.prototype, Symbol.toStringTag, { value: e, writable: !1, enumerable: !1, configurable: !0 });
  const n = Object.getOwnPropertyNames(t);
  for (let o = 0; o < n.length; o++) {
    const i = n[o], a = Object.getOwnPropertyDescriptor(t, i);
    a.configurable && a.enumerable && (a.enumerable = !1, Object.defineProperty(t, i, a));
  }
  const r = Object.getOwnPropertyNames(t.prototype);
  for (let o = 0; o < r.length; o++) {
    const i = r[o], a = Object.getOwnPropertyDescriptor(t.prototype, i);
    a.configurable && a.enumerable && (a.enumerable = !1, Object.defineProperty(t.prototype, i, a));
  }
  Mi(e, t), Mi(`${e}.prototype`, t.prototype);
}
function Mi(t, e) {
  const n = `%${t}%`;
  if (_i[n] !== void 0) throw new Error(`intrinsic ${t} already exists`);
  _i[n] = e;
}
function Ie(t) {
  return _i[t];
}
function tr(t, e) {
  let n = t;
  if (n === 0) return { div: n, mod: n };
  const r = Math.sign(n);
  n = Math.abs(n);
  const o = Math.trunc(1 + Math.log10(n));
  if (e >= o) return { div: 0 * r, mod: r * n };
  if (e === 0) return { div: r * n, mod: 0 * r };
  const i = n.toPrecision(o);
  return { div: r * Number.parseInt(i.slice(0, o - e), 10), mod: r * Number.parseInt(i.slice(o - e), 10) };
}
function hi(t, e, n) {
  let r = t, o = n;
  if (r === 0) return o;
  const i = Math.sign(r) || Math.sign(o);
  r = Math.abs(r), o = Math.abs(o);
  const a = r.toPrecision(Math.trunc(1 + Math.log10(r)));
  if (o === 0) return i * Number.parseInt(a + "0".repeat(e), 10);
  const s = a + o.toPrecision(Math.trunc(1 + Math.log10(o))).padStart(e, "0");
  return i * Number.parseInt(s, 10);
}
function Ho(t, e) {
  const n = e === "negative";
  switch (t) {
    case "ceil":
      return n ? "zero" : "infinity";
    case "floor":
      return n ? "infinity" : "zero";
    case "expand":
      return "infinity";
    case "trunc":
      return "zero";
    case "halfCeil":
      return n ? "half-zero" : "half-infinity";
    case "halfFloor":
      return n ? "half-infinity" : "half-zero";
    case "halfExpand":
      return "half-infinity";
    case "halfTrunc":
      return "half-zero";
    case "halfEven":
      return "half-even";
  }
}
function Wo(t, e, n, r, o) {
  return o === "zero" ? t : o === "infinity" ? e : n < 0 ? t : n > 0 ? e : o === "half-zero" ? t : o === "half-infinity" ? e : r ? t : e;
}
class G {
  constructor(e) {
    this.totalNs = Qt(e), this.sec = h.toNumber(h.divide(this.totalNs, Ir)), this.subsec = h.toNumber(h.remainder(this.totalNs, Ir));
  }
  static validateNew(e, n) {
    if (h.greaterThan(Rn(e), G.MAX)) throw new RangeError(`${n} of duration time units cannot exceed ${G.MAX} s`);
    return new G(e);
  }
  static fromEpochNsDiff(e, n) {
    const r = h.subtract(Qt(e), Qt(n));
    return new G(r);
  }
  static fromComponents(e, n, r, o, i, a) {
    const s = h.add(h.add(h.add(h.add(h.add(h.BigInt(a), h.multiply(h.BigInt(i), ed)), h.multiply(h.BigInt(o), to)), h.multiply(h.BigInt(r), Ir)), h.multiply(h.BigInt(n), td)), h.multiply(h.BigInt(e), qs));
    return G.validateNew(s, "total");
  }
  abs() {
    return new G(Rn(this.totalNs));
  }
  add(e) {
    return G.validateNew(h.add(this.totalNs, e.totalNs), "sum");
  }
  add24HourDays(e) {
    return G.validateNew(h.add(this.totalNs, h.multiply(h.BigInt(e), xn)), "sum");
  }
  addToEpochNs(e) {
    return h.add(Qt(e), this.totalNs);
  }
  cmp(e) {
    return _o(this.totalNs, e.totalNs);
  }
  divmod(e) {
    const { quotient: n, remainder: r } = kr(this.totalNs, h.BigInt(e));
    return { quotient: h.toNumber(n), remainder: new G(r) };
  }
  fdiv(e) {
    const n = Qt(e), r = h.BigInt(n);
    let { quotient: o, remainder: i } = kr(this.totalNs, r);
    const a = [];
    let s;
    const c = (h.lessThan(this.totalNs, ht) ? -1 : 1) * Math.sign(h.toNumber(n));
    for (; !h.equal(i, ht) && a.length < 50; ) i = h.multiply(i, Ql), { quotient: s, remainder: i } = kr(i, r), a.push(Math.abs(h.toNumber(s)));
    return c * +(Rn(o).toString() + "." + a.join(""));
  }
  isZero() {
    return h.equal(this.totalNs, ht);
  }
  round(e, n) {
    const r = Qt(e);
    if (h.equal(r, qr)) return this;
    const { quotient: o, remainder: i } = kr(this.totalNs, r), a = h.lessThan(this.totalNs, ht) ? "negative" : "positive", s = h.multiply(Rn(o), r), c = h.add(s, r), l = _o(Rn(h.multiply(i, Vi)), r), d = Ho(n, a), u = h.equal(Rn(this.totalNs), s) ? s : Wo(s, c, l, Zs(o), d), f = a === "positive" ? u : h.unaryMinus(u);
    return G.validateNew(f, "rounding");
  }
  sign() {
    return this.cmp(new G(ht));
  }
  subtract(e) {
    return G.validateNew(h.subtract(this.totalNs, e.totalNs), "difference");
  }
}
G.MAX = h.BigInt("9007199254740991999999999"), G.ZERO = new G(ht);
const Za = /[A-Za-z._][A-Za-z._0-9+-]*/, no = new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${Za.source})(?:\\/(?:${Za.source}))*)`), nc = /(?:[+-]\d{6}|\d{4})/, Mo = /(?:0[1-9]|1[0-2])/, Ni = /(?:0[1-9]|[12]\d|3[01])/, nd = new RegExp(`(${nc.source})(?:-(${Mo.source})-(${Ni.source})|(${Mo.source})(${Ni.source}))`), rc = /(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/, oc = /((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/, ic = new RegExp(`([zZ])|${oc.source}?`), ir = /\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g, rd = new RegExp([`^${nd.source}`, `(?:(?:[tT]|\\s+)${rc.source}(?:${ic.source})?)?`, `(?:\\[!?(${no.source})\\])?`, `((?:${ir.source})*)$`].join("")), od = new RegExp([`^[tT]?${rc.source}`, `(?:${ic.source})?`, `(?:\\[!?${no.source}\\])?`, `((?:${ir.source})*)$`].join("")), id = new RegExp(`^(${nc.source})-?(${Mo.source})(?:\\[!?${no.source}\\])?((?:${ir.source})*)$`), ad = new RegExp(`^(?:--)?(${Mo.source})-?(${Ni.source})(?:\\[!?${no.source}\\])?((?:${ir.source})*)$`), mi = /(\d+)(?:[.,](\d{1,9}))?/, sd = new RegExp(`(?:${mi.source}H)?(?:${mi.source}M)?(?:${mi.source}S)?`), cd = new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${sd.source})?$`, "i"), Cn = 864e5, No = 1e6 * Cn, ld = 6e10, ac = 1e8 * Cn, ar = Yt(ac), Zr = h.unaryMinus(ar), dd = h.add(h.subtract(Zr, xn), qr), ud = h.subtract(h.add(ar, xn), qr), hd = 146097 * Cn, Ha = -271821, Wa = 275760, Lr = Date.UTC(1847, 0, 1), md = ["iso8601", "hebrew", "islamic", "islamic-umalqura", "islamic-tbla", "islamic-civil", "islamic-rgsa", "islamicc", "persian", "ethiopic", "ethioaa", "ethiopic-amete-alem", "coptic", "chinese", "dangi", "roc", "indian", "buddhist", "japanese", "gregory"], fd = /* @__PURE__ */ new Set(["ACT", "AET", "AGT", "ART", "AST", "BET", "BST", "CAT", "CNT", "CST", "CTT", "EAT", "ECT", "IET", "IST", "JST", "MIT", "NET", "NST", "PLT", "PNT", "PRT", "PST", "SST", "VST"]);
function fe(t) {
  return typeof t == "object" && t !== null || typeof t == "function";
}
function Ko(t) {
  if (typeof t == "bigint") throw new TypeError("Cannot convert BigInt to number");
  return Number(t);
}
function Go(t) {
  if (typeof t == "symbol") throw new TypeError("Cannot convert a Symbol value to a String");
  return String(t);
}
function A(t) {
  const e = Ko(t);
  if (e === 0) return 0;
  if (Number.isNaN(e) || e === 1 / 0 || e === -1 / 0) throw new RangeError("invalid number value");
  const n = Math.trunc(e);
  return n === 0 ? 0 : n;
}
function Ka(t, e) {
  const n = A(t);
  if (n <= 0)
    throw e !== void 0 ? new RangeError(`property '${e}' cannot be a a number less than one`) : new RangeError("Cannot convert a number less than one to a positive integer");
  return n;
}
function Nt(t) {
  const e = Ko(t);
  if (Number.isNaN(e)) throw new RangeError("not a number");
  if (e === 1 / 0 || e === -1 / 0) throw new RangeError("infinity is out of range");
  if (!(function(n) {
    if (typeof n != "number" || Number.isNaN(n) || n === 1 / 0 || n === -1 / 0) return !1;
    const r = Math.abs(n);
    return Math.floor(r) === r;
  })(e)) throw new RangeError(`unsupported fractional value ${t}`);
  return e === 0 ? 0 : e;
}
function Hr(t, e) {
  return String(t).padStart(e, "0");
}
function Ce(t) {
  if (typeof t != "string") throw new TypeError(`expected a string, not ${String(t)}`);
  return t;
}
function Ri(t, e) {
  if (fe(t)) {
    const n = t == null ? void 0 : t.toString();
    if (typeof n == "string" || typeof n == "number") return n;
    throw new TypeError("Cannot convert object to primitive value");
  }
  return t;
}
const Oi = ["era", "eraYear", "year", "month", "monthCode", "day", "hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], gd = { era: Go, eraYear: A, year: A, month: Ka, monthCode: function(t) {
  const e = Ce(Ri(t));
  if (e.length < 3 || e.length > 4 || e[0] !== "M" || "0123456789".indexOf(e[1]) === -1 || "0123456789".indexOf(e[2]) === -1 || e[1] + e[2] === "00" && e[3] !== "L" || e[3] !== "L" && e[3] !== void 0) throw new RangeError(`bad month code ${e}; must match M01-M99 or M00L-M99L`);
  return e;
}, day: Ka, hour: A, minute: A, second: A, millisecond: A, microsecond: A, nanosecond: A, offset: function(t) {
  const e = Ce(Ri(t));
  return vr(e), e;
}, timeZone: et }, pd = { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, sr = [["years", "year", "date"], ["months", "month", "date"], ["weeks", "week", "date"], ["days", "day", "date"], ["hours", "hour", "time"], ["minutes", "minute", "time"], ["seconds", "second", "time"], ["milliseconds", "millisecond", "time"], ["microseconds", "microsecond", "time"], ["nanoseconds", "nanosecond", "time"]], Ga = Object.fromEntries(sr.map(((t) => [t[0], t[1]]))), yd = Object.fromEntries(sr.map((([t, e]) => [e, t]))), Sr = sr.map((([, t]) => t)), cr = { day: No, hour: 36e11, minute: 6e10, second: 1e9, millisecond: 1e6, microsecond: 1e3, nanosecond: 1 }, Ro = ["days", "hours", "microseconds", "milliseconds", "minutes", "months", "nanoseconds", "seconds", "weeks", "years"], vd = Intl.DateTimeFormat, Va = /* @__PURE__ */ new Map();
function sc(t) {
  const e = Xr(t);
  let n = Va.get(e);
  return n === void 0 && (n = new vd("en-us", { timeZone: e, hour12: !1, era: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }), Va.set(e, n)), n;
}
function Ne(t) {
  return nt(t, Y) && !nt(t, re, T);
}
function ue(t) {
  return nt(t, Ze, He, We, Ke, Ge, Ve, Xe, Qe, it);
}
function he(t) {
  return nt(t, Hs);
}
function pe(t) {
  return nt(t, me);
}
function ce(t) {
  return nt(t, de);
}
function Re(t) {
  return nt(t, Ws);
}
function ut(t) {
  return nt(t, Ks);
}
function K(t) {
  return nt(t, Y, re, T);
}
function D(t, e) {
  if (!e(t)) throw new TypeError("invalid receiver: method called with the wrong type of this-object");
}
function gr(t) {
  if (nt(t, T) || nt(t, re)) throw new TypeError("with() does not support a calendar or timeZone property");
  if (pe(t)) throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");
  if (t.calendar !== void 0) throw new TypeError("with() does not support a calendar property");
  if (t.timeZone !== void 0) throw new TypeError("with() does not support a timeZone property");
}
function ro(t, e) {
  return e === "never" || e === "auto" && t === "iso8601" ? "" : `[${e === "critical" ? "!" : ""}u-ca=${t}]`;
}
function Vo(t) {
  let e, n, r = !1;
  for (ir.lastIndex = 0; n = ir.exec(t); ) {
    const { 1: o, 2: i, 3: a } = n;
    if (i === "u-ca") {
      if (e === void 0) e = a, r = o === "!";
      else if (o === "!" || r) throw new RangeError(`Invalid annotations in ${t}: more than one u-ca present with critical flag`);
    } else if (o === "!") throw new RangeError(`Unrecognized annotation: !${i}=${a}`);
  }
  return e;
}
function Ht(t) {
  const e = rd.exec(t);
  if (!e) throw new RangeError(`invalid RFC 9557 string: ${t}`);
  const n = Vo(e[16]);
  let r = e[1];
  if (r === "-000000") throw new RangeError(`invalid RFC 9557 string: ${t}`);
  const o = +r, i = +(e[2] ?? e[4] ?? 1), a = +(e[3] ?? e[5] ?? 1), s = e[6] !== void 0, c = +(e[6] ?? 0), l = +(e[7] ?? e[10] ?? 0);
  let d = +(e[8] ?? e[11] ?? 0);
  d === 60 && (d = 59);
  const u = (e[9] ?? e[12] ?? "") + "000000000", f = +u.slice(0, 3), g = +u.slice(3, 6), y = +u.slice(6, 9);
  let w, x = !1;
  e[13] ? (w = void 0, x = !0) : e[14] && (w = e[14]);
  const b = e[15];
  return ta(o, i, a, c, l, d, f, g, y), { year: o, month: i, day: a, time: s ? { hour: c, minute: l, second: d, millisecond: f, microsecond: g, nanosecond: y } : "start-of-day", tzAnnotation: b, offset: w, z: x, calendar: n };
}
function cc(t) {
  const e = od.exec(t);
  let n, r, o, i, a, s, c;
  if (e) {
    c = Vo(e[10]), n = +(e[1] ?? 0), r = +(e[2] ?? e[5] ?? 0), o = +(e[3] ?? e[6] ?? 0), o === 60 && (o = 59);
    const l = (e[4] ?? e[7] ?? "") + "000000000";
    if (i = +l.slice(0, 3), a = +l.slice(3, 6), s = +l.slice(6, 9), e[8]) throw new RangeError("Z designator not supported for PlainTime");
  } else {
    let l, d;
    if ({ time: l, z: d, calendar: c } = Ht(t), l === "start-of-day") throw new RangeError(`time is missing in string: ${t}`);
    if (d) throw new RangeError("Z designator not supported for PlainTime");
    ({ hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s } = l);
  }
  if (Jo(n, r, o, i, a, s), /[tT ][0-9][0-9]/.test(t)) return { hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
  try {
    const { month: l, day: d } = Qi(t);
    Pn(1972, l, d);
  } catch {
    try {
      const { year: l, month: d } = Xi(t);
      Pn(l, d, 1);
    } catch {
      return { hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
    }
  }
  throw new RangeError(`invalid RFC 9557 time-only string ${t}; may need a T prefix`);
}
function Xi(t) {
  const e = id.exec(t);
  let n, r, o, i;
  if (e) {
    o = Vo(e[3]);
    let a = e[1];
    if (a === "-000000") throw new RangeError(`invalid RFC 9557 string: ${t}`);
    if (n = +a, r = +e[2], i = 1, o !== void 0 && o !== "iso8601") throw new RangeError("YYYY-MM format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ year: n, month: r, calendar: o, day: i, z: a } = Ht(t), a) throw new RangeError("Z designator not supported for PlainYearMonth");
  }
  return { year: n, month: r, calendar: o, referenceISODay: i };
}
function Qi(t) {
  const e = ad.exec(t);
  let n, r, o, i;
  if (e) {
    if (o = Vo(e[3]), n = +e[1], r = +e[2], o !== void 0 && o !== "iso8601") throw new RangeError("MM-DD format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ month: n, day: r, calendar: o, year: i, z: a } = Ht(t), a) throw new RangeError("Z designator not supported for PlainMonthDay");
  }
  return { month: n, day: r, calendar: o, referenceISOYear: i };
}
const lc = new RegExp(`^${no.source}$`, "i"), dc = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);
function uc(t) {
  const e = bd.test(t) ? "Seconds not allowed in offset time zone" : "Invalid time zone";
  throw new RangeError(`${e}: ${t}`);
}
function bn(t) {
  return lc.test(t) || uc(t), dc.test(t) ? { offsetMinutes: vr(t) / 6e10 } : { tzName: t };
}
function Pr(t, e, n, r) {
  let o = t, i = e, a = n;
  switch (r) {
    case "reject":
      Pn(o, i, a);
      break;
    case "constrain":
      ({ year: o, month: i, day: a } = Mc(o, i, a));
  }
  return { year: o, month: i, day: a };
}
function Xo(t, e, n, r, o, i, a) {
  let s = t, c = e, l = n, d = r, u = o, f = i;
  switch (a) {
    case "reject":
      Jo(s, c, l, d, u, f);
      break;
    case "constrain":
      s = Be(s, 0, 23), c = Be(c, 0, 59), l = Be(l, 0, 59), d = Be(d, 0, 999), u = Be(u, 0, 999), f = Be(f, 0, 999);
  }
  return { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f };
}
function hc(t) {
  if (!fe(t)) throw new TypeError("invalid duration-like");
  const e = { years: void 0, months: void 0, weeks: void 0, days: void 0, hours: void 0, minutes: void 0, seconds: void 0, milliseconds: void 0, microseconds: void 0, nanoseconds: void 0 };
  let n = !1;
  for (let r = 0; r < Ro.length; r++) {
    const o = Ro[r], i = t[o];
    i !== void 0 && (n = !0, e[o] = Nt(i));
  }
  if (!n) throw new TypeError("invalid duration-like");
  return e;
}
function Se({ years: t, months: e, weeks: n, days: r }, o, i, a) {
  return { years: t, months: a ?? e, weeks: i ?? n, days: o ?? r };
}
function te(t, e) {
  return { isoDate: t, time: e };
}
function J(t) {
  return on(t, "overflow", ["constrain", "reject"], "constrain");
}
function Yr(t) {
  return on(t, "disambiguation", ["compatible", "earlier", "later", "reject"], "compatible");
}
function Rt(t, e) {
  return on(t, "roundingMode", ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"], e);
}
function Do(t, e) {
  return on(t, "offset", ["prefer", "use", "ignore", "reject"], e);
}
function oo(t) {
  return on(t, "calendarName", ["auto", "always", "never", "critical"], "auto");
}
function pr(t) {
  let e = t.roundingIncrement;
  if (e === void 0) return 1;
  const n = A(e);
  if (n < 1 || n > 1e9) throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${e}`);
  return n;
}
function yr(t, e, n) {
  const r = n ? e : e - 1;
  if (t > r) throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${t}`);
  if (e % t != 0) throw new RangeError(`Rounding increment must divide evenly into ${e}`);
}
function io(t) {
  const e = t.fractionalSecondDigits;
  if (e === void 0) return "auto";
  if (typeof e != "number") {
    if (Go(e) !== "auto") throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${e}`);
    return "auto";
  }
  const n = Math.floor(e);
  if (!Number.isFinite(n) || n < 0 || n > 9) throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${e}`);
  return n;
}
function ao(t, e) {
  switch (t) {
    case "minute":
      return { precision: "minute", unit: "minute", increment: 1 };
    case "second":
      return { precision: 0, unit: "second", increment: 1 };
    case "millisecond":
      return { precision: 3, unit: "millisecond", increment: 1 };
    case "microsecond":
      return { precision: 6, unit: "microsecond", increment: 1 };
    case "nanosecond":
      return { precision: 9, unit: "nanosecond", increment: 1 };
  }
  switch (e) {
    case "auto":
      return { precision: e, unit: "nanosecond", increment: 1 };
    case 0:
      return { precision: e, unit: "second", increment: 1 };
    case 1:
    case 2:
    case 3:
      return { precision: e, unit: "millisecond", increment: 10 ** (3 - e) };
    case 4:
    case 5:
    case 6:
      return { precision: e, unit: "microsecond", increment: 10 ** (6 - e) };
    case 7:
    case 8:
    case 9:
      return { precision: e, unit: "nanosecond", increment: 10 ** (9 - e) };
    default:
      throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${e}`);
  }
}
const dn = Symbol("~required~");
function ct(t, e, n, r, o = []) {
  let i = [];
  for (let l = 0; l < sr.length; l++) {
    const d = sr[l], u = d[1], f = d[2];
    n !== "datetime" && n !== f || i.push(u);
  }
  i = i.concat(o);
  let a = r;
  a === dn ? a = void 0 : a !== void 0 && i.push(a);
  let s = [];
  s = s.concat(i);
  for (let l = 0; l < i.length; l++) {
    const d = i[l], u = yd[d];
    u !== void 0 && s.push(u);
  }
  let c = on(t, e, s, a);
  if (c === void 0 && r === dn) throw new RangeError(`${e} is required`);
  return c && c in Ga ? Ga[c] : c;
}
function fi(t) {
  const e = t.relativeTo;
  if (e === void 0) return {};
  let n, r, o, i, a, s = "option", c = !1;
  if (fe(e)) {
    if (K(e)) return { zonedRelativeTo: e };
    if (he(e)) return { plainRelativeTo: e };
    if (ce(e)) return { plainRelativeTo: Je(m(e, de).isoDate, m(e, T)) };
    o = ho(e);
    const l = gt(o, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], []);
    ({ isoDate: n, time: r } = co(o, l, "constrain")), { offset: a, timeZone: i } = l, a === void 0 && (s = "wall");
  } else {
    let l, d, u, f, g;
    if ({ year: u, month: f, day: g, time: r, calendar: o, tzAnnotation: l, offset: a, z: d } = Ht(Ce(e)), l) i = et(l), d ? s = "exact" : a || (s = "wall"), c = !0;
    else if (d) throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");
    o || (o = "iso8601"), o = rt(o), n = { year: u, month: f, day: g };
  }
  return i === void 0 ? { plainRelativeTo: Je(n, o) } : { zonedRelativeTo: Le(Oo(n, r, s, s === "option" ? vr(a) : 0, i, "compatible", "reject", c), i, o) };
}
function Bt(t) {
  return m(t, Ze) !== 0 ? "year" : m(t, He) !== 0 ? "month" : m(t, ot) !== 0 ? "week" : m(t, We) !== 0 ? "day" : m(t, Ke) !== 0 ? "hour" : m(t, Ge) !== 0 ? "minute" : m(t, Ve) !== 0 ? "second" : m(t, Xe) !== 0 ? "millisecond" : m(t, Qe) !== 0 ? "microsecond" : "nanosecond";
}
function nn(t, e) {
  return Sr.indexOf(t) > Sr.indexOf(e) ? e : t;
}
function $t(t) {
  return t === "year" || t === "month" || t === "week";
}
function Jt(t) {
  return $t(t) || t === "day" ? "date" : "time";
}
function En(t) {
  return Ie("%calendarImpl%")(t);
}
function so(t) {
  return Ie("%calendarImpl%")(m(t, T));
}
function tt(t, e, n = "date") {
  const r = /* @__PURE__ */ Object.create(null), o = En(t).isoToDate(e, { year: !0, monthCode: !0, day: !0 });
  return r.monthCode = o.monthCode, n !== "month-day" && n !== "date" || (r.day = o.day), n !== "year-month" && n !== "date" || (r.year = o.year), r;
}
function gt(t, e, n, r, o) {
  const i = En(t).extraFields(n), a = n.concat(r, i), s = /* @__PURE__ */ Object.create(null);
  let c = !1;
  a.sort();
  for (let l = 0; l < a.length; l++) {
    const d = a[l], u = e[d];
    if (u !== void 0) c = !0, s[d] = (0, gd[d])(u);
    else if (o !== "partial") {
      if (o.includes(d)) throw new TypeError(`required property '${d}' missing or undefined`);
      s[d] = pd[d];
    }
  }
  if (o === "partial" && !c) throw new TypeError("no supported properties found");
  return s;
}
function $i(t, e = "complete") {
  const n = ["hour", "microsecond", "millisecond", "minute", "nanosecond", "second"];
  let r = !1;
  const o = /* @__PURE__ */ Object.create(null);
  for (let i = 0; i < n.length; i++) {
    const a = n[i], s = t[a];
    s !== void 0 ? (o[a] = A(s), r = !0) : e === "complete" && (o[a] = 0);
  }
  if (!r) throw new TypeError("invalid time-like");
  return o;
}
function _r(t, e) {
  if (fe(t)) {
    if (he(t)) return J($(e)), Je(m(t, z), m(t, T));
    if (K(t)) {
      const c = Tt(m(t, re), m(t, Y));
      return J($(e)), Je(c.isoDate, m(t, T));
    }
    if (ce(t)) return J($(e)), Je(m(t, de).isoDate, m(t, T));
    const s = ho(t);
    return Je(Dn(s, gt(s, t, ["year", "month", "monthCode", "day"], [], []), J($(e))), s);
  }
  let { year: n, month: r, day: o, calendar: i, z: a } = Ht(Ce(t));
  if (a) throw new RangeError("Z designator not supported for PlainDate");
  return i || (i = "iso8601"), i = rt(i), J($(e)), Je({ year: n, month: r, day: o }, i);
}
function co(t, e, n) {
  return te(Dn(t, e, n), Xo(e.hour, e.minute, e.second, e.millisecond, e.microsecond, e.nanosecond, n));
}
function Mr(t, e) {
  let n, r, o;
  if (fe(t)) {
    if (ce(t)) return J($(e)), bt(m(t, de), m(t, T));
    if (K(t)) {
      const s = Tt(m(t, re), m(t, Y));
      return J($(e)), bt(s, m(t, T));
    }
    if (he(t)) return J($(e)), bt(te(m(t, z), { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), m(t, T));
    o = ho(t);
    const i = gt(o, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], []), a = J($(e));
    ({ isoDate: n, time: r } = co(o, i, a));
  } else {
    let i, a, s, c;
    if ({ year: a, month: s, day: c, time: r, calendar: o, z: i } = Ht(Ce(t)), i) throw new RangeError("Z designator not supported for PlainDateTime");
    r === "start-of-day" && (r = { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), ta(a, s, c, r.hour, r.minute, r.second, r.millisecond, r.microsecond, r.nanosecond), o || (o = "iso8601"), o = rt(o), J($(e)), n = { year: a, month: s, day: c };
  }
  return bt(te(n, r), o);
}
function kt(t) {
  const e = Ie("%Temporal.Duration%");
  if (ue(t)) return new e(m(t, Ze), m(t, He), m(t, ot), m(t, We), m(t, Ke), m(t, Ge), m(t, Ve), m(t, Xe), m(t, Qe), m(t, it));
  if (!fe(t)) return (function(o) {
    const { years: i, months: a, weeks: s, days: c, hours: l, minutes: d, seconds: u, milliseconds: f, microseconds: g, nanoseconds: y } = (function(w) {
      const x = cd.exec(w);
      if (!x) throw new RangeError(`invalid duration: ${w}`);
      if (x.every(((I, ee) => ee < 2 || I === void 0))) throw new RangeError(`invalid duration: ${w}`);
      const b = x[1] === "-" ? -1 : 1, k = x[2] === void 0 ? 0 : A(x[2]) * b, C = x[3] === void 0 ? 0 : A(x[3]) * b, M = x[4] === void 0 ? 0 : A(x[4]) * b, _ = x[5] === void 0 ? 0 : A(x[5]) * b, N = x[6] === void 0 ? 0 : A(x[6]) * b, O = x[7], j = x[8], V = x[9], X = x[10], Z = x[11];
      let P = 0, B = 0, H = 0;
      if (O !== void 0) {
        if (j ?? V ?? X ?? Z) throw new RangeError("only the smallest unit can be fractional");
        H = 3600 * A((O + "000000000").slice(0, 9)) * b;
      } else if (P = j === void 0 ? 0 : A(j) * b, V !== void 0) {
        if (X ?? Z) throw new RangeError("only the smallest unit can be fractional");
        H = 60 * A((V + "000000000").slice(0, 9)) * b;
      } else B = X === void 0 ? 0 : A(X) * b, Z !== void 0 && (H = A((Z + "000000000").slice(0, 9)) * b);
      const oe = H % 1e3, W = Math.trunc(H / 1e3) % 1e3, Q = Math.trunc(H / 1e6) % 1e3;
      return B += Math.trunc(H / 1e9) % 60, P += Math.trunc(H / 6e10), ei(k, C, M, _, N, P, B, Q, W, oe), { years: k, months: C, weeks: M, days: _, hours: N, minutes: P, seconds: B, milliseconds: Q, microseconds: W, nanoseconds: oe };
    })(o);
    return new (Ie("%Temporal.Duration%"))(i, a, s, c, l, d, u, f, g, y);
  })(Ce(t));
  const n = { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 };
  let r = hc(t);
  for (let o = 0; o < Ro.length; o++) {
    const i = Ro[o], a = r[i];
    a !== void 0 && (n[i] = a);
  }
  return new e(n.years, n.months, n.weeks, n.days, n.hours, n.minutes, n.seconds, n.milliseconds, n.microseconds, n.nanoseconds);
}
function Nr(t) {
  let e;
  if (fe(t)) {
    if (Ne(t) || K(t)) return St(m(t, Y));
    e = Ri(t);
  } else e = t;
  const { year: n, month: r, day: o, time: i, offset: a, z: s } = (function(w) {
    const x = Ht(w);
    if (!x.z && !x.offset) throw new RangeError("Temporal.Instant requires a time zone offset");
    return x;
  })(Ce(e)), { hour: c = 0, minute: l = 0, second: d = 0, millisecond: u = 0, microsecond: f = 0, nanosecond: g = 0 } = i === "start-of-day" ? {} : i, y = Vr(n, r, o, c, l, d, u, f, g - (s ? 0 : vr(a)));
  return or(y.isoDate), St($e(y));
}
function Xa(t, e) {
  if (fe(t)) {
    if (ut(t)) return J($(e)), nr(m(t, z), m(t, T));
    let s;
    return nt(t, T) ? s = m(t, T) : (s = t.calendar, s === void 0 && (s = "iso8601"), s = uo(s)), nr($o(s, gt(s, t, ["year", "month", "monthCode", "day"], [], []), J($(e))), s);
  }
  let { month: n, day: r, referenceISOYear: o, calendar: i } = Qi(Ce(t));
  if (i === void 0 && (i = "iso8601"), i = rt(i), J($(e)), i === "iso8601") return nr({ year: 1972, month: n, day: r }, i);
  let a = { year: o, month: n, day: r };
  return Wn(a), a = $o(i, tt(i, a, "month-day"), "constrain"), nr(a, i);
}
function yn(t, e) {
  let n;
  if (fe(t)) {
    if (pe(t)) return J($(e)), en(m(t, me));
    if (ce(t)) return J($(e)), en(m(t, de).time);
    if (K(t)) {
      const l = Tt(m(t, re), m(t, Y));
      return J($(e)), en(l.time);
    }
    const { hour: r, minute: o, second: i, millisecond: a, microsecond: s, nanosecond: c } = $i(t);
    n = Xo(r, o, i, a, s, c, J($(e)));
  } else n = cc(Ce(t)), J($(e));
  return en(n);
}
function mc(t) {
  return t === void 0 ? { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 } : m(yn(t), me);
}
function Rr(t, e) {
  if (fe(t)) {
    if (Re(t)) return J($(e)), rr(m(t, z), m(t, T));
    const s = ho(t);
    return rr(Wr(s, gt(s, t, ["year", "month", "monthCode"], [], []), J($(e))), s);
  }
  let { year: n, month: r, referenceISODay: o, calendar: i } = Xi(Ce(t));
  i === void 0 && (i = "iso8601"), i = rt(i), J($(e));
  let a = { year: n, month: r, day: o };
  return na(a), a = Wr(i, tt(i, a, "year-month"), "constrain"), rr(a, i);
}
function Oo(t, e, n, r, o, i, a, s) {
  if (e === "start-of-day") return fn(o, t);
  const c = te(t, e);
  if (n === "wall" || a === "ignore") return Pe(o, c, i);
  if (n === "exact" || a === "use") {
    const u = Vr(t.year, t.month, t.day, e.hour, e.minute, e.second, e.millisecond, e.microsecond, e.nanosecond - r);
    or(u.isoDate);
    const f = $e(u);
    return jt(f), f;
  }
  or(t);
  const l = $e(c), d = Kr(o, c);
  for (let u = 0; u < d.length; u++) {
    const f = d[u], g = h.toNumber(h.subtract(l, f)), y = vn(g, 6e10, "halfExpand");
    if (g === r || s && y === r) return f;
  }
  if (a === "reject") {
    const u = Ii(r), f = Gr(c, "iso8601", "auto");
    throw new RangeError(`Offset ${u} is invalid for ${f} in ${o}`);
  }
  return Cc(d, o, c, i);
}
function Or(t, e) {
  let n, r, o, i, a, s, c, l = !1, d = "option";
  if (fe(t)) {
    if (K(t)) {
      const w = $(e);
      return Yr(w), Do(w, "reject"), J(w), Le(m(t, Y), m(t, re), m(t, T));
    }
    a = ho(t);
    const f = gt(a, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], ["timeZone"]);
    ({ offset: i, timeZone: o } = f), i === void 0 && (d = "wall");
    const g = $(e);
    s = Yr(g), c = Do(g, "reject");
    const y = J(g);
    ({ isoDate: n, time: r } = co(a, f, y));
  } else {
    let f, g, y, w, x;
    ({ year: y, month: w, day: x, time: r, tzAnnotation: f, offset: i, z: g, calendar: a } = (function(k) {
      const C = Ht(k);
      if (!C.tzAnnotation) throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");
      return C;
    })(Ce(t))), o = et(f), g ? d = "exact" : i || (d = "wall"), a || (a = "iso8601"), a = rt(a), l = !0;
    const b = $(e);
    s = Yr(b), c = Do(b, "reject"), J(b), n = { year: y, month: w, day: x };
  }
  let u = 0;
  return d === "option" && (u = vr(i)), Le(Oo(n, r, d, u, o, s, c, l), o, a);
}
function fc(t, e, n) {
  Wn(e), un(t), q(t, z, e), q(t, T, n), q(t, Hs, !0);
}
function Je(t, e) {
  const n = Ie("%Temporal.PlainDate%"), r = Object.create(n.prototype);
  return fc(r, t, e), r;
}
function gc(t, e, n) {
  Yn(e), un(t), q(t, de, e), q(t, T, n);
}
function bt(t, e) {
  const n = Ie("%Temporal.PlainDateTime%"), r = Object.create(n.prototype);
  return gc(r, t, e), r;
}
function pc(t, e, n) {
  Wn(e), un(t), q(t, z, e), q(t, T, n), q(t, Ks, !0);
}
function nr(t, e) {
  const n = Ie("%Temporal.PlainMonthDay%"), r = Object.create(n.prototype);
  return pc(r, t, e), r;
}
function yc(t, e) {
  un(t), q(t, me, e);
}
function en(t) {
  const e = Ie("%Temporal.PlainTime%"), n = Object.create(e.prototype);
  return yc(n, t), n;
}
function vc(t, e, n) {
  na(e), un(t), q(t, z, e), q(t, T, n), q(t, Ws, !0);
}
function rr(t, e) {
  const n = Ie("%Temporal.PlainYearMonth%"), r = Object.create(n.prototype);
  return vc(r, t, e), r;
}
function wc(t, e) {
  jt(e), un(t), q(t, Y, e);
}
function St(t) {
  const e = Ie("%Temporal.Instant%"), n = Object.create(e.prototype);
  return wc(n, t), n;
}
function bc(t, e, n, r) {
  jt(e), un(t), q(t, Y, e), q(t, re, n), q(t, T, r);
}
function Le(t, e, n = "iso8601") {
  const r = Ie("%Temporal.ZonedDateTime%"), o = Object.create(r.prototype);
  return bc(o, t, e, n), o;
}
function Qa(t) {
  return Oi.filter(((e) => t[e] !== void 0));
}
function Sn(t, e, n) {
  const r = Qa(n), o = En(t).fieldKeysToIgnore(r), i = /* @__PURE__ */ Object.create(null), a = Qa(e);
  for (let s = 0; s < Oi.length; s++) {
    let c;
    const l = Oi[s];
    a.includes(l) && !o.includes(l) && (c = e[l]), r.includes(l) && (c = n[l]), c !== void 0 && (i[l] = c);
  }
  return i;
}
function mt(t, e, n, r) {
  const o = En(t).dateAdd(e, n, r);
  return Wn(o), o;
}
function lo(t, e, n, r) {
  return En(t).dateUntil(e, n, r);
}
function uo(t) {
  if (fe(t) && nt(t, T)) return m(t, T);
  const e = Ce(t);
  try {
    return rt(e);
  } catch {
  }
  let n;
  try {
    ({ calendar: n } = Ht(e));
  } catch {
    try {
      ({ calendar: n } = cc(e));
    } catch {
      try {
        ({ calendar: n } = Xi(e));
      } catch {
        ({ calendar: n } = Qi(e));
      }
    }
  }
  return n || (n = "iso8601"), rt(n);
}
function ho(t) {
  if (nt(t, T)) return m(t, T);
  const { calendar: e } = t;
  return e === void 0 ? "iso8601" : uo(e);
}
function At(t, e) {
  return rt(t) === rt(e);
}
function Dn(t, e, n) {
  const r = En(t);
  r.resolveFields(e, "date");
  const o = r.dateToISO(e, n);
  return Wn(o), o;
}
function Wr(t, e, n) {
  const r = En(t);
  r.resolveFields(e, "year-month"), e.day = 1;
  const o = r.dateToISO(e, n);
  return na(o), o;
}
function $o(t, e, n) {
  const r = En(t);
  r.resolveFields(e, "month-day");
  const o = r.monthDayToISOReferenceDate(e, n);
  return Wn(o), o;
}
function et(t) {
  if (fe(t) && K(t)) return m(t, re);
  const e = Ce(t);
  if (e === "UTC") return "UTC";
  const { tzName: n, offsetMinutes: r } = (function(i) {
    const { tzAnnotation: a, offset: s, z: c } = (function(l) {
      if (lc.test(l)) return { tzAnnotation: l, offset: void 0, z: !1 };
      try {
        const { tzAnnotation: d, offset: u, z: f } = Ht(l);
        if (f || d || u) return { tzAnnotation: d, offset: u, z: f };
      } catch {
      }
      uc(l);
    })(i);
    return a ? bn(a) : c ? bn("UTC") : s ? bn(s) : void 0;
  })(e);
  if (r !== void 0) return Bi(r);
  const o = Io(n);
  if (!o) throw new RangeError(`Unrecognized time zone ${n}`);
  return o.identifier;
}
function xc(t, e) {
  if (t === e) return !0;
  const n = bn(t).offsetMinutes, r = bn(e).offsetMinutes;
  if (n === void 0 && r === void 0) {
    const o = Io(e);
    if (!o) return !1;
    const i = Io(t);
    return !!i && i.primaryIdentifier === o.primaryIdentifier;
  }
  return n === r;
}
function tn(t, e) {
  const n = bn(t).offsetMinutes;
  return n !== void 0 ? 6e10 * n : Li(t, e);
}
function Ii(t) {
  const e = t < 0 ? "-" : "+", n = Math.abs(t), r = Math.floor(n / 36e11), o = Math.floor(n / 6e10) % 60, i = Math.floor(n / 1e9) % 60, a = n % 1e9;
  return `${e}${Qo(r, o, i, a, i === 0 && a === 0 ? "minute" : "auto")}`;
}
function Tt(t, e) {
  const n = tn(t, e);
  let { isoDate: { year: r, month: o, day: i }, time: { hour: a, minute: s, second: c, millisecond: l, microsecond: d, nanosecond: u } } = kc(e);
  return Vr(r, o, i, a, s, c, l, d, u + n);
}
function Pe(t, e, n) {
  return Cc(Kr(t, e), t, e, n);
}
function Cc(t, e, n, r) {
  const o = t.length;
  if (o === 1) return t[0];
  if (o) switch (r) {
    case "compatible":
    case "earlier":
      return t[0];
    case "later":
      return t[o - 1];
    case "reject":
      throw new RangeError("multiple instants found");
  }
  if (r === "reject") throw new RangeError("multiple instants found");
  const i = $e(n), a = h.subtract(i, xn);
  jt(a);
  const s = tn(e, a), c = h.add(i, xn);
  jt(c);
  const l = tn(e, c) - s;
  switch (r) {
    case "earlier": {
      const d = G.fromComponents(0, 0, 0, 0, 0, -l), u = lr(n.time, d);
      return Kr(e, te(lt(n.isoDate.year, n.isoDate.month, n.isoDate.day + u.deltaDays), u))[0];
    }
    case "compatible":
    case "later": {
      const d = G.fromComponents(0, 0, 0, 0, 0, l), u = lr(n.time, d), f = Kr(e, te(lt(n.isoDate.year, n.isoDate.month, n.isoDate.day + u.deltaDays), u));
      return f[f.length - 1];
    }
  }
}
function Kr(t, e) {
  if (t === "UTC") return or(e.isoDate), [$e(e)];
  const n = bn(t).offsetMinutes;
  if (n !== void 0) {
    const r = Vr(e.isoDate.year, e.isoDate.month, e.isoDate.day, e.time.hour, e.time.minute - n, e.time.second, e.time.millisecond, e.time.microsecond, e.time.nanosecond);
    or(r.isoDate);
    const o = $e(r);
    return jt(o), [o];
  }
  return or(e.isoDate), (function(r, o) {
    let i = $e(o), a = h.subtract(i, xn);
    h.lessThan(a, Zr) && (a = i);
    let s = h.add(i, xn);
    h.greaterThan(s, ar) && (s = i);
    const c = Li(r, a), l = Li(r, s);
    return (c === l ? [c] : [c, l]).map(((u) => {
      const f = h.subtract(i, h.BigInt(u)), g = (function(y, w) {
        const { epochMilliseconds: x, time: { millisecond: b, microsecond: k, nanosecond: C } } = kc(w), { year: M, month: _, day: N, hour: O, minute: j, second: V } = Tc(y, x);
        return Vr(M, _, N, O, j, V, b, k, C);
      })(r, f);
      if (dr(o, g) === 0) return jt(f), f;
    })).filter(((u) => u !== void 0));
  })(t, e);
}
function fn(t, e) {
  const n = te(e, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), r = Kr(t, n);
  if (r.length) return r[0];
  const o = $e(n), i = h.subtract(o, xn);
  return jt(i), ea(t, i);
}
function mo(t) {
  let e;
  return e = t < 0 || t > 9999 ? (t < 0 ? "-" : "+") + Hr(Math.abs(t), 6) : Hr(t, 4), e;
}
function ft(t) {
  return Hr(t, 2);
}
function Dc(t, e) {
  let n;
  if (e === "auto") {
    if (t === 0) return "";
    n = Hr(t, 9).replace(/0+$/, "");
  } else {
    if (e === 0) return "";
    n = Hr(t, 9).slice(0, e);
  }
  return `.${n}`;
}
function Qo(t, e, n, r, o) {
  let i = `${ft(t)}:${ft(e)}`;
  return o === "minute" || (i += `:${ft(n)}`, i += Dc(r, o)), i;
}
function Ba(t, e, n) {
  let r = e;
  r === void 0 && (r = "UTC");
  const o = m(t, Y), i = Gr(Tt(r, o), "iso8601", n, "never");
  let a = "Z";
  return e !== void 0 && (a = Ec(tn(r, o))), `${i}${a}`;
}
function wo(t, e) {
  const n = m(t, Ze), r = m(t, He), o = m(t, ot), i = m(t, We), a = m(t, Ke), s = m(t, Ge), c = So(t);
  let l = "";
  n !== 0 && (l += `${Math.abs(n)}Y`), r !== 0 && (l += `${Math.abs(r)}M`), o !== 0 && (l += `${Math.abs(o)}W`), i !== 0 && (l += `${Math.abs(i)}D`);
  let d = "";
  a !== 0 && (d += `${Math.abs(a)}H`), s !== 0 && (d += `${Math.abs(s)}M`);
  const u = G.fromComponents(0, 0, m(t, Ve), m(t, Xe), m(t, Qe), m(t, it));
  u.isZero() && !["second", "millisecond", "microsecond", "nanosecond"].includes(Bt(t)) && e === "auto" || (d += `${Math.abs(u.sec)}${Dc(Math.abs(u.subsec), e)}S`);
  let f = `${c < 0 ? "-" : ""}P${l}`;
  return d && (f = `${f}T${d}`), f;
}
function Ja(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, z);
  return `${mo(n)}-${ft(r)}-${ft(o)}${ro(m(t, T), e)}`;
}
function es({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a) {
  return Qo(t, e, n, 1e6 * r + 1e3 * o + i, a);
}
function Gr(t, e, n, r = "auto") {
  const { isoDate: { year: o, month: i, day: a }, time: { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f } } = t;
  return `${mo(o)}-${ft(i)}-${ft(a)}T${Qo(s, c, l, 1e6 * d + 1e3 * u + f, n)}${ro(e, r)}`;
}
function ts(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, z);
  let i = `${ft(r)}-${ft(o)}`;
  const a = m(t, T);
  e !== "always" && e !== "critical" && a === "iso8601" || (i = `${mo(n)}-${i}`);
  const s = ro(a, e);
  return s && (i += s), i;
}
function ns(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, z);
  let i = `${mo(n)}-${ft(r)}`;
  const a = m(t, T);
  e !== "always" && e !== "critical" && a === "iso8601" || (i += `-${ft(o)}`);
  const s = ro(a, e);
  return s && (i += s), i;
}
function rs(t, e, n = "auto", r = "auto", o = "auto", i = void 0) {
  let a = m(t, Y);
  if (i) {
    const { unit: d, increment: u, roundingMode: f } = i;
    a = zi(a, u, d, f);
  }
  const s = m(t, re), c = tn(s, a);
  let l = Gr(Tt(s, a), "iso8601", e, "never");
  return o !== "never" && (l += Ec(c)), r !== "never" && (l += `[${r === "critical" ? "!" : ""}${s}]`), l += ro(m(t, T), n), l;
}
function os(t) {
  return dc.test(t);
}
function vr(t) {
  const e = xd.exec(t);
  if (!e) throw new RangeError(`invalid time zone offset: ${t}; must match ±HH:MM[:SS.SSSSSSSSS]`);
  return (e[1] === "-" ? -1 : 1) * (1e9 * (60 * (60 * +e[2] + +(e[3] || 0)) + +(e[4] || 0)) + +((e[5] || 0) + "000000000").slice(0, 9));
}
let Nn;
const wd = Object.assign(/* @__PURE__ */ Object.create(null), { "/": !0, "-": !0, _: !0 });
function Io(t) {
  var i;
  if (Nn === void 0) {
    const a = (i = Intl.supportedValuesOf) == null ? void 0 : i.call(Intl, "timeZone");
    if (a) {
      Nn = /* @__PURE__ */ new Map();
      for (let s = 0; s < a.length; s++) {
        const c = a[s];
        Nn.set(Xr(c), c);
      }
    } else Nn = null;
  }
  const e = Xr(t);
  let n = Nn == null ? void 0 : Nn.get(e);
  if (n) return { identifier: n, primaryIdentifier: n };
  try {
    n = sc(t).resolvedOptions().timeZone;
  } catch {
    return;
  }
  if (e === "antarctica/south_pole" && (n = "Antarctica/McMurdo"), fd.has(t)) throw new RangeError(`${t} is a legacy time zone identifier from ICU. Use ${n} instead`);
  const r = [...e].map(((a, s) => s === 0 || wd[e[s - 1]] ? a.toUpperCase() : a)).join("").split("/");
  if (r.length === 1) return e === "gb-eire" ? { identifier: "GB-Eire", primaryIdentifier: n } : { identifier: e.length <= 3 || /[-0-9]/.test(e) ? e.toUpperCase() : r[0], primaryIdentifier: n };
  if (r[0] === "Etc") return { identifier: `Etc/${["Zulu", "Greenwich", "Universal"].includes(r[1]) ? r[1] : r[1].toUpperCase()}`, primaryIdentifier: n };
  if (r[0] === "Us") return { identifier: `US/${r[1]}`, primaryIdentifier: n };
  const o = /* @__PURE__ */ new Map([["Act", "ACT"], ["Lhi", "LHI"], ["Nsw", "NSW"], ["Dar_Es_Salaam", "Dar_es_Salaam"], ["Port_Of_Spain", "Port_of_Spain"], ["Port-Au-Prince", "Port-au-Prince"], ["Isle_Of_Man", "Isle_of_Man"], ["Comodrivadavia", "ComodRivadavia"], ["Knox_In", "Knox_IN"], ["Dumontdurville", "DumontDUrville"], ["Mcmurdo", "McMurdo"], ["Denoronha", "DeNoronha"], ["Easterisland", "EasterIsland"], ["Bajanorte", "BajaNorte"], ["Bajasur", "BajaSur"]]);
  return r[1] = o.get(r[1]) ?? r[1], r.length > 2 && (r[2] = o.get(r[2]) ?? r[2]), { identifier: r.join("/"), primaryIdentifier: n };
}
function In(t, e) {
  const { year: n, month: r, day: o, hour: i, minute: a, second: s } = Tc(t, e);
  let c = e % 1e3;
  return c < 0 && (c += 1e3), 1e6 * (Ji({ isoDate: { year: n, month: r, day: o }, time: { hour: i, minute: a, second: s, millisecond: c } }) - e);
}
function Li(t, e) {
  return In(t, _t(e, "floor"));
}
function Bi(t) {
  const e = t < 0 ? "-" : "+", n = Math.abs(t);
  return `${e}${Qo(Math.floor(n / 60), n % 60, 0, 0, "minute")}`;
}
function Ec(t) {
  return Bi(vn(t, ld, "halfExpand") / 6e10);
}
function Ji({ isoDate: { year: t, month: e, day: n }, time: { hour: r, minute: o, second: i, millisecond: a } }) {
  const s = t % 400, c = (t - s) / 400, l = /* @__PURE__ */ new Date();
  return l.setUTCHours(r, o, i, a), l.setUTCFullYear(s, e - 1, n), l.getTime() + hd * c;
}
function $e(t) {
  const e = Ji(t), n = 1e3 * t.time.microsecond + t.time.nanosecond;
  return h.add(Yt(e), h.BigInt(n));
}
function kc(t) {
  let e = _t(t, "trunc"), n = h.toNumber(h.remainder(t, to));
  n < 0 && (n += 1e6, e -= 1);
  const r = Math.floor(n / 1e3) % 1e3, o = n % 1e3, i = new Date(e);
  return { epochMilliseconds: e, isoDate: { year: i.getUTCFullYear(), month: i.getUTCMonth() + 1, day: i.getUTCDate() }, time: { hour: i.getUTCHours(), minute: i.getUTCMinutes(), second: i.getUTCSeconds(), millisecond: i.getUTCMilliseconds(), microsecond: r, nanosecond: o } };
}
function ea(t, e) {
  if (t === "UTC") return null;
  const n = _t(e, "floor");
  if (n < Lr) return ea(t, Yt(Lr));
  const r = Date.now(), o = Math.max(n, r) + 366 * Cn * 3;
  let i = n, a = In(t, i), s = i, c = a;
  for (; a === c && i < o; ) {
    if (s = i + 2 * Cn * 7, s > ac) return null;
    c = In(t, s), a === c && (i = s);
  }
  return a === c ? null : Yt(Pc(((l) => In(t, l)), i, s, a, c));
}
function Si(t, e) {
  if (t === "UTC") return null;
  const n = _t(e, "ceil"), r = Date.now(), o = r + 366 * Cn * 3;
  if (n > o) {
    const l = Si(t, Yt(o));
    if (l === null || h.lessThan(l, Yt(r))) return l;
  }
  if (t === "Africa/Casablanca" || t === "Africa/El_Aaiun") {
    const l = Date.UTC(2088, 0, 1);
    if (l < n) return Si(t, Yt(l));
  }
  let i = n - 1;
  if (i < Lr) return null;
  let a = In(t, i), s = i, c = a;
  for (; a === c && i > Lr; ) {
    if (s = i - 2 * Cn * 7, s < Lr) return null;
    c = In(t, s), a === c && (i = s);
  }
  return a === c ? null : Yt(Pc(((l) => In(t, l)), s, i, c, a));
}
function Tc(t, e) {
  return (function(n) {
    const r = n.split(/[^\w]+/);
    if (r.length !== 7) throw new RangeError(`expected 7 parts in "${n}`);
    const o = +r[0], i = +r[1];
    let a = +r[2];
    const s = r[3];
    if (s[0] === "b" || s[0] === "B") a = 1 - a;
    else if (s[0] !== "a" && s[0] !== "A") throw new RangeError(`Unknown era ${s} in "${n}`);
    const c = r[4] === "24" ? 0 : +r[4], l = +r[5], d = +r[6];
    if (!(Number.isFinite(a) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(c) && Number.isFinite(l) && Number.isFinite(d))) throw new RangeError(`Invalid number in "${n}`);
    return { year: a, month: o, day: i, hour: c, minute: l, second: d };
  })(sc(t).format(e));
}
function Lo(t) {
  return t !== void 0 && !(t % 4 != 0 || t % 100 == 0 && t % 400 != 0);
}
function Ln(t, e) {
  return { standard: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], leapyear: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] }[Lo(t) ? "leapyear" : "standard"][e - 1];
}
function So(t) {
  const e = [m(t, Ze), m(t, He), m(t, ot), m(t, We), m(t, Ke), m(t, Ge), m(t, Ve), m(t, Xe), m(t, Qe), m(t, it)];
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function Bo(t) {
  const e = ["years", "months", "weeks", "days"];
  for (let n = 0; n < e.length; n++) {
    const r = t[e[n]];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function _c(t) {
  const e = Bo(t.date);
  return e !== 0 ? e : t.time.sign();
}
function $n(t, e) {
  let n = t, r = e;
  if (!Number.isFinite(n) || !Number.isFinite(r)) throw new RangeError("infinity is out of range");
  return r -= 1, n += Math.floor(r / 12), r %= 12, r < 0 && (r += 12), r += 1, { year: n, month: r };
}
function lt(t, e, n) {
  let r = t, o = e, i = n;
  if (!Number.isFinite(i)) throw new RangeError("infinity is out of range");
  ({ year: r, month: o } = $n(r, o));
  const a = 146097;
  if (Math.abs(i) > a) {
    const l = Math.trunc(i / a);
    r += 400 * l, i -= l * a;
  }
  let s = 0, c = o > 2 ? r : r - 1;
  for (; s = Lo(c) ? 366 : 365, i < -s; ) r -= 1, c -= 1, i += s;
  for (c += 1; s = Lo(c) ? 366 : 365, i > s; ) r += 1, c += 1, i -= s;
  for (; i < 1; ) ({ year: r, month: o } = $n(r, o - 1)), i += Ln(r, o);
  for (; i > Ln(r, o); ) i -= Ln(r, o), { year: r, month: o } = $n(r, o + 1);
  return { year: r, month: o, day: i };
}
function Vr(t, e, n, r, o, i, a, s, c) {
  const l = gn(r, o, i, a, s, c);
  return te(lt(t, e, n + l.deltaDays), l);
}
function gn(t, e, n, r, o, i) {
  let a, s = t, c = e, l = n, d = r, u = o, f = i;
  ({ div: a, mod: f } = tr(f, 3)), u += a, f < 0 && (u -= 1, f += 1e3), { div: a, mod: u } = tr(u, 3), d += a, u < 0 && (d -= 1, u += 1e3), l += Math.trunc(d / 1e3), d %= 1e3, d < 0 && (l -= 1, d += 1e3), c += Math.trunc(l / 60), l %= 60, l < 0 && (c -= 1, l += 60), s += Math.trunc(c / 60), c %= 60, c < 0 && (s -= 1, c += 60);
  let g = Math.trunc(s / 24);
  return s %= 24, s < 0 && (g -= 1, s += 24), g += 0, s += 0, c += 0, l += 0, d += 0, u += 0, f += 0, { deltaDays: g, hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f };
}
function is(t, e) {
  const n = Se(t, 0);
  if (Bo(n) === 0) return t.days;
  const r = m(e, z), o = mt(m(e, T), r, n, "constrain"), i = zn(r.year, r.month - 1, r.day), a = zn(o.year, o.month - 1, o.day) - i;
  return t.days + a;
}
function dt(t) {
  return new (Ie("%Temporal.Duration%"))(-m(t, Ze), -m(t, He), -m(t, ot), -m(t, We), -m(t, Ke), -m(t, Ge), -m(t, Ve), -m(t, Xe), -m(t, Qe), -m(t, it));
}
function Be(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function Mc(t, e, n) {
  const r = Be(e, 1, 12);
  return { year: t, month: r, day: Be(n, 1, Ln(t, r)) };
}
function Te(t, e, n) {
  if (t < e || t > n) throw new RangeError(`value out of range: ${e} <= ${t} <= ${n}`);
}
function Pn(t, e, n) {
  Te(e, 1, 12), Te(n, 1, Ln(t, e));
}
function Wn(t) {
  Yn(te(t, { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }));
}
function Jo(t, e, n, r, o, i) {
  Te(t, 0, 23), Te(e, 0, 59), Te(n, 0, 59), Te(r, 0, 999), Te(o, 0, 999), Te(i, 0, 999);
}
function ta(t, e, n, r, o, i, a, s, c) {
  Pn(t, e, n), Jo(r, o, i, a, s, c);
}
function Yn(t) {
  const e = $e(t);
  (h.lessThan(e, dd) || h.greaterThan(e, ud)) && jt(e);
}
function Pi(t) {
  $e(t);
}
function jt(t) {
  if (h.lessThan(t, Zr) || h.greaterThan(t, ar)) throw new RangeError("date/time value is outside of supported range");
}
function na({ year: t, month: e }) {
  Te(t, Ha, Wa), t === Ha ? Te(e, 4, 12) : t === Wa && Te(e, 1, 9);
}
function ei(t, e, n, r, o, i, a, s, c, l) {
  let d = 0;
  const u = [t, e, n, r, o, i, a, s, c, l];
  for (let b = 0; b < u.length; b++) {
    const k = u[b];
    if (k === 1 / 0 || k === -1 / 0) throw new RangeError("infinite values not allowed as duration fields");
    if (k !== 0) {
      const C = k < 0 ? -1 : 1;
      if (d !== 0 && C !== d) throw new RangeError("mixed-sign values not allowed as duration fields");
      d = C;
    }
  }
  if (Math.abs(t) >= 2 ** 32 || Math.abs(e) >= 2 ** 32 || Math.abs(n) >= 2 ** 32) throw new RangeError("years, months, and weeks must be < 2³²");
  const f = tr(s, 3), g = tr(c, 6), y = tr(l, 9), w = tr(1e6 * f.mod + 1e3 * g.mod + y.mod, 9).div, x = 86400 * r + 3600 * o + 60 * i + a + f.div + g.div + y.div + w;
  if (!Number.isSafeInteger(x)) throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s");
}
function er(t) {
  return { date: { years: m(t, Ze), months: m(t, He), weeks: m(t, ot), days: m(t, We) }, time: G.fromComponents(m(t, Ke), m(t, Ge), m(t, Ve), m(t, Xe), m(t, Qe), m(t, it)) };
}
function Pt(t) {
  const e = G.fromComponents(m(t, Ke), m(t, Ge), m(t, Ve), m(t, Xe), m(t, Qe), m(t, it)).add24HourDays(m(t, We));
  return { date: { years: m(t, Ze), months: m(t, He), weeks: m(t, ot), days: 0 }, time: e };
}
function Nc(t) {
  const e = Pt(t), n = Math.trunc(e.time.sec / 86400);
  return ei(e.date.years, e.date.months, e.date.weeks, n, 0, 0, 0, 0, 0, 0), { ...e.date, days: n };
}
function xt(t, e) {
  const n = t.time.sign();
  let r = t.time.abs().subsec, o = 0, i = 0, a = t.time.abs().sec, s = 0, c = 0, l = 0;
  switch (e) {
    case "year":
    case "month":
    case "week":
    case "day":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60, c = Math.trunc(s / 60), s %= 60, l = Math.trunc(c / 24), c %= 24;
      break;
    case "hour":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60, c = Math.trunc(s / 60), s %= 60;
      break;
    case "minute":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3, s = Math.trunc(a / 60), a %= 60;
      break;
    case "second":
      o = Math.trunc(r / 1e3), r %= 1e3, i = Math.trunc(o / 1e3), o %= 1e3, a += Math.trunc(i / 1e3), i %= 1e3;
      break;
    case "millisecond":
      o = Math.trunc(r / 1e3), r %= 1e3, i = hi(a, 3, Math.trunc(o / 1e3)), o %= 1e3, a = 0;
      break;
    case "microsecond":
      o = hi(a, 6, Math.trunc(r / 1e3)), r %= 1e3, a = 0;
      break;
    case "nanosecond":
      r = hi(a, 9, r), a = 0;
  }
  return new (Ie("%Temporal.Duration%"))(t.date.years, t.date.months, t.date.weeks, t.date.days + n * l, n * c, n * s, n * a, n * i, n * o, n * r);
}
function rn(t, e) {
  return Bo(t), e.sign(), { date: t, time: e };
}
function zn(t, e, n) {
  return Ji({ isoDate: { year: t, month: e + 1, day: n }, time: { hour: 0, minute: 0, second: 0, millisecond: 0 } }) / Cn;
}
function or({ year: t, month: e, day: n }) {
  if (Math.abs(zn(t, e - 1, n)) > 1e8) throw new RangeError("date/time value is outside the supported range");
}
function ra(t, e) {
  const n = e.hour - t.hour, r = e.minute - t.minute, o = e.second - t.second, i = e.millisecond - t.millisecond, a = e.microsecond - t.microsecond, s = e.nanosecond - t.nanosecond;
  return G.fromComponents(n, r, o, i, a, s);
}
function oa(t, e, n, r, o) {
  let i = G.fromEpochNsDiff(e, t);
  return i = Po(i, n, r, o), rn({ years: 0, months: 0, weeks: 0, days: 0 }, i);
}
function Rc(t, e, n, r) {
  Pi(t), Pi(e);
  let o = ra(t.time, e.time);
  const i = o.sign(), a = Ft(t.isoDate, e.isoDate);
  let s = e.isoDate;
  a === i && (s = lt(s.year, s.month, s.day + i), o = o.add24HourDays(-i));
  const c = nn("day", r), l = lo(n, t.isoDate, s, c);
  return r !== c && (o = o.add24HourDays(l.days), l.days = 0), rn(l, o);
}
function Oc(t, e, n, r, o) {
  const i = h.subtract(e, t);
  if (h.equal(i, ht)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: G.ZERO };
  const a = h.lessThan(i, ht) ? -1 : 1, s = Tt(n, t), c = Tt(n, e);
  let l, d = 0, u = a === 1 ? 2 : 1, f = ra(s.time, c.time);
  for (f.sign() === -a && d++; d <= u; d++) {
    l = te(lt(c.isoDate.year, c.isoDate.month, c.isoDate.day - d * a), s.time);
    const y = Pe(n, l, "compatible");
    if (f = G.fromEpochNsDiff(e, y), f.sign() !== -a) break;
  }
  const g = nn("day", o);
  return rn(lo(r, s.isoDate, l.isoDate, g), f);
}
function $c(t, e, n, r, o, i, a, s, c) {
  let l, d, u, f, g = e;
  switch (s) {
    case "year": {
      const P = vn(g.date.years, a, "trunc");
      l = P, d = P + a * t, u = { years: l, months: 0, weeks: 0, days: 0 }, f = { ...u, years: d };
      break;
    }
    case "month": {
      const P = vn(g.date.months, a, "trunc");
      l = P, d = P + a * t, u = Se(g.date, 0, 0, l), f = Se(g.date, 0, 0, d);
      break;
    }
    case "week": {
      const P = Se(g.date, 0, 0), B = mt(i, r.isoDate, P, "constrain"), H = lo(i, B, lt(B.year, B.month, B.day + g.date.days), "week"), oe = vn(g.date.weeks + H.weeks, a, "trunc");
      l = oe, d = oe + a * t, u = Se(g.date, 0, l), f = Se(g.date, 0, d);
      break;
    }
    case "day": {
      const P = vn(g.date.days, a, "trunc");
      l = P, d = P + a * t, u = Se(g.date, l), f = Se(g.date, d);
      break;
    }
  }
  const y = mt(i, r.isoDate, u, "constrain"), w = mt(i, r.isoDate, f, "constrain");
  let x, b;
  const k = te(y, r.time), C = te(w, r.time);
  o ? (x = Pe(o, k, "compatible"), b = Pe(o, C, "compatible")) : (x = $e(k), b = $e(C));
  const M = G.fromEpochNsDiff(n, x), _ = G.fromEpochNsDiff(b, x), N = Ho(c, t < 0 ? "negative" : "positive"), O = M.add(M).abs().subtract(_.abs()).sign(), j = Math.abs(l) / a % 2 == 0, V = M.isZero() ? Math.abs(l) : M.cmp(_) ? Wo(Math.abs(l), Math.abs(d), O, j, N) : Math.abs(d), X = new G(h.add(h.multiply(_.totalNs, h.BigInt(l)), h.multiply(M.totalNs, h.BigInt(a * t)))).fdiv(_.totalNs), Z = V === Math.abs(d);
  return g = { date: Z ? f : u, time: G.ZERO }, { nudgeResult: { duration: g, nudgedEpochNs: Z ? b : x, didExpandCalendarUnit: Z }, total: X };
}
function ti(t, e, n, r, o, i, a, s, c) {
  let l = t;
  const d = $t(s) || r && s === "day", u = _c(l) < 0 ? -1 : 1;
  let f;
  return d ? { nudgeResult: f } = $c(u, l, e, n, r, o, a, s, c) : f = r ? (function(g, y, w, x, b, k, C, M) {
    let _ = y;
    const N = mt(b, w.isoDate, _.date, "constrain"), O = te(N, w.time), j = te(lt(N.year, N.month, N.day + g), w.time), V = Pe(x, O, "compatible"), X = Pe(x, j, "compatible"), Z = G.fromEpochNsDiff(X, V);
    if (Z.sign() !== g) throw new RangeError("time zone returned inconsistent Instants");
    const P = h.BigInt(cr[C] * k);
    let B = _.time.round(P, M);
    const H = B.subtract(Z), oe = H.sign() !== -g;
    let W, Q;
    return oe ? (W = g, B = H.round(P, M), Q = B.addToEpochNs(X)) : (W = 0, Q = B.addToEpochNs(V)), { duration: rn(Se(_.date, _.date.days + W), B), nudgedEpochNs: Q, didExpandCalendarUnit: oe };
  })(u, l, n, r, o, a, s, c) : (function(g, y, w, x, b, k) {
    let C = g;
    const M = C.time.add24HourDays(C.date.days), _ = M.round(h.BigInt(x * cr[b]), k), N = _.subtract(M), { quotient: O } = M.divmod(No), { quotient: j } = _.divmod(No), V = Math.sign(j - O) === M.sign(), X = N.addToEpochNs(y);
    let Z = 0, P = _;
    return Jt(w) === "date" && (Z = j, P = _.add(G.fromComponents(24 * -j, 0, 0, 0, 0, 0))), { duration: { date: Se(C.date, Z), time: P }, nudgedEpochNs: X, didExpandCalendarUnit: V };
  })(l, e, i, a, s, c), l = f.duration, f.didExpandCalendarUnit && s !== "week" && (l = (function(g, y, w, x, b, k, C, M) {
    let _ = y;
    if (M === C) return _;
    const N = Sr.indexOf(C);
    for (let O = Sr.indexOf(M) - 1; O >= N; O--) {
      const j = Sr[O];
      if (j === "week" && C !== "week") continue;
      let V;
      switch (j) {
        case "year":
          V = { years: _.date.years + g, months: 0, weeks: 0, days: 0 };
          break;
        case "month": {
          const P = _.date.months + g;
          V = Se(_.date, 0, 0, P);
          break;
        }
        case "week": {
          const P = _.date.weeks + g;
          V = Se(_.date, 0, P);
          break;
        }
      }
      const X = te(mt(k, x.isoDate, V, "constrain"), x.time);
      let Z;
      if (Z = b ? Pe(b, X, "compatible") : $e(X), _o(w, Z) === -g) break;
      _ = { date: V, time: G.ZERO };
    }
    return _;
  })(u, l, f.nudgedEpochNs, n, r, o, i, nn(s, "day"))), l;
}
function as(t, e, n, r, o, i) {
  return $t(i) || r && i === "day" ? $c(_c(t) < 0 ? -1 : 1, t, e, n, r, o, 1, i, "trunc").total : zr(t.time.add24HourDays(t.date.days), i);
}
function Ic(t, e, n, r, o, i, a) {
  if (dr(t, e) == 0) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: G.ZERO };
  Yn(t), Yn(e);
  const s = Rc(t, e, n, r);
  return i === "nanosecond" && o === 1 ? s : ti(s, $e(e), t, null, n, r, o, i, a);
}
function Lc(t, e, n, r, o, i, a, s) {
  if (Jt(o) === "time") return oa(t, e, i, a, s);
  const c = Oc(t, e, n, r, o);
  return a === "nanosecond" && i === 1 ? c : ti(c, e, Tt(n, t), n, r, o, i, a, s);
}
function wr(t, e, n, r, o, i) {
  const a = sr.reduce(((g, y) => {
    const w = y[0], x = y[1], b = y[2];
    return n !== "datetime" && b !== n || r.includes(x) || g.push(x, w), g;
  }), []);
  let s = ct(e, "largestUnit", n, "auto");
  if (r.includes(s)) throw new RangeError(`largestUnit must be one of ${a.join(", ")}, not ${s}`);
  const c = pr(e);
  let l = Rt(e, "trunc");
  t === "since" && (l = (function(g) {
    switch (g) {
      case "ceil":
        return "floor";
      case "floor":
        return "ceil";
      case "halfCeil":
        return "halfFloor";
      case "halfFloor":
        return "halfCeil";
      default:
        return g;
    }
  })(l));
  const d = ct(e, "smallestUnit", n, o);
  if (r.includes(d)) throw new RangeError(`smallestUnit must be one of ${a.join(", ")}, not ${d}`);
  const u = nn(i, d);
  if (s === "auto" && (s = u), nn(s, d) !== s) throw new RangeError(`largestUnit ${s} cannot be smaller than smallestUnit ${d}`);
  const f = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[d];
  return f !== void 0 && yr(c, f, !1), { largestUnit: s, roundingIncrement: c, roundingMode: l, smallestUnit: d };
}
function ss(t, e, n, r) {
  const o = Nr(n), i = wr(t, $(r), "time", [], "nanosecond", "second");
  let a = xt(oa(m(e, Y), m(o, Y), i.roundingIncrement, i.smallestUnit, i.roundingMode), i.largestUnit);
  return t === "since" && (a = dt(a)), a;
}
function cs(t, e, n, r) {
  const o = _r(n), i = m(e, T), a = m(o, T);
  if (!At(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = wr(t, $(r), "date", [], "day", "day"), c = Ie("%Temporal.Duration%"), l = m(e, z), d = m(o, z);
  if (Ft(l, d) === 0) return new c();
  let u = { date: lo(i, l, d, s.largestUnit), time: G.ZERO };
  if (s.smallestUnit !== "day" || s.roundingIncrement !== 1) {
    const g = te(l, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    u = ti(u, $e(te(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), g, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let f = xt(u, "day");
  return t === "since" && (f = dt(f)), f;
}
function ls(t, e, n, r) {
  const o = Mr(n), i = m(e, T), a = m(o, T);
  if (!At(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = wr(t, $(r), "datetime", [], "nanosecond", "day"), c = Ie("%Temporal.Duration%"), l = m(e, de), d = m(o, de);
  if (dr(l, d) === 0) return new c();
  let u = xt(Ic(l, d, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  return t === "since" && (u = dt(u)), u;
}
function ds(t, e, n, r) {
  const o = yn(n), i = wr(t, $(r), "time", [], "nanosecond", "hour");
  let a = ra(m(e, me), m(o, me));
  a = Po(a, i.roundingIncrement, i.smallestUnit, i.roundingMode);
  let s = xt(rn({ years: 0, months: 0, weeks: 0, days: 0 }, a), i.largestUnit);
  return t === "since" && (s = dt(s)), s;
}
function us(t, e, n, r) {
  const o = Rr(n), i = m(e, T), a = m(o, T);
  if (!At(i, a)) throw new RangeError(`cannot compute difference between months of ${i} and ${a} calendars`);
  const s = wr(t, $(r), "date", ["week", "day"], "month", "year"), c = Ie("%Temporal.Duration%");
  if (Ft(m(e, z), m(o, z)) == 0) return new c();
  const l = tt(i, m(e, z), "year-month");
  l.day = 1;
  const d = Dn(i, l, "constrain"), u = tt(i, m(o, z), "year-month");
  u.day = 1;
  const f = Dn(i, u, "constrain");
  let g = { date: Se(lo(i, d, f, s.largestUnit), 0, 0), time: G.ZERO };
  if (s.smallestUnit !== "month" || s.roundingIncrement !== 1) {
    const w = te(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    g = ti(g, $e(te(f, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), w, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let y = xt(g, "day");
  return t === "since" && (y = dt(y)), y;
}
function hs(t, e, n, r) {
  const o = Or(n), i = m(e, T), a = m(o, T);
  if (!At(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = wr(t, $(r), "datetime", [], "nanosecond", "hour"), c = m(e, Y), l = m(o, Y), d = Ie("%Temporal.Duration%");
  let u;
  if (Jt(s.largestUnit) !== "date") u = xt(oa(c, l, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  else {
    const f = m(e, re);
    if (!xc(f, m(o, re))) throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");
    if (h.equal(c, l)) return new d();
    u = xt(Lc(c, l, f, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), "hour");
  }
  return t === "since" && (u = dt(u)), u;
}
function lr({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a) {
  let s = n, c = i;
  return s += a.sec, c += a.subsec, gn(t, e, s, r, o, c);
}
function Yi(t, e) {
  const n = e.addToEpochNs(t);
  return jt(n), n;
}
function $r(t, e, n, r, o = "constrain") {
  if (Bo(r.date) === 0) return Yi(t, r.time);
  const i = Tt(e, t);
  return Yi(Pe(e, te(mt(n, i.isoDate, r.date, o), i.time), "compatible"), r.time);
}
function ms(t, e, n) {
  let r = kt(n);
  t === "subtract" && (r = dt(r));
  const o = nn(Bt(e), Bt(r));
  if ($t(o)) throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");
  const i = Pt(e), a = Pt(r);
  return xt(rn({ years: 0, months: 0, weeks: 0, days: 0 }, i.time.add(a.time)), o);
}
function fs(t, e, n) {
  let r = kt(n);
  t === "subtract" && (r = dt(r));
  const o = Bt(r);
  if (Jt(o) === "date") throw new RangeError(`Duration field ${o} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);
  const i = Pt(r);
  return St(Yi(m(e, Y), i.time));
}
function gs(t, e, n, r) {
  const o = m(e, T);
  let i = kt(n);
  t === "subtract" && (i = dt(i));
  const a = Nc(i), s = J($(r));
  return Je(mt(o, m(e, z), a, s), o);
}
function ps(t, e, n, r) {
  let o = kt(n);
  t === "subtract" && (o = dt(o));
  const i = J($(r)), a = m(e, T), s = Pt(o), c = m(e, de), l = lr(c.time, s.time), d = Se(s.date, l.deltaDays);
  return ei(d.years, d.months, d.weeks, d.days, 0, 0, 0, 0, 0, 0), bt(te(mt(a, c.isoDate, d, i), l), a);
}
function ys(t, e, n) {
  let r = kt(n);
  t === "subtract" && (r = dt(r));
  const o = Pt(r), { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = lr(m(e, me), o.time);
  return en(Xo(i, a, s, c, l, d, "reject"));
}
function vs(t, e, n, r) {
  let o = kt(n);
  t === "subtract" && (o = dt(o));
  const i = J($(r)), a = So(o), s = m(e, T), c = tt(s, m(e, z), "year-month");
  c.day = 1;
  let l = Dn(s, c, "constrain");
  if (a < 0) {
    const u = mt(s, l, { months: 1 }, "constrain");
    l = lt(u.year, u.month, u.day - 1);
  }
  const d = Nc(o);
  return Wn(l), rr(Wr(s, tt(s, mt(s, l, d, i), "year-month"), i), s);
}
function ws(t, e, n, r) {
  let o = kt(n);
  t === "subtract" && (o = dt(o));
  const i = J($(r)), a = m(e, re), s = m(e, T), c = er(o);
  return Le($r(m(e, Y), a, s, c, i), a, s);
}
function vn(t, e, n) {
  const r = Math.trunc(t / e), o = t % e, i = t < 0 ? "negative" : "positive", a = Math.abs(r), s = a + 1, c = at(Math.abs(2 * o) - e), l = a % 2 == 0, d = Ho(n, i), u = o === 0 ? a : Wo(a, s, c, l, d);
  return e * (i === "positive" ? u : -u);
}
function zi(t, e, n, r) {
  const o = cr[n] * e;
  return (function(i, a, s) {
    const c = Qt(i), l = Qt(a), d = h.divide(c, l), u = h.remainder(c, l), f = Ho(s, "positive");
    let g, y;
    h.lessThan(c, ht) ? (g = h.subtract(d, qr), y = d) : (g = d, y = h.add(d, qr));
    const w = _o(Rn(h.multiply(u, Vi)), l) * (h.lessThan(c, ht) ? -1 : 1) + 0, x = h.equal(u, ht) ? d : Wo(g, y, w, Zs(g), f);
    return h.multiply(x, l);
  })(t, h.BigInt(o), r);
}
function Ui(t, e, n, r) {
  Pi(t);
  const { year: o, month: i, day: a } = t.isoDate, s = Ai(t.time, e, n, r);
  return te(lt(o, i, a + s.deltaDays), s);
}
function Ai({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a, s, c) {
  let l;
  switch (s) {
    case "day":
    case "hour":
      l = 1e3 * (1e3 * (1e3 * (60 * (60 * t + e) + n) + r) + o) + i;
      break;
    case "minute":
      l = 1e3 * (1e3 * (1e3 * (60 * e + n) + r) + o) + i;
      break;
    case "second":
      l = 1e3 * (1e3 * (1e3 * n + r) + o) + i;
      break;
    case "millisecond":
      l = 1e3 * (1e3 * r + o) + i;
      break;
    case "microsecond":
      l = 1e3 * o + i;
      break;
    case "nanosecond":
      l = i;
  }
  const d = cr[s], u = vn(l, d * a, c) / d;
  switch (s) {
    case "day":
      return { deltaDays: u, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
    case "hour":
      return gn(u, 0, 0, 0, 0, 0);
    case "minute":
      return gn(t, u, 0, 0, 0, 0);
    case "second":
      return gn(t, e, u, 0, 0, 0);
    case "millisecond":
      return gn(t, e, n, u, 0, 0);
    case "microsecond":
      return gn(t, e, n, r, u, 0);
    case "nanosecond":
      return gn(t, e, n, r, o, u);
    default:
      throw new Error(`Invalid unit ${s}`);
  }
}
function Po(t, e, n, r) {
  const o = cr[n];
  return t.round(h.BigInt(o * e), r);
}
function zr(t, e) {
  const n = cr[e];
  return t.fdiv(h.BigInt(n));
}
function Ft(t, e) {
  return t.year !== e.year ? at(t.year - e.year) : t.month !== e.month ? at(t.month - e.month) : t.day !== e.day ? at(t.day - e.day) : 0;
}
function ji(t, e) {
  return t.hour !== e.hour ? at(t.hour - e.hour) : t.minute !== e.minute ? at(t.minute - e.minute) : t.second !== e.second ? at(t.second - e.second) : t.millisecond !== e.millisecond ? at(t.millisecond - e.millisecond) : t.microsecond !== e.microsecond ? at(t.microsecond - e.microsecond) : t.nanosecond !== e.nanosecond ? at(t.nanosecond - e.nanosecond) : 0;
}
function dr(t, e) {
  const n = Ft(t.isoDate, e.isoDate);
  return n !== 0 ? n : ji(t.time, e.time);
}
function Sc(t) {
  const e = Yo(t);
  return globalThis.BigInt !== void 0 ? globalThis.BigInt(e.toString(10)) : e;
}
function _t(t, e) {
  const n = Qt(t), { quotient: r, remainder: o } = kr(n, to);
  let i = h.toNumber(r);
  return e === "floor" && h.toNumber(o) < 0 && (i -= 1), e === "ceil" && h.toNumber(o) > 0 && (i += 1), i;
}
function Yt(t) {
  if (!Number.isInteger(t)) throw new RangeError("epoch milliseconds must be an integer");
  return h.multiply(h.BigInt(t), to);
}
function Yo(t) {
  let e = t;
  if (typeof t == "object") {
    const n = t[Symbol.toPrimitive];
    n && typeof n == "function" && (e = n.call(t, "number"));
  }
  if (typeof e == "number") throw new TypeError("cannot convert number to bigint");
  return typeof e == "bigint" ? h.BigInt(e.toString(10)) : h.BigInt(e);
}
const Fi = (() => {
  let t = h.BigInt(Date.now() % 1e6);
  return () => {
    const e = Date.now(), n = h.BigInt(e), r = h.add(Yt(e), t);
    return t = h.remainder(n, to), h.greaterThan(r, ar) ? ar : h.lessThan(r, Zr) ? Zr : r;
  };
})();
function Dr() {
  return new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function at(t) {
  return t < 0 ? -1 : t > 0 ? 1 : t;
}
function $(t) {
  if (t === void 0) return /* @__PURE__ */ Object.create(null);
  if (fe(t) && t !== null) return t;
  throw new TypeError("Options parameter must be an object, not " + (t === null ? "null" : typeof t));
}
function Un(t, e) {
  const n = /* @__PURE__ */ Object.create(null);
  return n[t] = e, n;
}
function on(t, e, n, r) {
  let o = t[e];
  if (o !== void 0) {
    if (o = Go(o), !n.includes(o)) throw new RangeError(`${e} must be one of ${n.join(", ")}, not ${o}`);
    return o;
  }
  if (r === dn) throw new RangeError(`${e} option is required`);
  return r;
}
function rt(t) {
  const e = Xr(t);
  if (!md.includes(Xr(e))) throw new RangeError(`invalid calendar identifier ${e}`);
  switch (e) {
    case "ethiopic-amete-alem":
      return "ethioaa";
    case "islamicc":
      return "islamic-civil";
  }
  return e;
}
function Xr(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) {
    const r = t.charCodeAt(n);
    e += r >= 65 && r <= 90 ? String.fromCharCode(r + 32) : String.fromCharCode(r);
  }
  return e;
}
function kn(t) {
  throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${t === "PlainMonthDay" ? "Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))" : `Temporal.${t}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`);
}
const bd = new RegExp(`^${oc.source}$`), xd = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);
function Pc(t, e, n, r = t(e), o = t(n)) {
  let i = e, a = n, s = r, c = o;
  for (; a - i > 1; ) {
    let l = Math.trunc((i + a) / 2);
    const d = t(l);
    d === s ? (i = l, s = d) : d === c && (a = l, c = d);
  }
  return a;
}
function Yc(t) {
  return [...t];
}
function zc(t, e) {
  if (t !== "gregory" && t !== "iso8601") return;
  const n = fo[t];
  let r = e.year;
  const { dayOfWeek: o, dayOfYear: i, daysInYear: a } = n.isoToDate(e, { dayOfWeek: !0, dayOfYear: !0, daysInYear: !0 }), s = n.getFirstDayOfWeek(), c = n.getMinimalDaysInFirstWeek();
  let l = (o + 7 - s) % 7, d = (o - i + 7001 - s) % 7, u = Math.floor((i - 1 + d) / 7);
  if (7 - d >= c && ++u, u == 0) u = (function(f, g, y, w) {
    let x = (w - f - y + 1) % 7;
    x < 0 && (x += 7);
    let b = Math.floor((y + x - 1) / 7);
    return 7 - x >= g && ++b, b;
  })(s, c, i + n.isoToDate(n.dateAdd(e, { years: -1 }, "constrain"), { daysInYear: !0 }).daysInYear, o), r--;
  else if (i >= a - 5) {
    let f = (l + a - i) % 7;
    f < 0 && (f += 7), 6 - f >= c && i + 7 - l > a && (u = 1, r++);
  }
  return { week: u, year: r };
}
function bs(t, e, n, r, o) {
  if (e !== o.year) {
    if (t * (e - o.year) > 0) return !0;
  } else if (n !== o.month) {
    if (t * (n - o.month) > 0) return !0;
  } else if (r !== o.day && t * (r - o.day) > 0) return !0;
  return !1;
}
const fo = {};
function An(t) {
  if (!t.startsWith("M")) throw new RangeError(`Invalid month code: ${t}.  Month codes must start with M.`);
  const e = +t.slice(1);
  if (Number.isNaN(e)) throw new RangeError(`Invalid month code: ${t}`);
  return e;
}
function Ut(t, e = !1) {
  return `M${`${t}`.padStart(2, "0")}${e ? "L" : ""}`;
}
function ia(t, e = void 0, n = 12) {
  let { month: r, monthCode: o } = t;
  if (o === void 0) {
    if (r === void 0) throw new TypeError("Either month or monthCode are required");
    e === "reject" && Te(r, 1, n), e === "constrain" && (r = Be(r, 1, n)), o = Ut(r);
  } else {
    const i = An(o);
    if (o !== Ut(i)) throw new RangeError(`Invalid month code: ${o}`);
    if (r !== void 0 && r !== i) throw new RangeError(`monthCode ${o} and month ${r} must match if both are present`);
    if (r = i, r < 1 || r > n) throw new RangeError(`Invalid monthCode: ${o}`);
  }
  return { ...t, month: r, monthCode: o };
}
fo.iso8601 = { resolveFields(t, e) {
  if ((e === "date" || e === "year-month") && t.year === void 0) throw new TypeError("year is required");
  if ((e === "date" || e === "month-day") && t.day === void 0) throw new TypeError("day is required");
  Object.assign(t, ia(t));
}, dateToISO: (t, e) => Pr(t.year, t.month, t.day, e), monthDayToISOReferenceDate(t, e) {
  const { month: n, day: r } = Pr(t.year ?? 1972, t.month, t.day, e);
  return { month: n, day: r, year: 1972 };
}, extraFields: () => [], fieldKeysToIgnore(t) {
  const e = /* @__PURE__ */ new Set();
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    e.add(r), r === "month" ? e.add("monthCode") : r === "monthCode" && e.add("month");
  }
  return Yc(e);
}, dateAdd(t, { years: e = 0, months: n = 0, weeks: r = 0, days: o = 0 }, i) {
  let { year: a, month: s, day: c } = t;
  return a += e, s += n, { year: a, month: s } = $n(a, s), { year: a, month: s, day: c } = Pr(a, s, c, i), c += o + 7 * r, lt(a, s, c);
}, dateUntil(t, e, n) {
  const r = -Ft(t, e);
  if (r === 0) return { years: 0, months: 0, weeks: 0, days: 0 };
  let o, i = 0, a = 0;
  if (n === "year" || n === "month") {
    let d = e.year - t.year;
    for (d !== 0 && (d -= r); !bs(r, t.year + d, t.month, t.day, e); ) i = d, d += r;
    let u = r;
    for (o = $n(t.year + i, t.month + u); !bs(r, o.year, o.month, t.day, e); ) a = u, u += r, o = $n(o.year, o.month + r);
    n === "month" && (a += 12 * i, i = 0);
  }
  o = $n(t.year + i, t.month + a);
  const s = Mc(o.year, o.month, t.day);
  let c = 0, l = zn(e.year, e.month - 1, e.day) - zn(s.year, s.month - 1, s.day);
  return n === "week" && (c = Math.trunc(l / 7), l %= 7), { years: i, months: a, weeks: c, days: l };
}, isoToDate({ year: t, month: e, day: n }, r) {
  const o = { era: void 0, eraYear: void 0, year: t, month: e, day: n, daysInWeek: 7, monthsInYear: 12 };
  if (r.monthCode && (o.monthCode = Ut(e)), r.dayOfWeek) {
    const i = e + (e < 3 ? 10 : -2), a = t - (e < 3 ? 1 : 0), s = Math.floor(a / 100), c = a - 100 * s, l = (n + Math.floor(2.6 * i - 0.2) + (c + Math.floor(c / 4)) + (Math.floor(s / 4) - 2 * s)) % 7;
    o.dayOfWeek = l + (l <= 0 ? 7 : 0);
  }
  if (r.dayOfYear) {
    let i = n;
    for (let a = e - 1; a > 0; a--) i += Ln(t, a);
    o.dayOfYear = i;
  }
  return r.weekOfYear && (o.weekOfYear = zc("iso8601", { year: t, month: e, day: n })), r.daysInMonth && (o.daysInMonth = Ln(t, e)), (r.daysInYear || r.inLeapYear) && (o.inLeapYear = Lo(t), o.daysInYear = o.inLeapYear ? 366 : 365), o;
}, getFirstDayOfWeek: () => 1, getMinimalDaysInFirstWeek: () => 4 };
class ke {
  constructor(e) {
    if (this.map = /* @__PURE__ */ new Map(), this.calls = 0, this.hits = 0, this.misses = 0, e !== void 0) {
      let n = 0;
      for (const r of e.map.entries()) {
        if (++n > ke.MAX_CACHE_ENTRIES) break;
        this.map.set(...r);
      }
    }
  }
  get(e) {
    const n = this.map.get(e);
    return n && (this.hits++, this.report()), this.calls++, n;
  }
  set(e, n) {
    this.map.set(e, n), this.misses++, this.report();
  }
  report() {
  }
  setObject(e) {
    if (ke.objectMap.get(e)) throw new RangeError("object already cached");
    ke.objectMap.set(e, this), this.report();
  }
  static getCacheForObject(e) {
    let n = ke.objectMap.get(e);
    return n || (n = new ke(), ke.objectMap.set(e, n)), n;
  }
}
function Uc({ isoYear: t, isoMonth: e, isoDay: n }) {
  return `${mo(t)}-${ft(e)}-${ft(n)}T00:00Z`;
}
function gi(t, e) {
  return { years: t.year - e.year, months: t.month - e.month, days: t.day - e.day };
}
ke.objectMap = /* @__PURE__ */ new WeakMap(), ke.MAX_CACHE_ENTRIES = 1e3;
class Kn {
  constructor() {
    this.eras = [], this.hasEra = !1, this.erasBeginMidYear = !1;
  }
  getFormatter() {
    return this.formatter === void 0 && (this.formatter = new Intl.DateTimeFormat(`en-US-u-ca-${this.id}`, { day: "numeric", month: "numeric", year: "numeric", era: "short", timeZone: "UTC" })), this.formatter;
  }
  getCalendarParts(e) {
    let n = this.getFormatter(), r = new Date(e);
    if (e === "-271821-04-19T00:00Z") {
      const o = n.resolvedOptions();
      n = new Intl.DateTimeFormat(o.locale, { ...o, timeZone: "Etc/GMT+1" }), r = /* @__PURE__ */ new Date("-271821-04-20T00:00Z");
    }
    try {
      return n.formatToParts(r);
    } catch {
      throw new RangeError(`Invalid ISO date: ${e}`);
    }
  }
  isoToCalendarDate(e, n) {
    const { year: r, month: o, day: i } = e, a = JSON.stringify({ func: "isoToCalendarDate", isoYear: r, isoMonth: o, isoDay: i, id: this.id }), s = n.get(a);
    if (s) return s;
    const c = Uc({ isoYear: r, isoMonth: o, isoDay: i }), l = this.getCalendarParts(c), d = {};
    for (let f = 0; f < l.length; f++) {
      const { type: g, value: y } = l[f];
      if (g !== "year" && g !== "relatedYear" || (this.hasEra ? d.eraYear = +y : d.year = +y), g === "month") {
        const w = /^([0-9]*)(.*?)$/.exec(y);
        if (!w || w.length != 3 || !w[1] && !w[2]) throw new RangeError(`Unexpected month: ${y}`);
        if (d.month = w[1] ? +w[1] : 1, d.month < 1) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);
        if (d.month > 13) throw new RangeError(`Invalid month ${y} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
        w[2] && (d.monthExtra = w[2]);
      }
      g === "day" && (d.day = +y), this.hasEra && g === "era" && y != null && y !== "" && (d.era = y.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu, "").replace(/ /g, "-").toLowerCase());
    }
    if (this.hasEra && d.eraYear === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
    if (this.hasEra) {
      const f = this.eras.find(((g) => d.era === g.genericName));
      f && (d.era = f.code);
    }
    if (this.reviseIntlEra) {
      const { era: f, eraYear: g } = this.reviseIntlEra(d, e);
      d.era = f, d.eraYear = g;
    }
    this.checkIcuBugs && this.checkIcuBugs(e);
    const u = this.adjustCalendarDate(d, n, "constrain", !0);
    if (u.year === void 0) throw new RangeError(`Missing year converting ${JSON.stringify(e)}`);
    if (u.month === void 0) throw new RangeError(`Missing month converting ${JSON.stringify(e)}`);
    if (u.day === void 0) throw new RangeError(`Missing day converting ${JSON.stringify(e)}`);
    return n.set(a, u), ["constrain", "reject"].forEach(((f) => {
      const g = JSON.stringify({ func: "calendarToIsoDate", year: u.year, month: u.month, day: u.day, overflow: f, id: this.id });
      n.set(g, e);
    })), u;
  }
  validateCalendarDate(e) {
    const { month: n, year: r, day: o, eraYear: i, monthCode: a, monthExtra: s } = e;
    if (s !== void 0) throw new RangeError("Unexpected `monthExtra` value");
    if (r === void 0 && i === void 0) throw new TypeError("year or eraYear is required");
    if (n === void 0 && a === void 0) throw new TypeError("month or monthCode is required");
    if (o === void 0) throw new RangeError("Missing day");
    if (a !== void 0) {
      if (typeof a != "string") throw new RangeError("monthCode must be a string, not " + typeof a);
      if (!/^M([01]?\d)(L?)$/.test(a)) throw new RangeError(`Invalid monthCode: ${a}`);
    }
    if (this.hasEra && e.era === void 0 != (e.eraYear === void 0)) throw new TypeError("properties era and eraYear must be provided together");
  }
  adjustCalendarDate(e, n = void 0, r = "constrain", o = !1) {
    if (this.calendarType === "lunisolar") throw new RangeError("Override required for lunisolar calendars");
    let i = e;
    this.validateCalendarDate(i);
    const a = this.monthsInYear(i, n);
    let { month: s, monthCode: c } = i;
    return { month: s, monthCode: c } = ia(i, r, a), { ...i, month: s, monthCode: c };
  }
  regulateMonthDayNaive(e, n, r) {
    const o = this.monthsInYear(e, r);
    let { month: i, day: a } = e;
    return n === "reject" ? (Te(i, 1, o), Te(a, 1, this.maximumMonthLength(e))) : (i = Be(i, 1, o), a = Be(a, 1, this.maximumMonthLength({ ...e, month: i }))), { ...e, month: i, day: a };
  }
  calendarToIsoDate(e, n = "constrain", r) {
    const o = e;
    let i = this.adjustCalendarDate(e, r, n, !1);
    i = this.regulateMonthDayNaive(i, n, r);
    const { year: a, month: s, day: c } = i, l = JSON.stringify({ func: "calendarToIsoDate", year: a, month: s, day: c, overflow: n, id: this.id });
    let d, u = r.get(l);
    if (u || o.year !== void 0 && o.month !== void 0 && o.day !== void 0 && (o.year !== i.year || o.month !== i.month || o.day !== i.day) && (d = JSON.stringify({ func: "calendarToIsoDate", year: o.year, month: o.month, day: o.day, overflow: n, id: this.id }), u = r.get(d), u)) return u;
    let f = this.estimateIsoDate({ year: a, month: s, day: c });
    const g = (k) => {
      let C = this.addDaysIso(f, k);
      if (i.day > this.minimumMonthLength(i)) {
        let M = this.isoToCalendarDate(C, r);
        for (; M.month !== s || M.year !== a; ) {
          if (n === "reject") throw new RangeError(`day ${c} does not exist in month ${s} of year ${a}`);
          C = this.addDaysIso(C, -1), M = this.isoToCalendarDate(C, r);
        }
      }
      return C;
    };
    let y = 0, w = this.isoToCalendarDate(f, r), x = gi(i, w);
    if (x.years !== 0 || x.months !== 0 || x.days !== 0) {
      const k = 365 * x.years + 30 * x.months + x.days;
      f = this.addDaysIso(f, k), w = this.isoToCalendarDate(f, r), x = gi(i, w), x.years === 0 && x.months === 0 ? f = g(x.days) : y = this.compareCalendarDates(i, w);
    }
    let b = 8;
    for (; y; ) {
      f = this.addDaysIso(f, y * b);
      const k = w;
      w = this.isoToCalendarDate(f, r);
      const C = y;
      if (y = this.compareCalendarDates(i, w), y) {
        if (x = gi(i, w), x.years === 0 && x.months === 0) f = g(x.days), y = 0;
        else if (C && y !== C) if (b > 1) b /= 2;
        else {
          if (n === "reject") throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({ ...o })}`);
          this.compareCalendarDates(w, k) > 0 && (f = this.addDaysIso(f, -1)), y = 0;
        }
      }
    }
    if (r.set(l, f), d && r.set(d, f), i.year === void 0 || i.month === void 0 || i.day === void 0 || i.monthCode === void 0 || this.hasEra && (i.era === void 0 || i.eraYear === void 0)) throw new RangeError("Unexpected missing property");
    return f;
  }
  compareCalendarDates(e, n) {
    return e.year !== n.year ? at(e.year - n.year) : e.month !== n.month ? at(e.month - n.month) : e.day !== n.day ? at(e.day - n.day) : 0;
  }
  regulateDate(e, n = "constrain", r) {
    const o = this.calendarToIsoDate(e, n, r);
    return this.isoToCalendarDate(o, r);
  }
  addDaysIso(e, n) {
    return lt(e.year, e.month, e.day + n);
  }
  addDaysCalendar(e, n, r) {
    const o = this.calendarToIsoDate(e, "constrain", r), i = this.addDaysIso(o, n);
    return this.isoToCalendarDate(i, r);
  }
  addMonthsCalendar(e, n, r, o) {
    let i = e;
    const { day: a } = i;
    for (let s = 0, c = Math.abs(n); s < c; s++) {
      const { month: l } = i, d = i, u = n < 0 ? -Math.max(a, this.daysInPreviousMonth(i, o)) : this.daysInMonth(i, o), f = this.calendarToIsoDate(i, "constrain", o);
      let g = this.addDaysIso(f, u);
      if (i = this.isoToCalendarDate(g, o), n > 0) {
        const y = this.monthsInYear(d, o);
        for (; i.month - 1 != l % y; ) g = this.addDaysIso(g, -1), i = this.isoToCalendarDate(g, o);
      }
      i.day !== a && (i = this.regulateDate({ ...i, day: a }, "constrain", o));
    }
    if (r === "reject" && i.day !== a) throw new RangeError(`Day ${a} does not exist in resulting calendar month`);
    return i;
  }
  addCalendar(e, { years: n = 0, months: r = 0, weeks: o = 0, days: i = 0 }, a, s) {
    const { year: c, day: l, monthCode: d } = e, u = this.adjustCalendarDate({ year: c + n, monthCode: d, day: l }, s), f = this.addMonthsCalendar(u, r, a, s), g = i + 7 * o;
    return this.addDaysCalendar(f, g, s);
  }
  untilCalendar(e, n, r, o) {
    let i = 0, a = 0, s = 0, c = 0;
    switch (r) {
      case "day":
        i = this.calendarDaysUntil(e, n, o);
        break;
      case "week": {
        const l = this.calendarDaysUntil(e, n, o);
        i = l % 7, a = (l - i) / 7;
        break;
      }
      case "month":
      case "year": {
        const l = this.compareCalendarDates(n, e);
        if (!l) return { years: 0, months: 0, weeks: 0, days: 0 };
        const d = n.year - e.year, u = n.day - e.day;
        if (r === "year" && d) {
          let y = 0;
          n.monthCode > e.monthCode && (y = 1), n.monthCode < e.monthCode && (y = -1), y || (y = Math.sign(u)), c = y * l < 0 ? d - l : d;
        }
        let f, g = c ? this.addCalendar(e, { years: c }, "constrain", o) : e;
        do
          s += l, f = g, g = this.addMonthsCalendar(f, l, "constrain", o), g.day !== e.day && (g = this.regulateDate({ ...g, day: e.day }, "constrain", o));
        while (this.compareCalendarDates(n, g) * l >= 0);
        s -= l, i = this.calendarDaysUntil(f, n, o);
        break;
      }
    }
    return { years: c, months: s, weeks: a, days: i };
  }
  daysInMonth(e, n) {
    const { day: r } = e, o = this.maximumMonthLength(e), i = this.minimumMonthLength(e);
    if (i === o) return i;
    const a = r <= o - i ? o : i, s = this.calendarToIsoDate(e, "constrain", n), c = this.addDaysIso(s, a), l = this.isoToCalendarDate(c, n), d = this.addDaysIso(c, -l.day);
    return this.isoToCalendarDate(d, n).day;
  }
  daysInPreviousMonth(e, n) {
    const { day: r, month: o, year: i } = e;
    let a = { year: o > 1 ? i : i - 1, month: o, day: 1 };
    const s = o > 1 ? o - 1 : this.monthsInYear(a, n);
    a = { ...a, month: s };
    const c = this.minimumMonthLength(a), l = this.maximumMonthLength(a);
    if (c === l) return l;
    const d = this.calendarToIsoDate(e, "constrain", n), u = this.addDaysIso(d, -r);
    return this.isoToCalendarDate(u, n).day;
  }
  startOfCalendarYear(e) {
    return { year: e.year, month: 1, monthCode: "M01", day: 1 };
  }
  startOfCalendarMonth(e) {
    return { year: e.year, month: e.month, day: 1 };
  }
  calendarDaysUntil(e, n, r) {
    const o = this.calendarToIsoDate(e, "constrain", r), i = this.calendarToIsoDate(n, "constrain", r);
    return zn(i.year, i.month - 1, i.day) - zn(o.year, o.month - 1, o.day);
  }
  monthDaySearchStartYear(e, n) {
    return 1972;
  }
  monthDayFromFields(e, n, r) {
    let o, i, a, s, c, { era: l, eraYear: d, year: u, month: f, monthCode: g, day: y } = e;
    if (f !== void 0 && u === void 0 && (!this.hasEra || l === void 0 || d === void 0)) throw new TypeError("when month is present, year (or era and eraYear) are required");
    (g === void 0 || u !== void 0 || this.hasEra && d !== void 0) && ({ monthCode: g, day: y } = this.isoToCalendarDate(this.calendarToIsoDate(e, n, r), r));
    const w = { year: this.monthDaySearchStartYear(g, y), month: 12, day: 31 }, x = this.isoToCalendarDate(w, r), b = x.monthCode > g || x.monthCode === g && x.day >= y ? x.year : x.year - 1;
    for (let k = 0; k < 20; k++) {
      const C = this.adjustCalendarDate({ day: y, monthCode: g, year: b - k }, r), M = this.calendarToIsoDate(C, "constrain", r), _ = this.isoToCalendarDate(M, r);
      if ({ year: o, month: i, day: a } = M, _.monthCode === g && _.day === y) return { month: i, day: a, year: o };
      if (n === "constrain") {
        const N = this.maxLengthOfMonthCodeInAnyYear(_.monthCode);
        if (_.monthCode === g && _.day === N && y > N) return { month: i, day: a, year: o };
        (s === void 0 || _.monthCode === s.monthCode && _.day > s.day) && (s = _, c = M);
      }
    }
    if (n === "constrain" && c !== void 0) return c;
    throw new RangeError(`No recent ${this.id} year with monthCode ${g} and day ${y}`);
  }
  getFirstDayOfWeek() {
  }
  getMinimalDaysInFirstWeek() {
  }
}
class Cd extends Kn {
  constructor() {
    super(...arguments), this.id = "hebrew", this.calendarType = "lunisolar", this.months = { Tishri: { leap: 1, regular: 1, monthCode: "M01", days: 30 }, Heshvan: { leap: 2, regular: 2, monthCode: "M02", days: { min: 29, max: 30 } }, Kislev: { leap: 3, regular: 3, monthCode: "M03", days: { min: 29, max: 30 } }, Tevet: { leap: 4, regular: 4, monthCode: "M04", days: 29 }, Shevat: { leap: 5, regular: 5, monthCode: "M05", days: 30 }, Adar: { leap: void 0, regular: 6, monthCode: "M06", days: 29 }, "Adar I": { leap: 6, regular: void 0, monthCode: "M05L", days: 30 }, "Adar II": { leap: 7, regular: void 0, monthCode: "M06", days: 29 }, Nisan: { leap: 8, regular: 7, monthCode: "M07", days: 30 }, Iyar: { leap: 9, regular: 8, monthCode: "M08", days: 29 }, Sivan: { leap: 10, regular: 9, monthCode: "M09", days: 30 }, Tamuz: { leap: 11, regular: 10, monthCode: "M10", days: 29 }, Av: { leap: 12, regular: 11, monthCode: "M11", days: 30 }, Elul: { leap: 13, regular: 12, monthCode: "M12", days: 29 } };
  }
  inLeapYear(e) {
    const { year: n } = e;
    return (7 * n + 1) % 19 < 7;
  }
  monthsInYear(e) {
    return this.inLeapYear(e) ? 13 : 12;
  }
  minimumMonthLength(e) {
    return this.minMaxMonthLength(e, "min");
  }
  maximumMonthLength(e) {
    return this.minMaxMonthLength(e, "max");
  }
  minMaxMonthLength(e, n) {
    const { month: r, year: o } = e, i = this.getMonthCode(o, r), a = Object.entries(this.months).find(((c) => c[1].monthCode === i));
    if (a === void 0) throw new RangeError(`unmatched Hebrew month: ${r}`);
    const s = a[1].days;
    return typeof s == "number" ? s : s[n];
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    return ["M04", "M06", "M08", "M10", "M12"].includes(e) ? 29 : 30;
  }
  estimateIsoDate(e) {
    const { year: n } = e;
    return { year: n - 3760, month: 1, day: 1 };
  }
  getMonthCode(e, n) {
    return this.inLeapYear({ year: e }) ? n === 6 ? Ut(5, !0) : Ut(n < 6 ? n : n - 1) : Ut(n);
  }
  adjustCalendarDate(e, n, r = "constrain", o = !1) {
    let { year: i, month: a, monthCode: s, day: c, monthExtra: l } = e;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (l) {
        const d = this.months[l];
        if (!d) throw new RangeError(`Unrecognized month from formatToParts: ${l}`);
        a = this.inLeapYear({ year: i }) ? d.leap : d.regular;
      }
      return s = this.getMonthCode(i, a), { year: i, month: a, day: c, monthCode: s };
    }
    if (this.validateCalendarDate(e), a === void 0) if (s.endsWith("L")) {
      if (s !== "M05L") throw new RangeError(`Hebrew leap month must have monthCode M05L, not ${s}`);
      if (a = 6, !this.inLeapYear({ year: i })) {
        if (r === "reject") throw new RangeError(`Hebrew monthCode M05L is invalid in year ${i} which is not a leap year`);
        a = 6, s = "M06";
      }
    } else {
      a = An(s), this.inLeapYear({ year: i }) && a >= 6 && a++;
      const d = this.monthsInYear({ year: i });
      if (a < 1 || a > d) throw new RangeError(`Invalid monthCode: ${s}`);
    }
    else if (r === "reject" ? (Te(a, 1, this.monthsInYear({ year: i })), Te(c, 1, this.maximumMonthLength({ year: i, month: a }))) : (a = Be(a, 1, this.monthsInYear({ year: i })), c = Be(c, 1, this.maximumMonthLength({ year: i, month: a }))), s === void 0) s = this.getMonthCode(i, a);
    else if (this.getMonthCode(i, a) !== s) throw new RangeError(`monthCode ${s} doesn't correspond to month ${a} in Hebrew year ${i}`);
    return { ...e, day: c, month: a, monthCode: s, year: i };
  }
}
class br extends Kn {
  constructor() {
    super(...arguments), this.calendarType = "lunar", this.DAYS_PER_ISLAMIC_YEAR = 354 + 11 / 30, this.DAYS_PER_ISO_YEAR = 365.2425;
  }
  inLeapYear(e, n) {
    const r = { year: e.year, month: 1, monthCode: "M01", day: 1 }, o = { year: e.year + 1, month: 1, monthCode: "M01", day: 1 };
    return this.calendarDaysUntil(r, o, n) === 355;
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength() {
    return 29;
  }
  maximumMonthLength() {
    return 30;
  }
  maxLengthOfMonthCodeInAnyYear() {
    return 30;
  }
  estimateIsoDate(e) {
    const { year: n } = this.adjustCalendarDate(e);
    return { year: Math.floor(n * this.DAYS_PER_ISLAMIC_YEAR / this.DAYS_PER_ISO_YEAR) + 622, month: 1, day: 1 };
  }
}
class Dd extends br {
  constructor() {
    super(...arguments), this.id = "islamic";
  }
}
class Ed extends br {
  constructor() {
    super(...arguments), this.id = "islamic-umalqura";
  }
}
class kd extends br {
  constructor() {
    super(...arguments), this.id = "islamic-tbla";
  }
}
class Td extends br {
  constructor() {
    super(...arguments), this.id = "islamic-civil";
  }
}
class _d extends br {
  constructor() {
    super(...arguments), this.id = "islamic-rgsa";
  }
}
class Md extends br {
  constructor() {
    super(...arguments), this.id = "islamicc";
  }
}
class Nd extends Kn {
  constructor() {
    super(...arguments), this.id = "persian", this.calendarType = "solar";
  }
  inLeapYear(e, n) {
    return this.daysInMonth({ year: e.year, month: 12, day: 1 }, n) === 30;
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(e) {
    const { month: n } = e;
    return n === 12 ? 29 : n <= 6 ? 31 : 30;
  }
  maximumMonthLength(e) {
    const { month: n } = e;
    return n === 12 ? 30 : n <= 6 ? 31 : 30;
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    return An(e) <= 6 ? 31 : 30;
  }
  estimateIsoDate(e) {
    const { year: n } = this.adjustCalendarDate(e);
    return { year: n + 621, month: 1, day: 1 };
  }
}
class Rd extends Kn {
  constructor() {
    super(...arguments), this.id = "indian", this.calendarType = "solar", this.months = { 1: { length: 30, month: 3, day: 22, leap: { length: 31, month: 3, day: 21 } }, 2: { length: 31, month: 4, day: 21 }, 3: { length: 31, month: 5, day: 22 }, 4: { length: 31, month: 6, day: 22 }, 5: { length: 31, month: 7, day: 23 }, 6: { length: 31, month: 8, day: 23 }, 7: { length: 30, month: 9, day: 23 }, 8: { length: 30, month: 10, day: 23 }, 9: { length: 30, month: 11, day: 22 }, 10: { length: 30, month: 12, day: 22 }, 11: { length: 30, month: 1, nextYear: !0, day: 21 }, 12: { length: 30, month: 2, nextYear: !0, day: 20 } }, this.vulnerableToBceBug = (/* @__PURE__ */ new Date("0000-01-01T00:00Z")).toLocaleDateString("en-US-u-ca-indian", { timeZone: "UTC" }) !== "10/11/-79 Saka";
  }
  inLeapYear(e) {
    return aa(e.year + 78);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(e) {
    return this.getMonthInfo(e).length;
  }
  maximumMonthLength(e) {
    return this.getMonthInfo(e).length;
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    const n = An(e);
    let r = this.months[n];
    return r = r.leap ?? r, r.length;
  }
  getMonthInfo(e) {
    const { month: n } = e;
    let r = this.months[n];
    if (r === void 0) throw new RangeError(`Invalid month: ${n}`);
    return this.inLeapYear(e) && r.leap && (r = r.leap), r;
  }
  estimateIsoDate(e) {
    const n = this.adjustCalendarDate(e), r = this.getMonthInfo(n);
    return lt(n.year + 78 + (r.nextYear ? 1 : 0), r.month, r.day + n.day - 1);
  }
  checkIcuBugs(e) {
    if (this.vulnerableToBceBug && e.year < 1) throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
  }
}
function aa(t) {
  return t % 4 == 0 && (t % 100 != 0 || t % 400 == 0);
}
class Ac extends Kn {
  constructor(e, n) {
    super(), this.calendarType = "solar", this.id = e, this.isoEpoch = n;
  }
  inLeapYear(e) {
    const { year: n } = this.estimateIsoDate({ month: 1, day: 1, year: e.year });
    return aa(n);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(e) {
    const { month: n } = e;
    return n === 2 ? this.inLeapYear(e) ? 29 : 28 : [4, 6, 9, 11].indexOf(n) >= 0 ? 30 : 31;
  }
  maximumMonthLength(e) {
    return this.minimumMonthLength(e);
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][An(e) - 1];
  }
  estimateIsoDate(e) {
    const n = this.adjustCalendarDate(e);
    return Pr(n.year + this.isoEpoch.year, n.month + this.isoEpoch.month, n.day + this.isoEpoch.day, "constrain");
  }
}
class jc extends Kn {
  constructor(e, n) {
    super(), this.hasEra = !0, this.calendarType = "solar", this.id = e;
    const { eras: r, anchorEra: o } = (function(i) {
      let a, s = i;
      if (s.length === 0) throw new RangeError("Invalid era data: eras are required");
      if (s.length === 1 && s[0].reverseOf) throw new RangeError("Invalid era data: anchor era cannot count years backwards");
      if (s.length === 1 && !s[0].code) throw new RangeError("Invalid era data: at least one named era is required");
      if (s.filter(((l) => l.reverseOf != null)).length > 1) throw new RangeError("Invalid era data: only one era can count years backwards");
      s.forEach(((l) => {
        if (l.isAnchor || !l.anchorEpoch && !l.reverseOf) {
          if (a) throw new RangeError("Invalid era data: cannot have multiple anchor eras");
          a = l, l.anchorEpoch = { year: l.hasYearZero ? 0 : 1 };
        } else if (!l.code) throw new RangeError("If era name is blank, it must be the anchor era");
      })), s = s.filter(((l) => l.code)), s.forEach(((l) => {
        const { reverseOf: d } = l;
        if (d) {
          const u = s.find(((f) => f.code === d));
          if (u === void 0) throw new RangeError(`Invalid era data: unmatched reverseOf era: ${d}`);
          l.reverseOf = u, l.anchorEpoch = u.anchorEpoch, l.isoEpoch = u.isoEpoch;
        }
        l.anchorEpoch.month === void 0 && (l.anchorEpoch.month = 1), l.anchorEpoch.day === void 0 && (l.anchorEpoch.day = 1);
      })), s.sort(((l, d) => {
        if (l.reverseOf) return 1;
        if (d.reverseOf) return -1;
        if (!l.isoEpoch || !d.isoEpoch) throw new RangeError("Invalid era data: missing ISO epoch");
        return d.isoEpoch.year - l.isoEpoch.year;
      }));
      const c = s[s.length - 1].reverseOf;
      if (c && c !== s[s.length - 2]) throw new RangeError("Invalid era data: invalid reverse-sign era");
      return s.forEach(((l, d) => {
        l.genericName = "era" + (s.length - 1 - d);
      })), { eras: s, anchorEra: a || s[0] };
    })(n);
    this.anchorEra = o, this.eras = r;
  }
  inLeapYear(e) {
    const { year: n } = this.estimateIsoDate({ month: 1, day: 1, year: e.year });
    return aa(n);
  }
  monthsInYear() {
    return 12;
  }
  minimumMonthLength(e) {
    const { month: n } = e;
    return n === 2 ? this.inLeapYear(e) ? 29 : 28 : [4, 6, 9, 11].indexOf(n) >= 0 ? 30 : 31;
  }
  maximumMonthLength(e) {
    return this.minimumMonthLength(e);
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][An(e) - 1];
  }
  completeEraYear(e) {
    const n = (s, c, l) => {
      const d = e[s];
      if (d != null && d != c && !(l || []).includes(d)) {
        const u = l == null ? void 0 : l[0];
        throw new RangeError(`Input ${s} ${d} doesn't match calculated value ${u ? `${c} (also called ${u})` : c}`);
      }
    }, r = (s) => {
      let c;
      const l = { ...e, year: s }, d = this.eras.find(((u, f) => {
        if (f === this.eras.length - 1) {
          if (u.reverseOf) {
            if (s > 0) throw new RangeError(`Signed year ${s} is invalid for era ${u.code}`);
            return c = u.anchorEpoch.year - s, !0;
          }
          return c = s - u.anchorEpoch.year + (u.hasYearZero ? 0 : 1), !0;
        }
        return this.compareCalendarDates(l, u.anchorEpoch) >= 0 && (c = s - u.anchorEpoch.year + (u.hasYearZero ? 0 : 1), !0);
      }));
      if (!d) throw new RangeError(`Year ${s} was not matched by any era`);
      return { eraYear: c, era: d.code, eraNames: d.names };
    };
    let { year: o, eraYear: i, era: a } = e;
    if (o != null) {
      const s = r(o);
      ({ eraYear: i, era: a } = s), n("era", a, s == null ? void 0 : s.eraNames), n("eraYear", i);
    } else {
      if (i == null) throw new RangeError("Either year or eraYear and era are required");
      {
        if (a === void 0) throw new RangeError("era and eraYear must be provided together");
        const s = this.eras.find((({ code: c, names: l = [] }) => c === a || l.includes(a)));
        if (!s) throw new RangeError(`Era ${a} (ISO year ${i}) was not matched by any era`);
        o = s.reverseOf ? s.anchorEpoch.year - i : i + s.anchorEpoch.year - (s.hasYearZero ? 0 : 1), n("year", o), { eraYear: i, era: a } = r(o);
      }
    }
    return { ...e, year: o, eraYear: i, era: a };
  }
  adjustCalendarDate(e, n, r = "constrain") {
    let o = e;
    const { month: i, monthCode: a } = o;
    return i === void 0 && (o = { ...o, month: An(a) }), this.validateCalendarDate(o), o = this.completeEraYear(o), super.adjustCalendarDate(o, n, r);
  }
  estimateIsoDate(e) {
    const n = this.adjustCalendarDate(e), { year: r, month: o, day: i } = n, { anchorEra: a } = this;
    return Pr(r + a.isoEpoch.year - (a.hasYearZero ? 0 : 1), o, i, "constrain");
  }
}
class sa extends jc {
  constructor(e, n) {
    super(e, n);
  }
  isoToCalendarDate(e) {
    const { year: n, month: r, day: o } = e, i = Ut(r), a = n - this.anchorEra.isoEpoch.year + 1;
    return this.completeEraYear({ year: a, month: r, monthCode: i, day: o });
  }
}
const Lt = { inLeapYear(t) {
  const { year: e } = t;
  return (e + 1) % 4 == 0;
}, monthsInYear: () => 13, minimumMonthLength(t) {
  const { month: e } = t;
  return e === 13 ? this.inLeapYear(t) ? 6 : 5 : 30;
}, maximumMonthLength(t) {
  return this.minimumMonthLength(t);
}, maxLengthOfMonthCodeInAnyYear: (t) => t === "M13" ? 6 : 30 };
class Od extends Ac {
  constructor(e, n) {
    super(e, n), this.inLeapYear = Lt.inLeapYear, this.monthsInYear = Lt.monthsInYear, this.minimumMonthLength = Lt.minimumMonthLength, this.maximumMonthLength = Lt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Lt.maxLengthOfMonthCodeInAnyYear;
  }
}
class Fc extends jc {
  constructor(e, n) {
    super(e, n), this.inLeapYear = Lt.inLeapYear, this.monthsInYear = Lt.monthsInYear, this.minimumMonthLength = Lt.minimumMonthLength, this.maximumMonthLength = Lt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = Lt.maxLengthOfMonthCodeInAnyYear;
  }
}
class $d extends Od {
  constructor() {
    super("ethioaa", { year: -5492, month: 7, day: 17 });
  }
}
class Id extends Fc {
  constructor() {
    super("coptic", [{ code: "coptic", isoEpoch: { year: 284, month: 8, day: 29 } }, { code: "coptic-inverse", reverseOf: "coptic" }]);
  }
}
class Ld extends Fc {
  constructor() {
    super("ethiopic", [{ code: "ethioaa", names: ["ethiopic-amete-alem", "mundi"], isoEpoch: { year: -5492, month: 7, day: 17 } }, { code: "ethiopic", names: ["incar"], isoEpoch: { year: 8, month: 8, day: 27 }, anchorEpoch: { year: 5501 } }]);
  }
}
class Sd extends sa {
  constructor() {
    super("roc", [{ code: "roc", names: ["minguo"], isoEpoch: { year: 1912, month: 1, day: 1 } }, { code: "roc-inverse", names: ["before-roc"], reverseOf: "roc" }]);
  }
}
class Pd extends Ac {
  constructor() {
    super("buddhist", { year: -543, month: 1, day: 1 });
  }
}
class Yd extends sa {
  constructor() {
    super("gregory", [{ code: "gregory", names: ["ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "gregory-inverse", names: ["be", "bce"], reverseOf: "gregory" }]);
  }
  reviseIntlEra(e) {
    let { era: n, eraYear: r } = e;
    return n === "b" && (n = "gregory-inverse"), n === "a" && (n = "gregory"), { era: n, eraYear: r };
  }
  getFirstDayOfWeek() {
    return 1;
  }
  getMinimalDaysInFirstWeek() {
    return 1;
  }
}
class zd extends sa {
  constructor() {
    super("japanese", [{ code: "reiwa", isoEpoch: { year: 2019, month: 5, day: 1 }, anchorEpoch: { year: 2019, month: 5, day: 1 } }, { code: "heisei", isoEpoch: { year: 1989, month: 1, day: 8 }, anchorEpoch: { year: 1989, month: 1, day: 8 } }, { code: "showa", isoEpoch: { year: 1926, month: 12, day: 25 }, anchorEpoch: { year: 1926, month: 12, day: 25 } }, { code: "taisho", isoEpoch: { year: 1912, month: 7, day: 30 }, anchorEpoch: { year: 1912, month: 7, day: 30 } }, { code: "meiji", isoEpoch: { year: 1868, month: 9, day: 8 }, anchorEpoch: { year: 1868, month: 9, day: 8 } }, { code: "japanese", names: ["japanese", "gregory", "ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "japanese-inverse", names: ["japanese-inverse", "gregory-inverse", "bc", "bce"], reverseOf: "japanese" }]), this.erasBeginMidYear = !0;
  }
  reviseIntlEra(e, n) {
    const { era: r, eraYear: o } = e, { year: i } = n;
    return this.eras.find(((a) => a.code === r)) ? { era: r, eraYear: o } : i < 1 ? { era: "japanese-inverse", eraYear: 1 - i } : { era: "japanese", eraYear: i };
  }
}
class qc extends Kn {
  constructor() {
    super(...arguments), this.calendarType = "lunisolar";
  }
  inLeapYear(e, n) {
    const r = this.getMonthList(e.year, n);
    return Object.entries(r).length === 13;
  }
  monthsInYear(e, n) {
    return this.inLeapYear(e, n) ? 13 : 12;
  }
  minimumMonthLength() {
    return 29;
  }
  maximumMonthLength() {
    return 30;
  }
  maxLengthOfMonthCodeInAnyYear(e) {
    return ["M01L", "M09L", "M10L", "M11L", "M12L"].includes(e) ? 29 : 30;
  }
  monthDaySearchStartYear(e, n) {
    const r = { M01L: [1651, 1651], M02L: [1947, 1765], M03L: [1966, 1955], M04L: [1963, 1944], M05L: [1971, 1952], M06L: [1960, 1941], M07L: [1968, 1938], M08L: [1957, 1718], M09L: [1832, 1832], M10L: [1870, 1870], M11L: [1814, 1814], M12L: [1890, 1890] }[e] ?? [1972, 1972];
    return n < 30 ? r[0] : r[1];
  }
  getMonthList(e, n) {
    if (e === void 0) throw new TypeError("Missing year");
    const r = JSON.stringify({ func: "getMonthList", calendarYear: e, id: this.id }), o = n.get(r);
    if (o) return o;
    const i = this.getFormatter(), a = (x, b) => {
      const k = Uc({ isoYear: x, isoMonth: 2, isoDay: 1 }), C = new Date(k);
      C.setUTCDate(b + 1);
      const M = i.formatToParts(C), _ = M.find(((V) => V.type === "month")).value, N = +M.find(((V) => V.type === "day")).value, O = M.find(((V) => V.type === "relatedYear"));
      let j;
      if (O === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
      return j = +O.value, { calendarMonthString: _, calendarDay: N, calendarYearToVerify: j };
    };
    let s = 17, { calendarMonthString: c, calendarDay: l, calendarYearToVerify: d } = a(e, s);
    c !== "1" && (s += 29, { calendarMonthString: c, calendarDay: l } = a(e, s)), s -= l - 5;
    const u = {};
    let f, g, y = 1, w = !1;
    do
      ({ calendarMonthString: c, calendarDay: l, calendarYearToVerify: d } = a(e, s)), f && (u[g].daysInMonth = f + 30 - l), d !== e ? w = !0 : (u[c] = { monthIndex: y++ }, s += 30), f = l, g = c;
    while (!w);
    return u[g].daysInMonth = f + 30 - l, n.set(r, u), u;
  }
  estimateIsoDate(e) {
    const { year: n, month: r } = e;
    return { year: n, month: r >= 12 ? 12 : r + 1, day: 1 };
  }
  adjustCalendarDate(e, n, r = "constrain", o = !1) {
    let { year: i, month: a, monthExtra: s, day: c, monthCode: l } = e;
    if (i === void 0) throw new TypeError("Missing property: year");
    if (o) {
      if (s && s !== "bis") throw new RangeError(`Unexpected leap month suffix: ${s}`);
      const d = Ut(a, s !== void 0), u = `${a}${s || ""}`, f = this.getMonthList(i, n)[u];
      if (f === void 0) throw new RangeError(`Unmatched month ${u} in Chinese year ${i}`);
      return a = f.monthIndex, { year: i, month: a, day: c, monthCode: d };
    }
    if (this.validateCalendarDate(e), a === void 0) {
      const d = this.getMonthList(i, n);
      let u = l.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      u[0] === "0" && (u = u.slice(1));
      let f = d[u];
      if (a = f && f.monthIndex, a === void 0 && l.endsWith("L") && l != "M13L" && r === "constrain") {
        const g = +l.replace(/^M0?|L$/g, "");
        f = d[g], f && (a = f.monthIndex, l = Ut(g));
      }
      if (a === void 0) throw new RangeError(`Unmatched month ${l} in Chinese year ${i}`);
    } else if (l === void 0) {
      const d = this.getMonthList(i, n), u = Object.entries(d), f = u.length;
      r === "reject" ? (Te(a, 1, f), Te(c, 1, this.maximumMonthLength())) : (a = Be(a, 1, f), c = Be(c, 1, this.maximumMonthLength()));
      const g = u.find(((y) => y[1].monthIndex === a));
      if (g === void 0) throw new RangeError(`Invalid month ${a} in Chinese year ${i}`);
      l = Ut(+g[0].replace("bis", ""), g[0].indexOf("bis") !== -1);
    } else {
      const d = this.getMonthList(i, n);
      let u = l.replace(/^M|L$/g, ((g) => g === "L" ? "bis" : ""));
      u[0] === "0" && (u = u.slice(1));
      const f = d[u];
      if (!f) throw new RangeError(`Unmatched monthCode ${l} in Chinese year ${i}`);
      if (a !== f.monthIndex) throw new RangeError(`monthCode ${l} doesn't correspond to month ${a} in Chinese year ${i}`);
    }
    return { ...e, year: i, month: a, monthCode: l, day: c };
  }
}
class Ud extends qc {
  constructor() {
    super(...arguments), this.id = "chinese";
  }
}
class Ad extends qc {
  constructor() {
    super(...arguments), this.id = "dangi";
  }
}
class jd {
  constructor(e) {
    this.helper = e;
  }
  extraFields(e) {
    return this.helper.hasEra && e.includes("year") ? ["era", "eraYear"] : [];
  }
  resolveFields(e) {
    if (this.helper.calendarType !== "lunisolar") {
      const n = new ke();
      ia(e, void 0, this.helper.monthsInYear({ year: e.year ?? 1972 }, n));
    }
  }
  dateToISO(e, n) {
    const r = new ke(), o = this.helper.calendarToIsoDate(e, n, r);
    return r.setObject(o), o;
  }
  monthDayToISOReferenceDate(e, n) {
    const r = new ke(), o = this.helper.monthDayFromFields(e, n, r);
    return r.setObject(o), o;
  }
  fieldKeysToIgnore(e) {
    const n = /* @__PURE__ */ new Set();
    for (let r = 0; r < e.length; r++) {
      const o = e[r];
      switch (n.add(o), o) {
        case "era":
          n.add("eraYear"), n.add("year");
          break;
        case "eraYear":
          n.add("era"), n.add("year");
          break;
        case "year":
          n.add("era"), n.add("eraYear");
          break;
        case "month":
          n.add("monthCode"), this.helper.erasBeginMidYear && (n.add("era"), n.add("eraYear"));
          break;
        case "monthCode":
          n.add("month"), this.helper.erasBeginMidYear && (n.add("era"), n.add("eraYear"));
          break;
        case "day":
          this.helper.erasBeginMidYear && (n.add("era"), n.add("eraYear"));
      }
    }
    return Yc(n);
  }
  dateAdd(e, { years: n, months: r, weeks: o, days: i }, a) {
    const s = ke.getCacheForObject(e), c = this.helper.isoToCalendarDate(e, s), l = this.helper.addCalendar(c, { years: n, months: r, weeks: o, days: i }, a, s), d = this.helper.calendarToIsoDate(l, "constrain", s);
    return ke.getCacheForObject(d) || new ke(s).setObject(d), d;
  }
  dateUntil(e, n, r) {
    const o = ke.getCacheForObject(e), i = ke.getCacheForObject(n), a = this.helper.isoToCalendarDate(e, o), s = this.helper.isoToCalendarDate(n, i);
    return this.helper.untilCalendar(a, s, r, o);
  }
  isoToDate(e, n) {
    const r = ke.getCacheForObject(e), o = this.helper.isoToCalendarDate(e, r);
    if (n.dayOfWeek && (o.dayOfWeek = fo.iso8601.isoToDate(e, { dayOfWeek: !0 }).dayOfWeek), n.dayOfYear) {
      const i = this.helper.startOfCalendarYear(o), a = this.helper.calendarDaysUntil(i, o, r);
      o.dayOfYear = a + 1;
    }
    if (n.weekOfYear && (o.weekOfYear = zc(this.helper.id, e)), o.daysInWeek = 7, n.daysInMonth && (o.daysInMonth = this.helper.daysInMonth(o, r)), n.daysInYear) {
      const i = this.helper.startOfCalendarYear(o), a = this.helper.addCalendar(i, { years: 1 }, "constrain", r);
      o.daysInYear = this.helper.calendarDaysUntil(i, a, r);
    }
    return n.monthsInYear && (o.monthsInYear = this.helper.monthsInYear(o, r)), n.inLeapYear && (o.inLeapYear = this.helper.inLeapYear(o, r)), o;
  }
  getFirstDayOfWeek() {
    return this.helper.getFirstDayOfWeek();
  }
  getMinimalDaysInFirstWeek() {
    return this.helper.getMinimalDaysInFirstWeek();
  }
}
for (const t of [Cd, Nd, Ld, $d, Id, Ud, Ad, Sd, Rd, Pd, Yd, zd, Dd, Ed, kd, Td, _d, Md]) {
  const e = new t();
  fo[e.id] = new jd(e);
}
Mi("calendarImpl", (function(t) {
  return fo[t];
}));
const Qr = Intl.DateTimeFormat;
function Xn(t, e) {
  let n = m(t, e);
  return typeof n == "function" && (n = new Qr(m(t, ec), n(m(t, Ei))), (function(r, o, i) {
    const a = Zo(r);
    if (a === void 0) throw new TypeError("Missing slots for the given container");
    if (a[o] === void 0) throw new TypeError(`tried to reset ${o} which was not set`);
    a[o] = i;
  })(t, e, n)), n;
}
function Er(t) {
  return nt(t, Hn);
}
class Br {
  constructor(e = void 0, n = void 0) {
    (function(r, o, i) {
      const a = i !== void 0;
      let s;
      if (a) {
        const u = ["localeMatcher", "calendar", "numberingSystem", "hour12", "hourCycle", "timeZone", "weekday", "era", "year", "month", "day", "dayPeriod", "hour", "minute", "second", "fractionalSecondDigits", "timeZoneName", "formatMatcher", "dateStyle", "timeStyle"];
        s = (function(g) {
          if (g == null) throw new TypeError(`Expected object not ${g}`);
          return Object(g);
        })(i);
        const f = /* @__PURE__ */ Object.create(null);
        for (let g = 0; g < u.length; g++) {
          const y = u[g];
          Object.prototype.hasOwnProperty.call(s, y) && (f[y] = s[y]);
        }
        s = f;
      } else s = /* @__PURE__ */ Object.create(null);
      const c = new Qr(o, s), l = c.resolvedOptions();
      if (un(r), a) {
        const u = Object.assign(/* @__PURE__ */ Object.create(null), l);
        for (const f in u) Object.prototype.hasOwnProperty.call(s, f) || delete u[f];
        u.hour12 = s.hour12, u.hourCycle = s.hourCycle, q(r, Ei, u);
      } else q(r, Ei, s);
      q(r, ec, l.locale), q(r, Hn, c), q(r, Jn, l.timeZone), q(r, Tr, l.calendar), q(r, Gs, Xd), q(r, Vs, Gd), q(r, Xs, Vd), q(r, Qs, Kd), q(r, Bs, Qd), q(r, Js, Bd);
      const d = a ? s.timeZone : void 0;
      if (d === void 0) q(r, Di, l.timeZone);
      else {
        const u = Go(d);
        if (u.startsWith("−")) throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");
        q(r, Di, et(u));
      }
    })(this, e, n);
  }
  get format() {
    D(this, Er);
    const e = qd.bind(this);
    return Object.defineProperties(e, { length: { value: 1, enumerable: !1, writable: !1, configurable: !0 }, name: { value: "", enumerable: !1, writable: !1, configurable: !0 } }), e;
  }
  formatRange(e, n) {
    return D(this, Er), Hd.call(this, e, n);
  }
  formatToParts(e, ...n) {
    return D(this, Er), Zd.call(this, e, ...n);
  }
  formatRangeToParts(e, n) {
    return D(this, Er), Wd.call(this, e, n);
  }
  resolvedOptions() {
    return D(this, Er), Fd.call(this);
  }
}
"formatToParts" in Qr.prototype || delete Br.prototype.formatToParts, "formatRangeToParts" in Qr.prototype || delete Br.prototype.formatRangeToParts;
const Ct = function(t = void 0, e = void 0) {
  return new Br(t, e);
};
function Fd() {
  const t = m(this, Hn).resolvedOptions();
  return t.timeZone = m(this, Di), t;
}
function qd(t, ...e) {
  let n, r, o = ur(t, this);
  return o.formatter ? (n = o.formatter, r = [_t(o.epochNs, "floor")]) : (n = m(this, Hn), r = [t, ...e]), n.format(...r);
}
function Zd(t, ...e) {
  let n, r, o = ur(t, this);
  return o.formatter ? (n = o.formatter, r = [_t(o.epochNs, "floor")]) : (n = m(this, Hn), r = [t, ...e]), n.formatToParts(...r);
}
function Hd(t, e) {
  if (t === void 0 || e === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const n = zo(t), r = zo(e);
  let o, i = [n, r];
  if (an(n) !== an(r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
  if (an(n)) {
    if (!Zc(n, r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
    const { epochNs: a, formatter: s } = ur(n, this), { epochNs: c, formatter: l } = ur(r, this);
    s && (o = s, i = [_t(a, "floor"), _t(c, "floor")]);
  }
  return o || (o = m(this, Hn)), o.formatRange(...i);
}
function Wd(t, e) {
  if (t === void 0 || e === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const n = zo(t), r = zo(e);
  let o, i = [n, r];
  if (an(n) !== an(r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
  if (an(n)) {
    if (!Zc(n, r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
    const { epochNs: a, formatter: s } = ur(n, this), { epochNs: c, formatter: l } = ur(r, this);
    s && (o = s, i = [_t(a, "floor"), _t(c, "floor")]);
  }
  return o || (o = m(this, Hn)), o.formatRangeToParts(...i);
}
function go(t = {}, e = {}) {
  const n = Object.assign({}, t), r = ["year", "month", "day", "hour", "minute", "second", "weekday", "dayPeriod", "timeZoneName", "dateStyle", "timeStyle"];
  for (let o = 0; o < r.length; o++) {
    const i = r[o];
    n[i] = i in e ? e[i] : n[i], n[i] !== !1 && n[i] !== void 0 || delete n[i];
  }
  return n;
}
function Kd(t) {
  const e = go(t, { year: !1, month: !1, day: !1, weekday: !1, timeZoneName: !1, dateStyle: !1 });
  if (e.timeStyle !== "long" && e.timeStyle !== "full" || (delete e.timeStyle, Object.assign(e, { hour: "numeric", minute: "2-digit", second: "2-digit" })), !ri(e)) {
    if (po(t)) throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(t)}]`);
    Object.assign(e, { hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return e;
}
function Gd(t) {
  const e = { short: { year: "2-digit", month: "numeric" }, medium: { year: "numeric", month: "short" }, long: { year: "numeric", month: "long" }, full: { year: "numeric", month: "long" } }, n = go(t, { day: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in n && n.dateStyle) {
    const r = n.dateStyle;
    delete n.dateStyle, Object.assign(n, e[r]);
  }
  if (!("year" in n || "month" in n || "era" in n)) {
    if (po(t)) throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(t)}]`);
    Object.assign(n, { year: "numeric", month: "numeric" });
  }
  return n;
}
function Vd(t) {
  const e = { short: { month: "numeric", day: "numeric" }, medium: { month: "short", day: "numeric" }, long: { month: "long", day: "numeric" }, full: { month: "long", day: "numeric" } }, n = go(t, { year: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in n && n.dateStyle) {
    const r = n.dateStyle;
    delete n.dateStyle, Object.assign(n, e[r]);
  }
  if (!("month" in n) && !("day" in n)) {
    if (po(t)) throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(t)}]`);
    Object.assign(n, { month: "numeric", day: "numeric" });
  }
  return n;
}
function Xd(t) {
  const e = go(t, { hour: !1, minute: !1, second: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if (!ni(e)) {
    if (po(t)) throw new TypeError(`cannot format PlainDate with options [${Object.keys(t)}]`);
    Object.assign(e, { year: "numeric", month: "numeric", day: "numeric" });
  }
  return e;
}
function Qd(t) {
  const e = go(t, { timeZoneName: !1 });
  if ((e.timeStyle === "long" || e.timeStyle === "full") && (delete e.timeStyle, Object.assign(e, { hour: "numeric", minute: "2-digit", second: "2-digit" }), e.dateStyle) && (Object.assign(e, { short: { year: "numeric", month: "numeric", day: "numeric" }, medium: { year: "numeric", month: "short", day: "numeric" }, long: { year: "numeric", month: "long", day: "numeric" }, full: { year: "numeric", month: "long", day: "numeric", weekday: "long" } }[e.dateStyle]), delete e.dateStyle), !ri(e) && !ni(e)) {
    if (po(t)) throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(t)}]`);
    Object.assign(e, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return e;
}
function Bd(t) {
  let e = t;
  return ri(e) || ni(e) || (e = Object.assign({}, e, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })), e;
}
function ni(t) {
  return "year" in t || "month" in t || "day" in t || "weekday" in t || "dateStyle" in t || "era" in t;
}
function ri(t) {
  return "hour" in t || "minute" in t || "second" in t || "timeStyle" in t || "dayPeriod" in t || "fractionalSecondDigits" in t;
}
function po(t) {
  return ni(t) || ri(t) || "dateStyle" in t || "timeStyle" in t || "timeZoneName" in t;
}
function an(t) {
  return he(t) || pe(t) || ce(t) || K(t) || Re(t) || ut(t) || Ne(t);
}
function zo(t) {
  return an(t) ? t : Ko(t);
}
function Zc(t, e) {
  return !(!an(t) || !an(e) || pe(t) && !pe(e) || he(t) && !he(e) || ce(t) && !ce(e) || K(t) && !K(e) || Re(t) && !Re(e) || ut(t) && !ut(e) || Ne(t) && !Ne(e));
}
function ur(t, e) {
  if (pe(t)) {
    const n = { isoDate: { year: 1970, month: 1, day: 1 }, time: m(t, me) };
    return { epochNs: Pe(m(e, Jn), n, "compatible"), formatter: Xn(e, Qs) };
  }
  if (Re(t)) {
    const n = m(t, T), r = m(e, Tr);
    if (n !== r) throw new RangeError(`cannot format PlainYearMonth with calendar ${n} in locale with calendar ${r}`);
    const o = te(m(t, z), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: Pe(m(e, Jn), o, "compatible"), formatter: Xn(e, Vs) };
  }
  if (ut(t)) {
    const n = m(t, T), r = m(e, Tr);
    if (n !== r) throw new RangeError(`cannot format PlainMonthDay with calendar ${n} in locale with calendar ${r}`);
    const o = te(m(t, z), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: Pe(m(e, Jn), o, "compatible"), formatter: Xn(e, Xs) };
  }
  if (he(t)) {
    const n = m(t, T), r = m(e, Tr);
    if (n !== "iso8601" && n !== r) throw new RangeError(`cannot format PlainDate with calendar ${n} in locale with calendar ${r}`);
    const o = te(m(t, z), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: Pe(m(e, Jn), o, "compatible"), formatter: Xn(e, Gs) };
  }
  if (ce(t)) {
    const n = m(t, T), r = m(e, Tr);
    if (n !== "iso8601" && n !== r) throw new RangeError(`cannot format PlainDateTime with calendar ${n} in locale with calendar ${r}`);
    const o = m(t, de);
    return { epochNs: Pe(m(e, Jn), o, "compatible"), formatter: Xn(e, Bs) };
  }
  if (K(t)) throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");
  return Ne(t) ? { epochNs: m(t, Y), formatter: Xn(e, Js) } : {};
}
function Hc(t) {
  const e = /* @__PURE__ */ Object.create(null);
  return e.years = m(t, Ze), e.months = m(t, He), e.weeks = m(t, ot), e.days = m(t, We), e.hours = m(t, Ke), e.minutes = m(t, Ge), e.seconds = m(t, Ve), e.milliseconds = m(t, Xe), e.microseconds = m(t, Qe), e.nanoseconds = m(t, it), e;
}
Br.prototype.constructor = Ct, Object.defineProperty(Ct, "prototype", { value: Br.prototype, writable: !1, enumerable: !1, configurable: !1 }), Ct.supportedLocalesOf = Qr.supportedLocalesOf, hn(Ct, "Intl.DateTimeFormat");
var Ps;
const { format: Jd, formatToParts: eu } = ((Ps = Intl.DurationFormat) == null ? void 0 : Ps.prototype) ?? /* @__PURE__ */ Object.create(null);
function Wc(t) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const e = Hc(kt(t));
  return Jd.call(this, e);
}
var Ys;
(Ys = Intl.DurationFormat) != null && Ys.prototype && (Intl.DurationFormat.prototype.format = Wc, Intl.DurationFormat.prototype.formatToParts = function(t) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const e = Hc(kt(t));
  return eu.call(this, e);
});
class ca {
  constructor(e) {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    wc(this, Yo(e));
  }
  get epochMilliseconds() {
    return D(this, Ne), _t(m(this, Y), "floor");
  }
  get epochNanoseconds() {
    return D(this, Ne), Sc(h.BigInt(m(this, Y)));
  }
  add(e) {
    return D(this, Ne), fs("add", this, e);
  }
  subtract(e) {
    return D(this, Ne), fs("subtract", this, e);
  }
  until(e, n = void 0) {
    return D(this, Ne), ss("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, Ne), ss("since", this, e, n);
  }
  round(e) {
    if (D(this, Ne), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Un("smallestUnit", e) : $(e), r = pr(n), o = Rt(n, "halfExpand"), i = ct(n, "smallestUnit", "time", dn);
    return yr(r, { hour: 24, minute: 1440, second: 86400, millisecond: 864e5, microsecond: 864e8, nanosecond: 864e11 }[i], !0), St(zi(m(this, Y), r, i, o));
  }
  equals(e) {
    D(this, Ne);
    const n = Nr(e), r = m(this, Y), o = m(n, Y);
    return h.equal(h.BigInt(r), h.BigInt(o));
  }
  toString(e = void 0) {
    D(this, Ne);
    const n = $(e), r = io(n), o = Rt(n, "trunc"), i = ct(n, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    let a = n.timeZone;
    a !== void 0 && (a = et(a));
    const { precision: s, unit: c, increment: l } = ao(i, r);
    return Ba(St(zi(m(this, Y), l, c, o)), a, s);
  }
  toJSON() {
    return D(this, Ne), Ba(this, void 0, "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, Ne), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("Instant");
  }
  toZonedDateTimeISO(e) {
    D(this, Ne);
    const n = et(e);
    return Le(m(this, Y), n, "iso8601");
  }
  static fromEpochMilliseconds(e) {
    return St(Yt(Ko(e)));
  }
  static fromEpochNanoseconds(e) {
    return St(Yo(e));
  }
  static from(e) {
    return Nr(e);
  }
  static compare(e, n) {
    const r = Nr(e), o = Nr(n), i = m(r, Y), a = m(o, Y);
    return h.lessThan(i, a) ? -1 : h.greaterThan(i, a) ? 1 : 0;
  }
}
hn(ca, "Temporal.Instant");
class la {
  constructor(e, n, r, o = "iso8601") {
    const i = A(e), a = A(n), s = A(r), c = rt(o === void 0 ? "iso8601" : Ce(o));
    Pn(i, a, s), fc(this, { year: i, month: a, day: s }, c);
  }
  get calendarId() {
    return D(this, he), m(this, T);
  }
  get era() {
    return je(this, "era");
  }
  get eraYear() {
    return je(this, "eraYear");
  }
  get year() {
    return je(this, "year");
  }
  get month() {
    return je(this, "month");
  }
  get monthCode() {
    return je(this, "monthCode");
  }
  get day() {
    return je(this, "day");
  }
  get dayOfWeek() {
    return je(this, "dayOfWeek");
  }
  get dayOfYear() {
    return je(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = je(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = je(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get daysInWeek() {
    return je(this, "daysInWeek");
  }
  get daysInMonth() {
    return je(this, "daysInMonth");
  }
  get daysInYear() {
    return je(this, "daysInYear");
  }
  get monthsInYear() {
    return je(this, "monthsInYear");
  }
  get inLeapYear() {
    return je(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, he), !fe(e)) throw new TypeError("invalid argument");
    gr(e);
    const r = m(this, T);
    let o = tt(r, m(this, z));
    return o = Sn(r, o, gt(r, e, ["year", "month", "monthCode", "day"], [], "partial")), Je(Dn(r, o, J($(n))), r);
  }
  withCalendar(e) {
    D(this, he);
    const n = uo(e);
    return Je(m(this, z), n);
  }
  add(e, n = void 0) {
    return D(this, he), gs("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, he), gs("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, he), cs("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, he), cs("since", this, e, n);
  }
  equals(e) {
    D(this, he);
    const n = _r(e);
    return Ft(m(this, z), m(n, z)) === 0 && At(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, he), Ja(this, oo($(e)));
  }
  toJSON() {
    return D(this, he), Ja(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, he), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("PlainDate");
  }
  toPlainDateTime(e = void 0) {
    D(this, he);
    const n = mc(e);
    return bt(te(m(this, z), n), m(this, T));
  }
  toZonedDateTime(e) {
    let n, r;
    if (D(this, he), fe(e)) {
      const a = e.timeZone;
      a === void 0 ? n = et(e) : (n = et(a), r = e.plainTime);
    } else n = et(e);
    const o = m(this, z);
    let i;
    return r === void 0 ? i = fn(n, o) : (r = yn(r), i = Pe(n, te(o, m(r, me)), "compatible")), Le(i, n, m(this, T));
  }
  toPlainYearMonth() {
    D(this, he);
    const e = m(this, T);
    return rr(Wr(e, tt(e, m(this, z)), "constrain"), e);
  }
  toPlainMonthDay() {
    D(this, he);
    const e = m(this, T);
    return nr($o(e, tt(e, m(this, z)), "constrain"), e);
  }
  static from(e, n = void 0) {
    return _r(e, n);
  }
  static compare(e, n) {
    const r = _r(e), o = _r(n);
    return Ft(m(r, z), m(o, z));
  }
}
function je(t, e) {
  D(t, he);
  const n = m(t, z);
  return so(t).isoToDate(n, { [e]: !0 })[e];
}
hn(la, "Temporal.PlainDate");
class da {
  constructor(e, n, r, o = 0, i = 0, a = 0, s = 0, c = 0, l = 0, d = "iso8601") {
    const u = A(e), f = A(n), g = A(r), y = o === void 0 ? 0 : A(o), w = i === void 0 ? 0 : A(i), x = a === void 0 ? 0 : A(a), b = s === void 0 ? 0 : A(s), k = c === void 0 ? 0 : A(c), C = l === void 0 ? 0 : A(l), M = rt(d === void 0 ? "iso8601" : Ce(d));
    ta(u, f, g, y, w, x, b, k, C), gc(this, { isoDate: { year: u, month: f, day: g }, time: { hour: y, minute: w, second: x, millisecond: b, microsecond: k, nanosecond: C } }, M);
  }
  get calendarId() {
    return D(this, ce), m(this, T);
  }
  get year() {
    return Fe(this, "year");
  }
  get month() {
    return Fe(this, "month");
  }
  get monthCode() {
    return Fe(this, "monthCode");
  }
  get day() {
    return Fe(this, "day");
  }
  get hour() {
    return Qn(this, "hour");
  }
  get minute() {
    return Qn(this, "minute");
  }
  get second() {
    return Qn(this, "second");
  }
  get millisecond() {
    return Qn(this, "millisecond");
  }
  get microsecond() {
    return Qn(this, "microsecond");
  }
  get nanosecond() {
    return Qn(this, "nanosecond");
  }
  get era() {
    return Fe(this, "era");
  }
  get eraYear() {
    return Fe(this, "eraYear");
  }
  get dayOfWeek() {
    return Fe(this, "dayOfWeek");
  }
  get dayOfYear() {
    return Fe(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = Fe(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = Fe(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get daysInWeek() {
    return Fe(this, "daysInWeek");
  }
  get daysInYear() {
    return Fe(this, "daysInYear");
  }
  get daysInMonth() {
    return Fe(this, "daysInMonth");
  }
  get monthsInYear() {
    return Fe(this, "monthsInYear");
  }
  get inLeapYear() {
    return Fe(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, ce), !fe(e)) throw new TypeError("invalid argument");
    gr(e);
    const r = m(this, T), o = m(this, de);
    let i = { ...tt(r, o.isoDate), ...o.time };
    return i = Sn(r, i, gt(r, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], "partial")), bt(co(r, i, J($(n))), r);
  }
  withPlainTime(e = void 0) {
    D(this, ce);
    const n = mc(e);
    return bt(te(m(this, de).isoDate, n), m(this, T));
  }
  withCalendar(e) {
    D(this, ce);
    const n = uo(e);
    return bt(m(this, de), n);
  }
  add(e, n = void 0) {
    return D(this, ce), ps("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, ce), ps("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, ce), ls("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, ce), ls("since", this, e, n);
  }
  round(e) {
    if (D(this, ce), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Un("smallestUnit", e) : $(e), r = pr(n), o = Rt(n, "halfExpand"), i = ct(n, "smallestUnit", "time", dn, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    yr(r, a, a === 1);
    const s = m(this, de);
    return bt(r === 1 && i === "nanosecond" ? s : Ui(s, r, i, o), m(this, T));
  }
  equals(e) {
    D(this, ce);
    const n = Mr(e);
    return dr(m(this, de), m(n, de)) === 0 && At(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    D(this, ce);
    const n = $(e), r = oo(n), o = io(n), i = Rt(n, "trunc"), a = ct(n, "smallestUnit", "time", void 0);
    if (a === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: s, unit: c, increment: l } = ao(a, o), d = Ui(m(this, de), l, c, i);
    return Yn(d), Gr(d, m(this, T), s, r);
  }
  toJSON() {
    return D(this, ce), Gr(m(this, de), m(this, T), "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, ce), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("PlainDateTime");
  }
  toZonedDateTime(e, n = void 0) {
    D(this, ce);
    const r = et(e), o = Yr($(n));
    return Le(Pe(r, m(this, de), o), r, m(this, T));
  }
  toPlainDate() {
    return D(this, ce), Je(m(this, de).isoDate, m(this, T));
  }
  toPlainTime() {
    return D(this, ce), en(m(this, de).time);
  }
  static from(e, n = void 0) {
    return Mr(e, n);
  }
  static compare(e, n) {
    const r = Mr(e), o = Mr(n);
    return dr(m(r, de), m(o, de));
  }
}
function Fe(t, e) {
  D(t, ce);
  const n = m(t, de).isoDate;
  return so(t).isoToDate(n, { [e]: !0 })[e];
}
function Qn(t, e) {
  return D(t, ce), m(t, de).time[e];
}
hn(da, "Temporal.PlainDateTime");
class hr {
  constructor(e = 0, n = 0, r = 0, o = 0, i = 0, a = 0, s = 0, c = 0, l = 0, d = 0) {
    const u = e === void 0 ? 0 : Nt(e), f = n === void 0 ? 0 : Nt(n), g = r === void 0 ? 0 : Nt(r), y = o === void 0 ? 0 : Nt(o), w = i === void 0 ? 0 : Nt(i), x = a === void 0 ? 0 : Nt(a), b = s === void 0 ? 0 : Nt(s), k = c === void 0 ? 0 : Nt(c), C = l === void 0 ? 0 : Nt(l), M = d === void 0 ? 0 : Nt(d);
    ei(u, f, g, y, w, x, b, k, C, M), un(this), q(this, Ze, u), q(this, He, f), q(this, ot, g), q(this, We, y), q(this, Ke, w), q(this, Ge, x), q(this, Ve, b), q(this, Xe, k), q(this, Qe, C), q(this, it, M);
  }
  get years() {
    return D(this, ue), m(this, Ze);
  }
  get months() {
    return D(this, ue), m(this, He);
  }
  get weeks() {
    return D(this, ue), m(this, ot);
  }
  get days() {
    return D(this, ue), m(this, We);
  }
  get hours() {
    return D(this, ue), m(this, Ke);
  }
  get minutes() {
    return D(this, ue), m(this, Ge);
  }
  get seconds() {
    return D(this, ue), m(this, Ve);
  }
  get milliseconds() {
    return D(this, ue), m(this, Xe);
  }
  get microseconds() {
    return D(this, ue), m(this, Qe);
  }
  get nanoseconds() {
    return D(this, ue), m(this, it);
  }
  get sign() {
    return D(this, ue), So(this);
  }
  get blank() {
    return D(this, ue), So(this) === 0;
  }
  with(e) {
    D(this, ue);
    const n = hc(e), { years: r = m(this, Ze), months: o = m(this, He), weeks: i = m(this, ot), days: a = m(this, We), hours: s = m(this, Ke), minutes: c = m(this, Ge), seconds: l = m(this, Ve), milliseconds: d = m(this, Xe), microseconds: u = m(this, Qe), nanoseconds: f = m(this, it) } = n;
    return new hr(r, o, i, a, s, c, l, d, u, f);
  }
  negated() {
    return D(this, ue), dt(this);
  }
  abs() {
    return D(this, ue), new hr(Math.abs(m(this, Ze)), Math.abs(m(this, He)), Math.abs(m(this, ot)), Math.abs(m(this, We)), Math.abs(m(this, Ke)), Math.abs(m(this, Ge)), Math.abs(m(this, Ve)), Math.abs(m(this, Xe)), Math.abs(m(this, Qe)), Math.abs(m(this, it)));
  }
  add(e) {
    return D(this, ue), ms("add", this, e);
  }
  subtract(e) {
    return D(this, ue), ms("subtract", this, e);
  }
  round(e) {
    if (D(this, ue), e === void 0) throw new TypeError("options parameter is required");
    const n = Bt(this), r = typeof e == "string" ? Un("smallestUnit", e) : $(e);
    let o = ct(r, "largestUnit", "datetime", void 0, ["auto"]), { plainRelativeTo: i, zonedRelativeTo: a } = fi(r);
    const s = pr(r), c = Rt(r, "halfExpand");
    let l = ct(r, "smallestUnit", "datetime", void 0), d = !0;
    l || (d = !1, l = "nanosecond");
    const u = nn(n, l);
    let f = !0;
    if (o || (f = !1, o = u), o === "auto" && (o = u), !d && !f) throw new RangeError("at least one of smallestUnit or largestUnit is required");
    if (nn(o, l) !== o) throw new RangeError(`largestUnit ${o} cannot be smaller than smallestUnit ${l}`);
    const g = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[l];
    if (g !== void 0 && yr(s, g, !1), s > 1 && Jt(l) === "date" && o !== l) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    if (a) {
      let w = er(this);
      const x = m(a, re), b = m(a, T), k = m(a, Y);
      return w = Lc(k, $r(k, x, b, w), x, b, o, s, l, c), Jt(o) === "date" && (o = "hour"), xt(w, o);
    }
    if (i) {
      let w = Pt(this);
      const x = lr({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, w.time), b = m(i, z), k = m(i, T), C = mt(k, b, Se(w.date, x.deltaDays), "constrain");
      return w = Ic(te(b, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), te(C, x), k, o, s, l, c), xt(w, o);
    }
    if ($t(n)) throw new RangeError(`a starting point is required for ${n}s balancing`);
    if ($t(o)) throw new RangeError(`a starting point is required for ${o}s balancing`);
    let y = Pt(this);
    if (l === "day") {
      const { quotient: w, remainder: x } = y.time.divmod(No);
      let b = y.date.days + w + zr(x, "day");
      b = vn(b, s, c), y = rn({ years: 0, months: 0, weeks: 0, days: b }, G.ZERO);
    } else y = rn({ years: 0, months: 0, weeks: 0, days: 0 }, Po(y.time, s, l, c));
    return xt(y, o);
  }
  total(e) {
    if (D(this, ue), e === void 0) throw new TypeError("options argument is required");
    const n = typeof e == "string" ? Un("unit", e) : $(e);
    let { plainRelativeTo: r, zonedRelativeTo: o } = fi(n);
    const i = ct(n, "unit", "datetime", dn);
    if (o) {
      const s = er(this), c = m(o, re), l = m(o, T), d = m(o, Y);
      return (function(u, f, g, y, w) {
        return Jt(w) === "time" ? zr(G.fromEpochNsDiff(f, u), w) : as(Oc(u, f, g, y, w), f, Tt(g, u), g, y, w);
      })(d, $r(d, c, l, s), c, l, i);
    }
    if (r) {
      const s = Pt(this);
      let c = lr({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, s.time);
      const l = m(r, z), d = m(r, T), u = mt(d, l, Se(s.date, c.deltaDays), "constrain");
      return (function(f, g, y, w) {
        if (dr(f, g) == 0) return 0;
        Yn(f), Yn(g);
        const x = Rc(f, g, y, w);
        return w === "nanosecond" ? h.toNumber(x.time.totalNs) : as(x, $e(g), f, null, y, w);
      })(te(l, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), te(u, c), d, i);
    }
    const a = Bt(this);
    if ($t(a)) throw new RangeError(`a starting point is required for ${a}s total`);
    if ($t(i)) throw new RangeError(`a starting point is required for ${i}s total`);
    return zr(Pt(this).time, i);
  }
  toString(e = void 0) {
    D(this, ue);
    const n = $(e), r = io(n), o = Rt(n, "trunc"), i = ct(n, "smallestUnit", "time", void 0);
    if (i === "hour" || i === "minute") throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');
    const { precision: a, unit: s, increment: c } = ao(i, r);
    if (s === "nanosecond" && c === 1) return wo(this, a);
    const l = Bt(this);
    let d = er(this);
    const u = Po(d.time, c, s, o);
    return d = rn(d.date, u), wo(xt(d, nn(l, "second")), a);
  }
  toJSON() {
    return D(this, ue), wo(this, "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    if (D(this, ue), typeof Intl.DurationFormat == "function") {
      const r = new Intl.DurationFormat(e, n);
      return Wc.call(r, this);
    }
    return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."), wo(this, "auto");
  }
  valueOf() {
    kn("Duration");
  }
  static from(e) {
    return kt(e);
  }
  static compare(e, n, r = void 0) {
    const o = kt(e), i = kt(n), a = $(r), { plainRelativeTo: s, zonedRelativeTo: c } = fi(a);
    if (m(o, Ze) === m(i, Ze) && m(o, He) === m(i, He) && m(o, ot) === m(i, ot) && m(o, We) === m(i, We) && m(o, Ke) === m(i, Ke) && m(o, Ge) === m(i, Ge) && m(o, Ve) === m(i, Ve) && m(o, Xe) === m(i, Xe) && m(o, Qe) === m(i, Qe) && m(o, it) === m(i, it)) return 0;
    const l = Bt(o), d = Bt(i), u = er(o), f = er(i);
    if (c && (Jt(l) === "date" || Jt(d) === "date")) {
      const b = m(c, re), k = m(c, T), C = m(c, Y), M = $r(C, b, k, u), _ = $r(C, b, k, f);
      return at(h.toNumber(h.subtract(M, _)));
    }
    let g = u.date.days, y = f.date.days;
    if ($t(l) || $t(d)) {
      if (!s) throw new RangeError("A starting point is required for years, months, or weeks comparison");
      g = is(u.date, s), y = is(f.date, s);
    }
    const w = u.time.add24HourDays(g), x = f.time.add24HourDays(y);
    return w.cmp(x);
  }
}
hn(hr, "Temporal.Duration");
class ua {
  constructor(e, n, r = "iso8601", o = 1972) {
    const i = A(e), a = A(n), s = rt(r === void 0 ? "iso8601" : Ce(r)), c = A(o);
    Pn(c, i, a), pc(this, { year: c, month: i, day: a }, s);
  }
  get monthCode() {
    return xs(this, "monthCode");
  }
  get day() {
    return xs(this, "day");
  }
  get calendarId() {
    return D(this, ut), m(this, T);
  }
  with(e, n = void 0) {
    if (D(this, ut), !fe(e)) throw new TypeError("invalid argument");
    gr(e);
    const r = m(this, T);
    let o = tt(r, m(this, z), "month-day");
    return o = Sn(r, o, gt(r, e, ["year", "month", "monthCode", "day"], [], "partial")), nr($o(r, o, J($(n))), r);
  }
  equals(e) {
    D(this, ut);
    const n = Xa(e);
    return Ft(m(this, z), m(n, z)) === 0 && At(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, ut), ts(this, oo($(e)));
  }
  toJSON() {
    return D(this, ut), ts(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, ut), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("PlainMonthDay");
  }
  toPlainDate(e) {
    if (D(this, ut), !fe(e)) throw new TypeError("argument should be an object");
    const n = m(this, T);
    return Je(Dn(n, Sn(n, tt(n, m(this, z), "month-day"), gt(n, e, ["year"], [], [])), "constrain"), n);
  }
  static from(e, n = void 0) {
    return Xa(e, n);
  }
}
function xs(t, e) {
  D(t, ut);
  const n = m(t, z);
  return so(t).isoToDate(n, { [e]: !0 })[e];
}
function pi(t) {
  return Tt(t, Fi());
}
hn(ua, "Temporal.PlainMonthDay");
const Kc = { instant: () => St(Fi()), plainDateTimeISO: (t = Dr()) => bt(pi(et(t)), "iso8601"), plainDateISO: (t = Dr()) => Je(pi(et(t)).isoDate, "iso8601"), plainTimeISO: (t = Dr()) => en(pi(et(t)).time), timeZoneId: () => Dr(), zonedDateTimeISO: (t = Dr()) => {
  const e = et(t);
  return Le(Fi(), e, "iso8601");
}, [Symbol.toStringTag]: "Temporal.Now" };
Object.defineProperty(Kc, Symbol.toStringTag, { value: "Temporal.Now", writable: !1, enumerable: !1, configurable: !0 });
class yo {
  constructor(e = 0, n = 0, r = 0, o = 0, i = 0, a = 0) {
    const s = e === void 0 ? 0 : A(e), c = n === void 0 ? 0 : A(n), l = r === void 0 ? 0 : A(r), d = o === void 0 ? 0 : A(o), u = i === void 0 ? 0 : A(i), f = a === void 0 ? 0 : A(a);
    Jo(s, c, l, d, u, f), yc(this, { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f });
  }
  get hour() {
    return D(this, pe), m(this, me).hour;
  }
  get minute() {
    return D(this, pe), m(this, me).minute;
  }
  get second() {
    return D(this, pe), m(this, me).second;
  }
  get millisecond() {
    return D(this, pe), m(this, me).millisecond;
  }
  get microsecond() {
    return D(this, pe), m(this, me).microsecond;
  }
  get nanosecond() {
    return D(this, pe), m(this, me).nanosecond;
  }
  with(e, n = void 0) {
    if (D(this, pe), !fe(e)) throw new TypeError("invalid argument");
    gr(e);
    const r = $i(e, "partial"), o = $i(this);
    let { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = Object.assign(o, r);
    const u = J($(n));
    return { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = Xo(i, a, s, c, l, d, u), new yo(i, a, s, c, l, d);
  }
  add(e) {
    return D(this, pe), ys("add", this, e);
  }
  subtract(e) {
    return D(this, pe), ys("subtract", this, e);
  }
  until(e, n = void 0) {
    return D(this, pe), ds("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, pe), ds("since", this, e, n);
  }
  round(e) {
    if (D(this, pe), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Un("smallestUnit", e) : $(e), r = pr(n), o = Rt(n, "halfExpand"), i = ct(n, "smallestUnit", "time", dn);
    return yr(r, { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i], !1), en(Ai(m(this, me), r, i, o));
  }
  equals(e) {
    D(this, pe);
    const n = yn(e);
    return ji(m(this, me), m(n, me)) === 0;
  }
  toString(e = void 0) {
    D(this, pe);
    const n = $(e), r = io(n), o = Rt(n, "trunc"), i = ct(n, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: a, unit: s, increment: c } = ao(i, r);
    return es(Ai(m(this, me), c, s, o), a);
  }
  toJSON() {
    return D(this, pe), es(m(this, me), "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, pe), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("PlainTime");
  }
  static from(e, n = void 0) {
    return yn(e, n);
  }
  static compare(e, n) {
    const r = yn(e), o = yn(n);
    return ji(m(r, me), m(o, me));
  }
}
hn(yo, "Temporal.PlainTime");
class ha {
  constructor(e, n, r = "iso8601", o = 1) {
    const i = A(e), a = A(n), s = rt(r === void 0 ? "iso8601" : Ce(r)), c = A(o);
    Pn(i, a, c), vc(this, { year: i, month: a, day: c }, s);
  }
  get year() {
    return Xt(this, "year");
  }
  get month() {
    return Xt(this, "month");
  }
  get monthCode() {
    return Xt(this, "monthCode");
  }
  get calendarId() {
    return D(this, Re), m(this, T);
  }
  get era() {
    return Xt(this, "era");
  }
  get eraYear() {
    return Xt(this, "eraYear");
  }
  get daysInMonth() {
    return Xt(this, "daysInMonth");
  }
  get daysInYear() {
    return Xt(this, "daysInYear");
  }
  get monthsInYear() {
    return Xt(this, "monthsInYear");
  }
  get inLeapYear() {
    return Xt(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, Re), !fe(e)) throw new TypeError("invalid argument");
    gr(e);
    const r = m(this, T);
    let o = tt(r, m(this, z), "year-month");
    return o = Sn(r, o, gt(r, e, ["year", "month", "monthCode"], [], "partial")), rr(Wr(r, o, J($(n))), r);
  }
  add(e, n = void 0) {
    return D(this, Re), vs("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, Re), vs("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, Re), us("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, Re), us("since", this, e, n);
  }
  equals(e) {
    D(this, Re);
    const n = Rr(e);
    return Ft(m(this, z), m(n, z)) === 0 && At(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, Re), ns(this, oo($(e)));
  }
  toJSON() {
    return D(this, Re), ns(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, Re), new Ct(e, n).format(this);
  }
  valueOf() {
    kn("PlainYearMonth");
  }
  toPlainDate(e) {
    if (D(this, Re), !fe(e)) throw new TypeError("argument should be an object");
    const n = m(this, T);
    return Je(Dn(n, Sn(n, tt(n, m(this, z), "year-month"), gt(n, e, ["day"], [], [])), "constrain"), n);
  }
  static from(e, n = void 0) {
    return Rr(e, n);
  }
  static compare(e, n) {
    const r = Rr(e), o = Rr(n);
    return Ft(m(r, z), m(o, z));
  }
}
function Xt(t, e) {
  D(t, Re);
  const n = m(t, z);
  return so(t).isoToDate(n, { [e]: !0 })[e];
}
hn(ha, "Temporal.PlainYearMonth");
const tu = Ct.prototype.resolvedOptions;
class ma {
  constructor(e, n, r = "iso8601") {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    const o = Yo(e);
    let i = Ce(n);
    const { tzName: a, offsetMinutes: s } = bn(i);
    if (s === void 0) {
      const c = Io(a);
      if (!c) throw new RangeError(`unknown time zone ${a}`);
      i = c.identifier;
    } else i = Bi(s);
    bc(this, o, i, rt(r === void 0 ? "iso8601" : Ce(r)));
  }
  get calendarId() {
    return D(this, K), m(this, T);
  }
  get timeZoneId() {
    return D(this, K), m(this, re);
  }
  get year() {
    return qe(this, "year");
  }
  get month() {
    return qe(this, "month");
  }
  get monthCode() {
    return qe(this, "monthCode");
  }
  get day() {
    return qe(this, "day");
  }
  get hour() {
    return Bn(this, "hour");
  }
  get minute() {
    return Bn(this, "minute");
  }
  get second() {
    return Bn(this, "second");
  }
  get millisecond() {
    return Bn(this, "millisecond");
  }
  get microsecond() {
    return Bn(this, "microsecond");
  }
  get nanosecond() {
    return Bn(this, "nanosecond");
  }
  get era() {
    return qe(this, "era");
  }
  get eraYear() {
    return qe(this, "eraYear");
  }
  get epochMilliseconds() {
    return D(this, K), _t(m(this, Y), "floor");
  }
  get epochNanoseconds() {
    return D(this, K), Sc(m(this, Y));
  }
  get dayOfWeek() {
    return qe(this, "dayOfWeek");
  }
  get dayOfYear() {
    return qe(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = qe(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = qe(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get hoursInDay() {
    D(this, K);
    const e = m(this, re), n = Ot(this).isoDate, r = lt(n.year, n.month, n.day + 1), o = fn(e, n), i = fn(e, r);
    return zr(G.fromEpochNsDiff(i, o), "hour");
  }
  get daysInWeek() {
    return qe(this, "daysInWeek");
  }
  get daysInMonth() {
    return qe(this, "daysInMonth");
  }
  get daysInYear() {
    return qe(this, "daysInYear");
  }
  get monthsInYear() {
    return qe(this, "monthsInYear");
  }
  get inLeapYear() {
    return qe(this, "inLeapYear");
  }
  get offset() {
    return D(this, K), Ii(tn(m(this, re), m(this, Y)));
  }
  get offsetNanoseconds() {
    return D(this, K), tn(m(this, re), m(this, Y));
  }
  with(e, n = void 0) {
    if (D(this, K), !fe(e)) throw new TypeError("invalid zoned-date-time-like");
    gr(e);
    const r = m(this, T), o = m(this, re), i = tn(o, m(this, Y)), a = Ot(this);
    let s = { ...tt(r, a.isoDate), ...a.time, offset: Ii(i) };
    s = Sn(r, s, gt(r, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset"], "partial"));
    const c = $(n), l = Yr(c), d = Do(c, "prefer"), u = co(r, s, J(c)), f = vr(s.offset);
    return Le(Oo(u.isoDate, u.time, "option", f, o, l, d, !1), o, r);
  }
  withPlainTime(e = void 0) {
    D(this, K);
    const n = m(this, re), r = m(this, T), o = Ot(this).isoDate;
    let i;
    return i = e === void 0 ? fn(n, o) : Pe(n, te(o, m(yn(e), me)), "compatible"), Le(i, n, r);
  }
  withTimeZone(e) {
    D(this, K);
    const n = et(e);
    return Le(m(this, Y), n, m(this, T));
  }
  withCalendar(e) {
    D(this, K);
    const n = uo(e);
    return Le(m(this, Y), m(this, re), n);
  }
  add(e, n = void 0) {
    return D(this, K), ws("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, K), ws("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, K), hs("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, K), hs("since", this, e, n);
  }
  round(e) {
    if (D(this, K), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Un("smallestUnit", e) : $(e), r = pr(n), o = Rt(n, "halfExpand"), i = ct(n, "smallestUnit", "time", dn, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    if (yr(r, a, a === 1), i === "nanosecond" && r === 1) return Le(m(this, Y), m(this, re), m(this, T));
    const s = m(this, re), c = m(this, Y), l = Ot(this);
    let d;
    if (i === "day") {
      const u = l.isoDate, f = lt(u.year, u.month, u.day + 1), g = fn(s, u), y = fn(s, f), w = h.subtract(y, g);
      d = G.fromEpochNsDiff(c, g).round(w, o).addToEpochNs(g);
    } else {
      const u = Ui(l, r, i, o), f = tn(s, c);
      d = Oo(u.isoDate, u.time, "option", f, s, "compatible", "prefer", !1);
    }
    return Le(d, s, m(this, T));
  }
  equals(e) {
    D(this, K);
    const n = Or(e), r = m(this, Y), o = m(n, Y);
    return !!h.equal(h.BigInt(r), h.BigInt(o)) && !!xc(m(this, re), m(n, re)) && At(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    D(this, K);
    const n = $(e), r = oo(n), o = io(n), i = (function(f) {
      return on(f, "offset", ["auto", "never"], "auto");
    })(n), a = Rt(n, "trunc"), s = ct(n, "smallestUnit", "time", void 0);
    if (s === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const c = (function(f) {
      return on(f, "timeZoneName", ["auto", "never", "critical"], "auto");
    })(n), { precision: l, unit: d, increment: u } = ao(s, o);
    return rs(this, l, r, c, i, { unit: d, increment: u, roundingMode: a });
  }
  toLocaleString(e = void 0, n = void 0) {
    D(this, K);
    const r = $(n), o = /* @__PURE__ */ Object.create(null);
    if ((function(c, l, d, u) {
      if (l == null) return;
      const f = Reflect.ownKeys(l);
      for (let g = 0; g < f.length; g++) {
        const y = f[g];
        if (!d.some(((w) => Object.is(w, y))) && Object.prototype.propertyIsEnumerable.call(l, y)) {
          const w = l[y];
          c[y] = w;
        }
      }
    })(o, r, ["timeZone"]), r.timeZone !== void 0) throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");
    if (o.year === void 0 && o.month === void 0 && o.day === void 0 && o.era === void 0 && o.weekday === void 0 && o.dateStyle === void 0 && o.hour === void 0 && o.minute === void 0 && o.second === void 0 && o.fractionalSecondDigits === void 0 && o.timeStyle === void 0 && o.dayPeriod === void 0 && o.timeZoneName === void 0 && (o.timeZoneName = "short"), o.timeZone = m(this, re), os(o.timeZone)) throw new RangeError("toLocaleString does not currently support offset time zones");
    const i = new Ct(e, o), a = tu.call(i).calendar, s = m(this, T);
    if (s !== "iso8601" && a !== "iso8601" && !At(a, s)) throw new RangeError(`cannot format ZonedDateTime with calendar ${s} in locale with calendar ${a}`);
    return i.format(St(m(this, Y)));
  }
  toJSON() {
    return D(this, K), rs(this, "auto");
  }
  valueOf() {
    kn("ZonedDateTime");
  }
  startOfDay() {
    D(this, K);
    const e = m(this, re);
    return Le(fn(e, Ot(this).isoDate), e, m(this, T));
  }
  getTimeZoneTransition(e) {
    D(this, K);
    const n = m(this, re);
    if (e === void 0) throw new TypeError("options parameter is required");
    const r = on(typeof e == "string" ? Un("direction", e) : $(e), "direction", ["next", "previous"], dn);
    if (r === void 0) throw new TypeError("direction option is required");
    if (os(n) || n === "UTC") return null;
    const o = m(this, Y), i = r === "next" ? ea(n, o) : Si(n, o);
    return i === null ? null : Le(i, n, m(this, T));
  }
  toInstant() {
    return D(this, K), St(m(this, Y));
  }
  toPlainDate() {
    return D(this, K), Je(Ot(this).isoDate, m(this, T));
  }
  toPlainTime() {
    return D(this, K), en(Ot(this).time);
  }
  toPlainDateTime() {
    return D(this, K), bt(Ot(this), m(this, T));
  }
  static from(e, n = void 0) {
    return Or(e, n);
  }
  static compare(e, n) {
    const r = Or(e), o = Or(n), i = m(r, Y), a = m(o, Y);
    return h.lessThan(h.BigInt(i), h.BigInt(a)) ? -1 : h.greaterThan(h.BigInt(i), h.BigInt(a)) ? 1 : 0;
  }
}
function Ot(t) {
  return Tt(m(t, re), m(t, Y));
}
function qe(t, e) {
  D(t, K);
  const n = Ot(t).isoDate;
  return so(t).isoToDate(n, { [e]: !0 })[e];
}
function Bn(t, e) {
  return D(t, K), Ot(t).time[e];
}
hn(ma, "Temporal.ZonedDateTime");
var Wt = Object.freeze({ __proto__: null, Duration: hr, Instant: ca, Now: Kc, PlainDate: la, PlainDateTime: da, PlainMonthDay: ua, PlainTime: yo, PlainYearMonth: ha, ZonedDateTime: ma });
const nu = [ca, la, da, hr, ua, yo, ha, ma];
for (const t of nu) {
  const e = Object.getOwnPropertyDescriptor(t, "prototype");
  (e.configurable || e.enumerable || e.writable) && (e.configurable = !1, e.enumerable = !1, e.writable = !1, Object.defineProperty(t, "prototype", e));
}
const Jr = (t) => Wt.PlainDate.from(t), fa = (t) => t.subtract({ days: t.dayOfWeek - 1 }), ye = (t, e) => t.add({ days: e }), ae = (t) => t.toString();
function zt(t, e) {
  try {
    return e.until(Jr(t), { largestUnit: "day" }).days;
  } catch {
    return NaN;
  }
}
function Gc() {
  return /* @__PURE__ */ p(
    qo,
    {
      style: { color: "var(--cc-calendar-color)" },
      size: 13,
      "aria-hidden": "true"
    }
  );
}
function ru({
  items: t,
  base: e,
  today: n,
  registerButton: r,
  selectedId: o,
  onSelect: i
}) {
  const a = [...new Set(t.map((l) => l.day))].sort((l, d) => l - d), s = (l) => {
    const d = ye(e, l);
    return `${d.year}-${d.month}`;
  }, c = new Set(a.map(s)).size > 1;
  return /* @__PURE__ */ p("div", { className: "cc-agenda", children: a.map((l, d) => {
    const u = ye(e, l), f = c && (d === 0 || s(a[d - 1]) !== s(l)), g = t.filter((y) => y.day === l).sort((y, w) => y.start - w.start);
    return g.length ? /* @__PURE__ */ E(kl, { children: [
      f && /* @__PURE__ */ p("h2", { className: "cc-agenda-month", children: It(u, { year: "numeric", month: "long" }) }),
      /* @__PURE__ */ E("section", { children: [
        /* @__PURE__ */ E("h3", { children: [
          It(u, {
            month: "short",
            day: "numeric",
            weekday: "short"
          }),
          ae(u) === ae(n) && /* @__PURE__ */ p(Ki, { variant: "aim", children: v("common.today") })
        ] }),
        g.map((y) => /* @__PURE__ */ E(
          To,
          {
            eventId: y.id,
            registerButton: r,
            selected: o === y.id,
            style: Fr(y.calendarColor),
            className: "cc-agenda-item cc-event",
            onClick: () => i(y),
            children: [
              /* @__PURE__ */ p("span", { className: "cc-agenda-time", children: wn(y) }),
              /* @__PURE__ */ E("span", { className: "cc-agenda-title", children: [
                /* @__PURE__ */ p(Gc, {}),
                y.title
              ] }),
              /* @__PURE__ */ p("span", { className: "cc-agenda-source", children: ko(y) }),
              jr(y) && /* @__PURE__ */ p("span", { className: "cc-agenda-delivery", children: jr(y) }),
              /* @__PURE__ */ p(js, { size: 14 })
            ]
          },
          y.id
        ))
      ] })
    ] }, l) : null;
  }) });
}
function oi(t) {
  return /* @__PURE__ */ p("select", { ...t, className: "cc-native-control focus-ring" });
}
function ou(t) {
  return /* @__PURE__ */ p("textarea", { ...t, className: "cc-native-control focus-ring" });
}
function ga({
  children: t,
  ...e
}) {
  return /* @__PURE__ */ E("label", { className: "cc-checkbox", children: [
    /* @__PURE__ */ p("input", { ...e, type: "checkbox" }),
    t
  ] });
}
function Vc({
  label: t,
  align: e = "start",
  trigger: n,
  children: r
}) {
  const [o, i] = L(!1), a = le(null), s = jo(), c = () => {
    var l, d;
    i(!1), (d = (l = a.current) == null ? void 0 : l.querySelector("button")) == null || d.focus();
  };
  return Ye(() => {
    if (!o) return;
    const l = (u) => {
      var f;
      (f = a.current) != null && f.contains(u.target) || i(!1);
    }, d = (u) => {
      u.key === "Escape" && !u.defaultPrevented && (u.preventDefault(), u.stopPropagation(), c());
    };
    return document.addEventListener("pointerdown", l), document.addEventListener("focusin", l), document.addEventListener("keydown", d, !0), () => {
      document.removeEventListener("pointerdown", l), document.removeEventListener("focusin", l), document.removeEventListener("keydown", d, !0);
    };
  }, [o]), /* @__PURE__ */ E("div", { ref: a, className: "cc-popover", children: [
    n({
      "aria-expanded": o,
      "aria-controls": s,
      onClick: () => i((l) => !l)
    }),
    o && /* @__PURE__ */ p(
      "div",
      {
        id: s,
        role: "group",
        "aria-label": t,
        className: `cc-popover-panel cc-popover-${e}`,
        children: r(c)
      }
    )
  ] });
}
function iu({
  date: t,
  label: e,
  onChange: n
}) {
  const [r, o] = L(ae(t));
  return Ye(() => o(ae(t)), [t]), /* @__PURE__ */ p(
    Vc,
    {
      label: v("calendar.chooseDate"),
      trigger: (i) => /* @__PURE__ */ E(
        "button",
        {
          type: "button",
          className: "cc-date-trigger",
          "aria-label": v("calendar.chooseDate"),
          ...i,
          children: [
            e,
            /* @__PURE__ */ p(As, { size: 14, "aria-hidden": "true" })
          ]
        }
      ),
      children: (i) => /* @__PURE__ */ E(
        "form",
        {
          onSubmit: (a) => {
            a.preventDefault(), n(Jr(r)), i();
          },
          children: [
            /* @__PURE__ */ E("label", { className: "cc-field", children: [
              v("calendar.chooseDate"),
              /* @__PURE__ */ p(
                Fo,
                {
                  type: "date",
                  min: "0001-01-01",
                  max: "9999-12-31",
                  required: !0,
                  value: r,
                  onChange: (a) => o(a.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ p(U, { type: "submit", children: v("calendar.goToDate") })
          ]
        }
      )
    }
  );
}
function au({
  range: t,
  date: e,
  onDate: n,
  onPrevious: r,
  onNext: o,
  onReset: i,
  showEvents: a,
  view: s,
  layout: c,
  onLayout: l,
  narrow: d,
  onView: u,
  onToggle: f,
  searchOpen: g,
  onSearch: y
}) {
  const w = jo(), x = v(s === "day" ? "common.day" : s === "month" ? "common.periodMonth" : s === "year" ? "common.periodYear" : "common.week");
  return /* @__PURE__ */ E("div", { className: "cc-toolbar", children: [
    /* @__PURE__ */ E("div", { className: "cc-date-nav", children: [
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(U, { "aria-label": v("common.previous", { period: x }), onClick: r, children: /* @__PURE__ */ p(Zl, { size: 16 }) }) }),
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(U, { "aria-label": v("common.next", { period: x }), onClick: o, children: /* @__PURE__ */ p(js, { size: 16 }) }) }),
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(U, { onClick: i, children: v("common.today") }) }),
      /* @__PURE__ */ p(iu, { date: e, label: t, onChange: n })
    ] }),
    /* @__PURE__ */ E("div", { className: "cc-toolbar-actions", children: [
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(
        U,
        {
          "aria-label": v("common.searchEvents"),
          "aria-expanded": g,
          onClick: y,
          children: /* @__PURE__ */ p(Kl, { size: 15 })
        }
      ) }),
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ E(
        oi,
        {
          style: { width: "auto" },
          "aria-label": v("common.displayPeriod"),
          value: s,
          onChange: (b) => u(b.target.value),
          children: [
            /* @__PURE__ */ p("option", { value: "day", children: v("common.viewDay") }),
            /* @__PURE__ */ p("option", { value: "week", children: v("common.viewWeek") }),
            /* @__PURE__ */ p("option", { value: "month", children: v("common.viewMonth") }),
            /* @__PURE__ */ p("option", { value: "year", children: v("common.viewYear") })
          ]
        }
      ) }),
      /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(
        zs,
        {
          ariaLabel: v("common.displayLayout"),
          layoutId: w,
          collapse: !1,
          value: c,
          onChange: l,
          segments: [
            {
              key: "calendar",
              label: v("common.calendarGrid"),
              disabled: d && s === "week"
            },
            { key: "list", label: v("common.list") }
          ]
        }
      ) }),
      /* @__PURE__ */ p(
        Vc,
        {
          label: v("common.itemsToDisplay"),
          align: "end",
          trigger: (b) => /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ E(U, { ...b, children: [
            /* @__PURE__ */ p(Vl, { size: 14 }),
            v("common.show"),
            /* @__PURE__ */ p(As, { size: 13 })
          ] }) }),
          children: () => /* @__PURE__ */ E(ln, { children: [
            /* @__PURE__ */ p("h3", { children: v("common.itemsToDisplay") }),
            /* @__PURE__ */ E(ga, { checked: a, onChange: f, children: [
              /* @__PURE__ */ p(qo, { size: 14 }),
              v("common.eventsAndDrafts")
            ] })
          ] })
        }
      )
    ] })
  ] });
}
function su({ item: t, onClose: e, actions: n }) {
  const r = le(null), o = Jr(t.interval.startDate), i = Jr(t.interval.endDate), a = (s) => It(s, {
    year: "numeric",
    month: "short",
    day: "numeric",
    weekday: "short"
  });
  return Ye(() => {
    var s;
    (s = r.current) == null || s.focus();
  }, [t.id]), /* @__PURE__ */ E(
    "aside",
    {
      style: Fr(t.calendarColor),
      className: "cc-detail",
      "aria-label": v("common.selectedEventDetails"),
      children: [
        /* @__PURE__ */ E("div", { className: "cc-detail-top", children: [
          /* @__PURE__ */ E("span", { className: "cc-kind-label cc-event", children: [
            /* @__PURE__ */ p(Gc, {}),
            v(t.storage === "draft" ? "common.draftForReview" : "common.event")
          ] }),
          /* @__PURE__ */ p(U, { "aria-label": v("common.closeDetails"), onClick: e, children: /* @__PURE__ */ p(Xl, { size: 17 }) })
        ] }),
        /* @__PURE__ */ p("h2", { ref: r, tabIndex: -1, children: t.title }),
        t.description && /* @__PURE__ */ p("p", { className: "cc-description", children: t.description }),
        /* @__PURE__ */ E("dl", { children: [
          /* @__PURE__ */ E("dt", { children: [
            /* @__PURE__ */ p(qo, { size: 14 }),
            v("common.date")
          ] }),
          /* @__PURE__ */ E("dd", { children: [
            a(o),
            !o.equals(i) && ` – ${a(i)}`
          ] }),
          /* @__PURE__ */ E("dt", { children: [
            /* @__PURE__ */ p(Hl, { size: 14 }),
            v("common.time")
          ] }),
          /* @__PURE__ */ p("dd", { children: wn({ ...t, timeLabels: t.interval.timeLabels }) }),
          ko(t) && /* @__PURE__ */ E(ln, { children: [
            /* @__PURE__ */ p("dt", { children: v(t.calendarLocation ? "common.calendar" : "common.source") }),
            /* @__PURE__ */ p("dd", { children: ko(t) })
          ] }),
          Ci(t.deliveryState) && /* @__PURE__ */ E(ln, { children: [
            /* @__PURE__ */ p("dt", { children: v("delivery.statusLabel") }),
            /* @__PURE__ */ p("dd", { children: Ci(t.deliveryState) })
          ] })
        ] }),
        n,
        t.storage === "external" && /* @__PURE__ */ p("p", { className: "cc-detail-bottom", children: v("details.externalEditHint") })
      ]
    }
  );
}
function cu(t) {
  return new Set(t.map((e) => e.occurrenceKey)).size;
}
function lu(t, e, n) {
  const r = /* @__PURE__ */ new Set(), o = Array.from({ length: 12 }, () => /* @__PURE__ */ new Set());
  for (const i of t) {
    const a = ye(e, i.day);
    a.year === n && (r.add(ae(a)), o[a.month - 1].add(i.occurrenceKey));
  }
  return { occupied: r, monthlyCounts: o.map((i) => i.size) };
}
function pa({
  day: t,
  today: e = !1,
  size: n = "regular",
  className: r = ""
}) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: `cc-date-badge cc-date-badge-${n}${e ? " cc-date-badge-today" : ""}${r ? ` ${r}` : ""}`,
      children: t
    }
  );
}
function Xc(t) {
  return fa(t.with({ day: 1 }));
}
function Qc(t) {
  const e = Xc(t);
  return Array.from({ length: 42 }, (n, r) => ye(e, r));
}
function Cs(t, e, n) {
  return e === "day" ? ye(t, n) : e === "month" ? t.with({ day: 1 }).add({ months: n }) : e === "year" ? t.with({ day: 1 }).add({ years: n }) : ye(t, n * 7);
}
function Bc(t, e, n, r = "calendar") {
  let o, i;
  return e === "day" ? (o = t, i = ye(t, 1)) : e === "year" ? (o = t.with({ month: 1, day: 1 }), i = o.add({ years: 1 })) : e === "month" ? (o = r === "list" ? t.with({ day: 1 }) : Xc(t), i = r === "list" ? o.add({ months: 1 }) : ye(o, 42)) : (o = fa(t), i = ye(o, 7)), {
    first: zt(ae(o), n),
    end: zt(ae(i), n)
  };
}
function du({
  date: t,
  base: e,
  today: n,
  items: r,
  registerButton: o,
  selectedId: i,
  onSelect: a,
  onDay: s,
  onAdd: c
}) {
  const l = /* @__PURE__ */ new Map();
  for (const d of r) {
    const u = ae(ye(e, d.day));
    l.set(u, [...l.get(u) ?? [], d]);
  }
  return /* @__PURE__ */ E("div", { className: "cc-month-view", children: [
    /* @__PURE__ */ p("div", { className: "cc-month-weekdays", children: Ar().map((d) => /* @__PURE__ */ p("span", { children: d }, d)) }),
    /* @__PURE__ */ p("div", { className: "cc-month-grid", children: Qc(t).map((d) => {
      const u = ae(d), f = (l.get(u) ?? []).sort(
        (g, y) => +!!y.allDay - +!!g.allDay || g.start - y.start
      );
      return /* @__PURE__ */ E(
        "section",
        {
          "aria-label": u,
          onClick: (g) => {
            g.target === g.currentTarget && c(d);
          },
          className: `cc-month-cell ${d.month !== t.month ? "cc-outside-month" : ""}`,
          children: [
            /* @__PURE__ */ p(
              "button",
              {
                className: "cc-month-day",
                "aria-label": v("calendar.openDay", { date: u }),
                onClick: () => s(d),
                children: /* @__PURE__ */ p(pa, { day: d.day, today: u === ae(n) })
              }
            ),
            /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                className: "cc-month-add",
                "aria-label": v("calendar.addOnDate", { date: u }),
                onClick: () => c(d),
                children: /* @__PURE__ */ p(Fs, { size: 14 })
              }
            ),
            f.slice(0, 3).map((g) => {
              const y = jr(g);
              return /* @__PURE__ */ E(
                To,
                {
                  eventId: g.id,
                  registerButton: o,
                  selected: i === g.id,
                  style: Fr(g.calendarColor),
                  className: "cc-month-item cc-event",
                  "aria-label": [y, g.title, wn(g)].filter(Boolean).join(", "),
                  title: [y, g.title, wn(g)].filter(Boolean).join(" · "),
                  onClick: () => a(g),
                  children: [
                    y && /* @__PURE__ */ p("span", { className: "cc-event-status", children: y }),
                    /* @__PURE__ */ p("span", { className: "cc-month-item-time", children: g.allDay ? v("common.allDay") : wn(g).split("–")[0] }),
                    /* @__PURE__ */ p("span", { children: g.title })
                  ]
                },
                g.id
              );
            }),
            f.length > 3 && /* @__PURE__ */ p(
              "button",
              {
                className: "cc-month-more",
                onClick: () => s(d),
                "aria-label": v("calendar.dayOverflow", {
                  date: u,
                  count: f.length - 3
                }),
                children: v("common.moreEvents", { count: f.length - 3 })
              }
            )
          ]
        },
        u
      );
    }) })
  ] });
}
const uu = 120, hu = 2e3, ya = 3600 * 1e3;
function Jc(t) {
  return t.end || new Date(Date.parse(t.start) + ya).toISOString();
}
function el(t) {
  return t.split(/[\p{White_Space}\u001c-\u001f]+/u).filter(Boolean).join(" ");
}
function mu(t) {
  const e = el(t.title);
  return Array.from(e).length > uu ? "editor.titleTooLong" : Array.from(t.notes).length > hu ? "editor.notesTooLong" : null;
}
function ie(t, ...e) {
  return {
    key: t,
    values: e[0] ?? {}
  };
}
function ze(t) {
  if (!t) return "";
  if ("messages" in t) return t.messages.map(ze).join(" ");
  const e = Object.fromEntries(
    Object.entries(t.values).map(([n, r]) => [
      n,
      typeof r == "object" ? ze(r) : r
    ])
  );
  return v(
    t.key,
    e
  );
}
class sn extends Error {
  constructor(n) {
    super("Calendar operation failed");
    Mn(this, "notice");
    this.notice = n;
  }
}
const ii = 6e4, tl = 60 * ii;
function jn(t, e) {
  return Wt.Instant.from(
    t instanceof Date ? t.toISOString() : t
  ).toZonedDateTimeISO(e);
}
function cn(t, e) {
  return jn(t, e).toPlainDateTime().toString({ smallestUnit: "minute" });
}
function yi(t, e) {
  return jn(t, e).toPlainDate();
}
const bo = /* @__PURE__ */ new Map();
function Fn(t, e) {
  const n = JSON.stringify([t, e]), r = bo.get(n);
  if (r) return r;
  const o = Wt.PlainDate.from(t), i = o.toZonedDateTime(e), a = o.add({ days: 1 }).toZonedDateTime(e), s = Object.freeze({
    date: t,
    zone: e,
    startMs: i.epochMilliseconds,
    endMs: a.epochMilliseconds,
    durationMinutes: (a.epochMilliseconds - i.epochMilliseconds) / ii,
    clockChanges: i.offset !== a.offset || i.hour !== 0 || i.minute !== 0 || a.epochMilliseconds - i.epochMilliseconds !== 24 * tl
  });
  return bo.size >= 800 && bo.clear(), bo.set(n, s), s;
}
function fu(t, e, n) {
  if (Wt.PlainDate.compare(t, e) >= 0)
    throw new sn(ie("common.checkTheDateRange"));
  return {
    start: new Date(Fn(t, n).startMs).toISOString(),
    end: new Date(Fn(e, n).startMs).toISOString()
  };
}
function gu(t, e) {
  const n = typeof t == "number" ? t : Wt.Instant.from(t).epochMilliseconds;
  return Math.max(0, Math.min(e.durationMinutes, (n - e.startMs) / ii));
}
function pu(t, e) {
  const n = Fn(t, e), r = [];
  for (let i = n.startMs; i < n.endMs; i += tl) {
    const a = jn(new Date(i), e);
    r.push({
      minute: (i - n.startMs) / ii,
      label: a.toPlainTime().toString({ smallestUnit: "minute" }),
      offset: a.offset
    });
  }
  const o = /* @__PURE__ */ new Map();
  for (const i of r) o.set(i.label, (o.get(i.label) || 0) + 1);
  return {
    ...n,
    ticks: r.map((i) => ({
      ...i,
      label: o.get(i.label) > 1 ? `${i.label} UTC${i.offset}` : i.label
    }))
  };
}
function Ds(t, e, n, r) {
  const o = jn(new Date(t), n), i = jn(new Date(e), n), a = o.offset !== i.offset, s = (c) => c.toPlainTime().toString({ smallestUnit: "minute" }) + (a ? ` UTC${c.offset}` : "");
  return {
    start: s(o),
    end: e === r ? "24:00" + (a ? ` UTC${i.offset}` : "") : s(i)
  };
}
function On(t, e) {
  const n = Wt.Instant.from(t).round({ smallestUnit: "second", roundingMode: "floor" }).toString();
  return { wall: cn(n, e), instant: n };
}
function Es(t, e) {
  return t.instant ? On(t.instant, e) : t;
}
function va(t, e) {
  try {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return [];
    const n = Wt.PlainDateTime.from(t, { overflow: "reject" }), r = ["earlier", "later"].map((o) => n.toZonedDateTime(e, { disambiguation: o })).filter((o) => o.toPlainDateTime().equals(n));
    return [
      ...new Map(
        r.map((o) => [
          o.epochMilliseconds,
          {
            instant: o.toString({
              timeZoneName: "never",
              calendarName: "never"
            }),
            offset: o.offset
          }
        ])
      ).values()
    ];
  } catch {
    return [];
  }
}
function qi(t, e) {
  const n = va(t, e);
  return { wall: t, instant: n.length === 1 ? n[0].instant : null };
}
function nl(t, e) {
  return t.instant ? jn(t.instant, e).offset : "";
}
function ks(t, e) {
  if (t.instant && cn(t.instant, e) === t.wall)
    return jn(t.instant, e).toString({
      timeZoneName: "never",
      calendarName: "never",
      smallestUnit: "second",
      roundingMode: "floor"
    });
  const n = va(t.wall, e);
  if (n.length === 1) return n[0].instant;
  throw new sn(
    ie(n.length > 1 ? "time.offsetRequired" : "time.invalid")
  );
}
function yu(t) {
  const e = t.toPlainDateTime({ hour: 10 }), n = e.add({ milliseconds: ya });
  return {
    start: e.toString({ smallestUnit: "minute" }),
    end: n.toString({ smallestUnit: "minute" })
  };
}
function vu(t, e, n) {
  const r = Fn(ae(t), e), o = Math.max(
    0,
    Math.min(r.durationMinutes - 15, Math.floor(n / 15) * 15)
  ), i = r.startMs + o * 6e4;
  return {
    date: t,
    times: {
      start: new Date(i).toISOString(),
      end: new Date(i + ya).toISOString()
    }
  };
}
function wu({
  timezone: t,
  searchQuery: e,
  onDay: n,
  onAdd: r,
  items: o,
  dates: i,
  referenceTime: a,
  isCurrentPeriod: s,
  registerButton: c,
  selectedId: l,
  onSelect: d
}) {
  const u = le(null), f = ae(i[0]), g = i.map(ae).join("|"), y = xo(
    () => g.split("|").map((b) => pu(b, t)),
    [g, t]
  ), w = y.some((b) => b.clockChanges), x = Math.max(...y.map((b) => b.durationMinutes));
  return Ye(() => {
    const b = u.current;
    if (!b) return;
    let k = !1;
    const C = () => {
      k || b.clientHeight <= 0 || b.scrollHeight <= b.clientHeight || (b.scrollTop = Vn(540), k = !0, M.disconnect());
    }, M = new ResizeObserver(C);
    M.observe(b);
    const _ = requestAnimationFrame(C);
    return () => {
      cancelAnimationFrame(_), M.disconnect();
    };
  }, [f]), /* @__PURE__ */ p(ln, { children: /* @__PURE__ */ E(
    "div",
    {
      className: "cc-time-scroll",
      ref: u,
      style: { "--cc-day-columns": i.length },
      children: [
        /* @__PURE__ */ E("div", { className: "cc-grid-head", children: [
          /* @__PURE__ */ p("div", { className: "cc-grid-corner", children: s && /* @__PURE__ */ E(ln, { children: [
            v("common.now"),
            /* @__PURE__ */ p("br", {}),
            cn(a.instant, t).slice(11)
          ] }) }),
          i.map((b, k) => /* @__PURE__ */ E(
            "button",
            {
              type: "button",
              className: "cc-day-heading",
              onClick: () => n(b),
              "aria-label": v("calendar.openDay", { date: It(b) }),
              children: [
                /* @__PURE__ */ p("span", { children: Ar()[b.dayOfWeek - 1] }),
                /* @__PURE__ */ p(
                  pa,
                  {
                    className: "cc-date-number",
                    day: b.day,
                    today: s && k === a.day
                  }
                )
              ]
            },
            ae(b)
          ))
        ] }),
        /* @__PURE__ */ E("div", { className: "cc-all-day", children: [
          /* @__PURE__ */ p("span", { children: v("common.allDay") }),
          i.map((b, k) => /* @__PURE__ */ p("div", { children: o.filter((C) => C.day === k && C.allDay).map((C) => /* @__PURE__ */ p(
            To,
            {
              eventId: C.id,
              registerButton: c,
              selected: l === C.id,
              className: "cc-all-day-event",
              style: Fr(C.calendarColor),
              onClick: () => d(C),
              children: C.title
            },
            C.id
          )) }, k))
        ] }, e),
        w && /* @__PURE__ */ p("p", { className: "cc-time-axis-note", children: v("calendar.clockChangeNotice") }),
        /* @__PURE__ */ E(
          "div",
          {
            className: "cc-time-grid",
            style: {
              "--cc-hour-height": `${Ur.hourHeightPx}px`,
              "--cc-day-height": `${Vn(x)}px`
            },
            children: [
              /* @__PURE__ */ p("div", { className: "cc-hour-labels", children: !w && y[0].ticks.map((b) => /* @__PURE__ */ p("span", { style: { top: Vn(b.minute) }, children: b.label }, b.minute)) }),
              i.map((b, k) => /* @__PURE__ */ E(
                "div",
                {
                  className: `cc-day-column ${b.dayOfWeek >= 6 ? "cc-weekend" : ""}`,
                  style: {
                    height: Vn(y[k].durationMinutes),
                    "--cc-clock-gutter": w ? "60px" : "0px"
                  },
                  tabIndex: 0,
                  role: "group",
                  onClick: (C) => {
                    if (C.target === C.currentTarget) {
                      const M = C.clientY - C.currentTarget.getBoundingClientRect().top;
                      r(
                        vu(b, t, M / Ur.hourHeightPx * 60)
                      );
                    }
                  },
                  onKeyDown: (C) => {
                    C.target === C.currentTarget && C.key === "Enter" && (C.preventDefault(), r({ date: b }));
                  },
                  "aria-label": v("calendar.dayLabel", {
                    month: b.month,
                    day: b.day,
                    weekday: Ar()[b.dayOfWeek - 1]
                  }),
                  children: [
                    w && y[k].ticks.map((C) => /* @__PURE__ */ p(
                      "span",
                      {
                        className: "cc-day-clock",
                        style: { top: Vn(C.minute) },
                        children: C.label.split(" ").map((M) => /* @__PURE__ */ p("span", { children: M }, M))
                      },
                      C.minute
                    )),
                    Ll(o.filter((C) => C.day === k)).map(
                      ({ item: C, lane: M, lanes: _, geometry: N }) => {
                        const O = jr(C), j = {
                          top: N.topPx,
                          "--cc-lane-width": `calc((100% - var(--cc-clock-gutter)) / ${_})`,
                          left: `calc(var(--cc-lane-width) * ${M} + var(--cc-lane-gap))`,
                          width: "calc(var(--cc-lane-width) - 2 * var(--cc-lane-gap))",
                          height: N.heightPx,
                          "--cc-span": `${N.durationMarkHeightPx}px`
                        };
                        return /* @__PURE__ */ E(
                          To,
                          {
                            eventId: C.id,
                            registerButton: c,
                            selected: l === C.id,
                            className: `cc-item cc-item-event ${N.compact ? "cc-item-event-short" : ""}`,
                            style: {
                              ...j,
                              ...Fr(C.calendarColor)
                            },
                            onClick: () => d(C),
                            "aria-label": `${O || v("common.event")} ${C.title}, ${wn(C)}`,
                            title: [O, C.title, wn(C)].filter(Boolean).join(" · "),
                            children: [
                              /* @__PURE__ */ p("span", { className: "cc-item-title", children: /* @__PURE__ */ p("span", { children: C.title }) }),
                              /* @__PURE__ */ E("span", { className: "cc-item-meta", children: [
                                O && /* @__PURE__ */ p("span", { className: "cc-event-status", children: O }),
                                /* @__PURE__ */ p("span", { className: "cc-item-time", children: wn(C) })
                              ] })
                            ]
                          },
                          C.id
                        );
                      }
                    ),
                    s && k === a.day && /* @__PURE__ */ p(
                      "div",
                      {
                        className: "cc-now-line",
                        style: {
                          top: Vn(
                            gu(a.instant, y[k])
                          )
                        }
                      }
                    )
                  ]
                },
                ae(b)
              ))
            ]
          }
        )
      ]
    }
  ) });
}
function bu({
  date: t,
  base: e,
  today: n,
  items: r,
  onMonth: o
}) {
  const { occupied: i, monthlyCounts: a } = lu(r, e, t.year);
  return /* @__PURE__ */ E("div", { className: "cc-year-view", children: [
    /* @__PURE__ */ p("p", { className: "cc-year-note", children: v("calendar.yearLegend") }),
    /* @__PURE__ */ p("div", { className: "cc-year-grid", children: Array.from({ length: 12 }, (s, c) => {
      const l = t.with({ month: c + 1, day: 1 }), d = a[c];
      return /* @__PURE__ */ E(
        "button",
        {
          className: "cc-year-month",
          "aria-label": v("calendar.monthSummary", {
            year: t.year,
            month: c + 1,
            count: d
          }),
          onClick: () => o(l),
          children: [
            /* @__PURE__ */ E("span", { className: "cc-year-month-heading", children: [
              /* @__PURE__ */ p("strong", { children: It(l, { month: "long" }) }),
              /* @__PURE__ */ p("small", { children: d ? v("calendar.eventCount", { count: d }) : "" })
            ] }),
            /* @__PURE__ */ E("span", { className: "cc-mini-grid", children: [
              Ar().map((u) => /* @__PURE__ */ p("span", { className: "cc-mini-weekday", children: u }, u)),
              Qc(l).map((u) => /* @__PURE__ */ p(
                pa,
                {
                  size: "mini",
                  day: u.month === c + 1 ? u.day : "",
                  today: u.month === c + 1 && ae(u) === ae(n),
                  className: u.month === c + 1 && i.has(ae(u)) ? "cc-occupied-day" : ""
                },
                ae(u)
              ))
            ] })
          ]
        },
        c
      );
    }) })
  ] });
}
function xu({
  timezone: t,
  items: e,
  weekStart: n,
  referenceTime: r,
  view: o,
  layout: i,
  onLayout: a,
  onView: s,
  loadError: c,
  onReload: l,
  eventActions: d,
  focusDate: u,
  onFocusDate: f,
  offset: g,
  jump: y,
  status: w,
  refreshing: x,
  onAdd: b
}) {
  const [k, C] = L(""), [M, _] = L(!1), { ref: N, width: O } = $l(), j = O > 0 && O < Sa.listBelowPx, [V, X] = L(!0), [Z, P] = L(null), B = le(/* @__PURE__ */ new Map()), H = yt((R, be) => {
    be ? B.current.set(R, be) : B.current.delete(R);
  }, []), oe = o === "day" ? [u] : Ar().map((R, be) => ye(n, g * 7 + be)), W = zt(ae(oe[0]), n), Q = j && o === "week" ? "list" : i, I = r.day >= W && r.day < W + oe.length, ee = Bc(u, o, n, Q), ge = e.filter(
    (R) => R.day >= ee.first && R.day < ee.end
  ), ve = k.trim().toLowerCase(), mn = (R) => V && (!ve || `${R.title} ${R.description} ${ko(R)} ${Ci(R.deliveryState)} ${jr(R)}`.toLowerCase().includes(ve)), Me = ge.filter(mn), xe = Me.map((R) => ({
    ...R,
    day: R.day - W
  })), we = Me.find((R) => R.id === Z), Ae = w === "ready" && ge.length > 0 && xe.length === 0, Kt = !xe.length && (w === "loading" || w === "partial" && Q === "list"), Tn = o === "day" ? It(u, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  }) : o === "year" ? It(u, { year: "numeric" }) : o === "month" ? It(u, { year: "numeric", month: "long" }) : `${It(oe[0])} – ${It(oe[6])}`;
  Ye(() => {
    y && (P(y.id), C(""), X(!0));
  }, [y]);
  const Gt = () => {
    var R;
    P(null), Z && ((R = B.current.get(Z)) == null || R.focus());
  };
  function Mt(R) {
    const be = e.find((_n) => _n.id === R.id);
    be && (be.day < ee.first || be.day >= ee.end) && f(ye(n, be.day)), P(R.id);
  }
  function pt(R) {
    f(R), P(null);
  }
  function F() {
    X((R) => !R), P(null);
  }
  function ne() {
    C(""), _(!1);
  }
  return Ye(() => {
    if (!we) return;
    const R = (be) => {
      be.key === "Escape" && !document.querySelector("dialog[open]") && Gt();
    };
    return document.addEventListener("keydown", R), () => document.removeEventListener("keydown", R);
  }, [we]), /* @__PURE__ */ p(ln, { children: /* @__PURE__ */ E("div", { className: "cc-content", ref: N, children: [
    /* @__PURE__ */ p(
      au,
      {
        range: Tn,
        date: u,
        onDate: pt,
        onPrevious: () => pt(Cs(u, o, -1)),
        onNext: () => pt(Cs(u, o, 1)),
        onReset: () => pt(ye(n, r.day)),
        view: o,
        layout: Q,
        onLayout: a,
        narrow: j,
        onView: s,
        showEvents: V,
        onToggle: F,
        searchOpen: M,
        onSearch: () => M ? ne() : _(!0)
      }
    ),
    M && /* @__PURE__ */ p("div", { className: "cc-search-row", children: /* @__PURE__ */ p(
      Us,
      {
        fieldMaxWidth: 430,
        field: /* @__PURE__ */ p(
          Fo,
          {
            autoFocus: !0,
            "aria-label": v("common.search"),
            placeholder: v("calendar.searchPlaceholder", {
              period: v(o === "day" ? "common.thisDay" : o === "year" ? "common.thisYear" : o === "month" ? "common.theDisplayedCalendar" : "common.thisWeek")
            }),
            value: k,
            onChange: (R) => C(R.target.value)
          }
        ),
        meta: w !== "ready" ? v("common.loading") : c && !Me.length ? null : v("calendar.eventCount", { count: cu(Me) }),
        action: /* @__PURE__ */ p(U, { onClick: ne, children: v("common.close") })
      }
    ) }),
    c,
    w === "partial" && Q === "calendar" && /* @__PURE__ */ p("div", { className: "cc-page-section-note", role: "status", children: v("common.loadingEvents") }),
    /* @__PURE__ */ E(
      "div",
      {
        className: `cc-workspace ${we ? "cc-has-detail" : ""} ${O >= Sa.dockDetailAbovePx ? "cc-detail-docked" : "cc-detail-overlay"}`,
        children: [
          /* @__PURE__ */ p("section", { className: "cc-main", "aria-label": v("common.calendarGrid"), children: Kt ? /* @__PURE__ */ E("div", { className: "cc-state-panel", role: "status", children: [
            /* @__PURE__ */ p("h3", { children: v("common.loadingEvents") }),
            /* @__PURE__ */ p("p", { children: v("calendar.loadingDescription") }),
            /* @__PURE__ */ p(U, { disabled: !0, children: v("common.loading") })
          ] }) : Q === "calendar" && o === "month" ? /* @__PURE__ */ p(
            du,
            {
              date: u,
              base: n,
              today: ye(n, r.day),
              items: Me,
              registerButton: H,
              selectedId: Z ?? void 0,
              onSelect: Mt,
              onAdd: (R) => b({ date: R }),
              onDay: (R) => {
                pt(R), s("day");
              }
            }
          ) : Q === "calendar" && o === "year" ? /* @__PURE__ */ p(
            bu,
            {
              date: u,
              base: n,
              today: ye(n, r.day),
              items: Me,
              onMonth: (R) => {
                pt(R), s("month");
              }
            }
          ) : Ae || !c && !xe.length && Q === "list" ? /* @__PURE__ */ E("div", { className: "cc-empty", children: [
            /* @__PURE__ */ p("div", { className: "cc-empty-icon", children: /* @__PURE__ */ p(qo, { size: 32 }) }),
            !c && /* @__PURE__ */ p("h3", { children: Ae ? v("calendar.noMatches") : e.length === 0 ? v("calendar.empty") : v("calendar.periodEmpty") }),
            /* @__PURE__ */ p("p", { children: Ae ? v("calendar.filtersHint") : e.length === 0 ? v("calendar.emptyDescription") : v("calendar.periodEmptyDescription") }),
            /* @__PURE__ */ E(
              U,
              {
                primary: !0,
                onClick: () => {
                  C(""), X(!0), Ae || b({ date: u });
                },
                children: [
                  v(Ae ? "common.resetSearchAndFilters" : "common.addEvent"),
                  /* @__PURE__ */ p(ql, { size: 14 })
                ]
              }
            ),
            /* @__PURE__ */ p(U, { disabled: x, onClick: l, children: v("common.reload") })
          ] }) : Q === "calendar" ? /* @__PURE__ */ p(
            wu,
            {
              timezone: t,
              searchQuery: ve,
              items: xe,
              dates: oe,
              referenceTime: {
                ...r,
                day: r.day - W
              },
              isCurrentPeriod: I,
              onAdd: b,
              onDay: (R) => {
                pt(R), s("day");
              },
              registerButton: H,
              selectedId: we == null ? void 0 : we.id,
              onSelect: Mt
            }
          ) : /* @__PURE__ */ p(
            ru,
            {
              items: Me,
              base: n,
              today: ye(n, r.day),
              registerButton: H,
              selectedId: we == null ? void 0 : we.id,
              onSelect: Mt
            }
          ) }),
          we && /* @__PURE__ */ p(
            su,
            {
              item: we,
              actions: d(we.id),
              onClose: Gt
            }
          )
        ]
      }
    )
  ] }) });
}
Yl(_l);
function rl() {
  return Tl(), Et();
}
function ol(t, e) {
  return (t == null ? void 0 : t.mode) === "provider" ? v(
    e === "apple" ? "delivery.confirmOnMac" : "delivery.confirmInProvider"
  ) : v("common.saveToThisCalendar");
}
const Cu = (t) => v(
  (t == null ? void 0 : t.mode) === "provider" ? "delivery.providerPending" : "common.checkingTheSaveResult"
);
function il(t) {
  if (t === "helper_missing") return "errors.helperMissing";
  if (t === "helper_outdated") return "errors.helperOutdated";
}
function Du(t, e) {
  switch (t) {
    case "ready":
      return "";
    case "needs_authorization":
      return v("connections.permissionRequired");
    case "denied":
      return v("connections.permissionDenied");
    case "unsupported":
      return v("connections.unsupported");
    case "unavailable":
      return v(il(e) ?? "connections.unavailable");
  }
}
function Zi(t) {
  return (t == null ? void 0 : t.kind) === "custom" ? t.text : v(
    (t == null ? void 0 : t.kind) === "system" && t.key === "appleLocal" ? "connections.appleLocal" : "common.externalCalendar"
  );
}
const Ts = {
  stale_event: "errors.staleEvent",
  request_conflict: "errors.requestConflict",
  timezone_changed: "editor.timezoneChanged",
  action_unavailable: "errors.actionUnavailable",
  operation_changed: "errors.operationChanged",
  storage_unavailable: "errors.storageUnavailable",
  delivery_unavailable: "errors.deliveryUnavailable",
  invalid_request: "editor.invalidFields",
  invalid_date: "time.invalid",
  invalid_range: "common.checkTheDateRange",
  invalid_action: "errors.requestFailed",
  authorization_required: "connections.permissionRequired",
  capability_unavailable: "connections.permissionRequired",
  read_only: "errors.readOnly",
  calendar_missing: "errors.calendarMissing",
  connection_missing: "errors.connectionMissing",
  connection_changed: "errors.connectionChanged",
  outcome_unknown: "delivery.unknown",
  event_changed: "delivery.eventChanged",
  helper_timeout: "errors.helperTimeout",
  helper_unavailable: "errors.helperUnavailable",
  unsupported_platform: "connections.unsupported",
  app_disabled: "errors.appDisabled",
  provider_contract: "errors.providerResponse",
  provider_error: "errors.providerResponse",
  item_unavailable: "errors.itemUnavailable"
};
function Hi(t) {
  return t !== null && typeof t == "object" ? t : void 0;
}
function Oe(t) {
  if (t instanceof sn) return t.notice;
  let e = Hi(t);
  const n = e == null ? void 0 : e.status;
  if (typeof (e == null ? void 0 : e.body) == "string")
    try {
      e = Hi(JSON.parse(e.body));
    } catch {
      e = void 0;
    }
  if ((e == null ? void 0 : e.code) === "events_truncated")
    return typeof e.limit == "number" && Number.isSafeInteger(e.limit) && e.limit > 0 ? ie("errors.eventsTruncated", { count: e.limit }) : ie("errors.eventsIncomplete");
  const r = typeof (e == null ? void 0 : e.code) == "string" ? e.code : "", o = il(r);
  return o ? ie(o) : Object.hasOwn(Ts, r) ? ie(Ts[r]) : ie(n === 401 || n === 403 ? "errors.ownerRequired" : n === 503 ? "errors.storageUnavailable" : "errors.requestFailed");
}
function _s(t) {
  return t.length ? {
    messages: t.map((e) => {
      const n = Hi(e);
      return typeof (n == null ? void 0 : n.itemId) == "string" ? ie("errors.recordUnavailable", { id: n.itemId }) : Oe(e);
    })
  } : null;
}
function Eu(...t) {
  const e = /* @__PURE__ */ new Set();
  return t.flatMap((r) => r ? "messages" in r ? r.messages : [r] : []).filter((r) => {
    if (!("key" in r) || r.key !== "errors.recordUnavailable")
      return !0;
    const o = r.values.id;
    return typeof o != "string" ? !0 : e.has(o) ? !1 : (e.add(o), !0);
  }).map(ze).join(" ");
}
const se = (t) => t !== null && typeof t == "object" && !Array.isArray(t), Ue = (t) => typeof t == "string", st = (t) => t == null || Ue(t), mr = (t, ...e) => e.every((n) => Ue(t[n])), qn = (t, e) => Array.isArray(t) && t.every(e), fr = (t, e) => typeof t == "string" && e.includes(t), ku = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
function Uo(t) {
  if (!Ue(t)) return !1;
  try {
    return Wt.Instant.from(t), !0;
  } catch {
    return !1;
  }
}
function Ms(t) {
  if (!Ue(t)) return !1;
  try {
    return Wt.PlainDate.from(t), !0;
  } catch {
    return !1;
  }
}
function al(t) {
  if (!Ue(t)) return !1;
  try {
    return Wt.Instant.fromEpochMilliseconds(0).toZonedDateTimeISO(t), !0;
  } catch {
    return !1;
  }
}
const Wi = (t) => se(t) && mr(t, "connectionId", "calendarId"), wa = (t) => se(t) && (t.kind === "system" && Ue(t.key) || t.kind === "custom" && Ue(t.text)), sl = (t) => t == null || se(t) && fr(t.mode, ["app", "provider"]);
function cl(t) {
  return se(t) && Ue(t.id) && fr(t.state, [
    "prepared",
    "awaiting_confirmation",
    "confirmed",
    "cancelled",
    "failed",
    "unknown"
  ]) && sl(t.confirmation) && (t.connectionName == null || wa(t.connectionName)) && st(t.calendarTitle) && st(t.sourceTitle) && st(t.calendarColor) && st(t.provider) && st(t.verifiedAt) && (t.verification == null || se(t.verification) && Ue(t.verification.state));
}
function Ao(t) {
  return se(t) && mr(t, "id", "title", "reason") && ku(t.revision) && Uo(t.start) && (t.end == null || Uo(t.end)) && st(t.notes) && st(t.deletedAt) && fr(t.status, ["proposed", "confirmed", "dismissed"]) && fr(t.source, ["manual", "proactive", "direct"]) && Wi(t.destination) && qn(t.actions, Ue) && se(t.origin) && Ue(t.origin.sessionKey) && (t.externalRef == null || Wi(t.externalRef) && se(t.externalRef) && Ue(t.externalRef.eventId)) && (t.delivery == null || cl(t.delivery) || se(t.delivery) && t.delivery.state === "unavailable");
}
function Tu(t) {
  return se(t) && mr(
    t,
    "eventId",
    "calendarId",
    "title",
    "calendarTitle",
    "sourceTitle",
    "notes"
  ) && Uo(t.start) && Uo(t.end) && typeof t.allDay == "boolean" && (!t.allDay || Ms(t.startDate) && Ms(t.endDate)) && st(t.itemId) && (t.origin == null || se(t.origin) && Ue(t.origin.sessionKey)) && st(t.connectionId) && st(t.calendarColor) && (t.connectionName == null || wa(t.connectionName));
}
function _u(t) {
  return se(t) && mr(t, "id", "provider") && st(t.code) && wa(t.displayName) && fr(t.state, [
    "ready",
    "needs_authorization",
    "denied",
    "unsupported",
    "unavailable"
  ]) && se(t.capabilities) && typeof t.capabilities.read == "boolean" && typeof t.capabilities.create == "boolean" && sl(t.confirmation) && qn(t.selectedCalendarIds, Ue) && qn(
    t.calendars,
    (e) => se(e) && mr(e, "id", "title", "sourceTitle") && typeof e.writable == "boolean" && st(e.color)
  );
}
function Gn(t, e) {
  if (!e) throw new sn(ie("errors.invalidResponse"));
  return t;
}
function Mu(t) {
  return Gn(t, se(t) && al(t.timezone));
}
function Ns(t) {
  return Gn(
    t,
    se(t) && se(t.settings) && typeof t.settings.suggestionsEnabled == "boolean" && al(t.settings.timezone) && qn(t.settings.sessionKeys, Ue) && se(t.hook) && fr(t.hook.status, ["ready", "unconfigured", "blocked", "unknown"]) && st(t.hook.command) && st(t.hook.executionStatus) && qn(
      t.chats,
      (e) => se(e) && mr(e, "sessionKey", "title")
    )
  );
}
function Nu(t) {
  if (!se(t) || !Array.isArray(t.items) || !Array.isArray(t.errors))
    throw new sn(ie("errors.invalidResponse"));
  if (t.items.every(Ao)) return t;
  const e = [], n = [...t.errors];
  for (const r of t.items) {
    if (Ao(r)) {
      e.push(r);
      continue;
    }
    const o = se(r) && Ue(r.id) ? r.id : void 0;
    n.push({ code: "item_unavailable", itemId: o });
  }
  return { items: e, errors: n };
}
function Ru(t) {
  return Gn(
    t,
    se(t) && qn(t.events, Tu) && Array.isArray(t.errors)
  );
}
function Ou(t) {
  return Gn(t, se(t) && qn(t.connections, _u));
}
function $u(t) {
  return Gn(
    t,
    se(t) && se(t.preferences) && typeof t.preferences.showCrew == "boolean" && Wi(t.preferences.defaultDestination)
  );
}
function Zn(t) {
  return Gn(t, se(t) && Ao(t.item));
}
function vi(t) {
  return Gn(
    t,
    se(t) && Ao(t.item) && cl(t.operation)
  );
}
function Rs(t, e, n) {
  var a, s, c, l;
  const r = t.findIndex((d) => d.id === e.id);
  if (r < 0) return [e, ...t];
  const o = t[r];
  if (e.revision < o.revision) return t;
  if (e.revision === o.revision) {
    if (o.externalRef) return t;
    const d = !!e.delivery && !o.delivery, u = (n == null ? void 0 : n.revision) === o.revision && JSON.stringify(n.delivery) === JSON.stringify(o.delivery), f = (((a = o.delivery) == null ? void 0 : a.state) === "awaiting_confirmation" || ((s = o.delivery) == null ? void 0 : s.state) === "unknown") && (((c = e.delivery) == null ? void 0 : c.state) === "cancelled" || ((l = e.delivery) == null ? void 0 : l.state) === "failed") && o.delivery.id === e.delivery.id;
    if (!(d || !!e.externalRef || u || f)) return t;
  }
  const i = t.slice();
  return i[r] = e, i;
}
const ll = {
  connectionId: "crew",
  calendarId: "default"
}, _e = (t, e) => t.actions.includes(e), Os = [];
function Iu(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { id: n, externalRef: r } of t) {
    if (!r) continue;
    const { connectionId: o, calendarId: i, eventId: a } = r;
    e.add(JSON.stringify([n, o, i, a]));
  }
  return e;
}
function Lu(t, e, n, r) {
  const o = le(qt()), { name: i } = Zt(), a = `/api/apps/${i}`, [s, c] = L([]), [l, d] = L(null), [u, f] = L(null), [g, y] = L(null), [w, x] = L(null), [b, k] = L(!0), [C, M] = L("idle"), [_, N] = L(0), O = le(!1), j = le(/* @__PURE__ */ new Set()), [V, X] = L({
    defaultDestination: ll,
    showCrew: !0
  }), [Z, P] = L("loading"), B = le(0), H = le(0), oe = le(0), W = le(0), Q = le(null), I = yt((F) => {
    const ne = Q.current;
    ne && (ne.delete(F), !(ne.size > 0) && (Q.current = null, M("events")));
  }, []), ee = le(0), ge = yt(async () => {
    var ne;
    const F = ++ee.current;
    (ne = Q.current) == null || ne.add("timezone");
    try {
      return await n();
    } catch (R) {
      throw F === ee.current && Q.current && r(Oe(R), "error"), R;
    } finally {
      F === ee.current && I("timezone");
    }
  }, [n, I, r]);
  Ye(() => {
    const F = () => void ge().catch(() => {
    });
    return window.addEventListener("focus", F), () => window.removeEventListener("focus", F);
  }, [ge]);
  const ve = (u == null ? void 0 : u.some((F) => F.selectedCalendarIds.length)) ?? !1, mn = JSON.stringify([
    a,
    t,
    e,
    u == null ? void 0 : u.map((F) => [F.id, F.state, F.selectedCalendarIds])
  ]), Me = ve && (l == null ? void 0 : l.key) === mn ? l : null, xe = yt(async () => {
    var ne;
    const F = ++B.current;
    (ne = Q.current) == null || ne.add("records");
    try {
      const R = Nu(await o.current.get(`${a}/calendar/items`));
      if (F === B.current) {
        const be = j.current, _n = Iu(R.items);
        j.current = _n, !Q.current && !O.current && (_n.size !== be.size || [..._n].some((xr) => !be.has(xr))) && (O.current = !0), c(R.items), y(_s(R.errors));
      }
    } catch (R) {
      F === B.current && y(ie("calendar.loadError", { error: Oe(R) }));
    } finally {
      F === B.current && (k(!1), O.current && (O.current = !1, Q.current || N((R) => R + 1)), I("records"));
    }
  }, [a, I]), we = yt(async () => {
    var ne;
    const F = ++oe.current;
    (ne = Q.current) == null || ne.add("connection");
    try {
      const R = Ou(
        await o.current.get(`${a}/calendar/connection`)
      );
      F === oe.current && (f(R.connections), x(null));
    } catch (R) {
      F === oe.current && (x(
        ie("calendar.connectionLoadError", { error: Oe(R) })
      ), f([]));
    } finally {
      F === oe.current && I("connection");
    }
  }, [a, I]), Ae = yt(async () => {
    var ne;
    const F = ++W.current;
    (ne = Q.current) == null || ne.add("preferences");
    try {
      const R = $u(
        await o.current.get(`${a}/calendar/preferences`)
      );
      F === W.current && (X(R.preferences), P("ready"));
    } catch (R) {
      F === W.current && (P((be) => be === "loading" ? "error" : be), r(
        ie("settings.loadError", { error: Oe(R) }),
        "error"
      ));
    } finally {
      F === W.current && I("preferences");
    }
  }, [a, r, I]), Kt = yt(async () => {
    const F = ++H.current;
    try {
      if (!ve) {
        d(null);
        return;
      }
      const ne = Ru(
        await o.current.get(
          `${a}/calendar/events?start=${encodeURIComponent(t)}&end=${encodeURIComponent(e)}`
        )
      );
      F === H.current && d({
        key: mn,
        events: ne.events,
        error: _s(ne.errors)
      });
    } catch (ne) {
      F === H.current && d({
        key: mn,
        events: Os,
        error: ie("calendar.lookupError", { error: Oe(ne) })
      });
    } finally {
      F === H.current && M((ne) => ne === "events" ? "idle" : ne);
    }
  }, [a, t, e, mn, ve]);
  Ye(() => {
    xe(), we(), Ae();
  }, [xe, we, Ae]);
  function Tn() {
    M((F) => F === "idle" ? "sources" : F);
  }
  Ye(() => {
    C === "sources" && (Q.current = /* @__PURE__ */ new Set([
      "timezone",
      "records",
      "connection",
      "preferences"
    ]), ge().catch(() => {
    }), xe(), we(), Ae());
  }, [C, ge, xe, we, Ae]);
  const Gt = b || C === "sources";
  Ye(() => {
    if (Gt) {
      H.current++;
      return;
    }
    Kt();
  }, [Kt, _, Gt]);
  const Mt = yt(
    (F, ne) => (c((R) => Rs(R, F, ne)), O.current = !0, xe()),
    [xe]
  );
  function pt(F) {
    return F.externalRef ? Mt(F) : (c((ne) => Rs(ne, F)), xe());
  }
  return {
    records: s,
    events: (Me == null ? void 0 : Me.events) ?? Os,
    connections: u ?? [],
    connectionsLoading: u === null,
    externalLoading: u === null || ve && Me === null,
    recordError: g,
    eventError: (Me == null ? void 0 : Me.error) ?? null,
    connectionError: w,
    recordsLoading: b,
    refreshing: C !== "idle",
    preferences: V,
    preferencesReady: Z === "ready",
    preferencesLoading: Z === "loading",
    loadRecords: xe,
    loadConnection: we,
    loadPreferences: Ae,
    recordChanged: pt,
    deliveryChanged: Mt,
    refreshTimezone: ge,
    refresh: Tn
  };
}
function Dt({ children: t }) {
  return /* @__PURE__ */ p("p", { className: "cc-inline-error", role: "alert", children: t });
}
function ba(t, e) {
  return [t ? Zi(t) : "", e.sourceTitle, e.title].filter(Boolean).join(" · ");
}
function dl(t, e) {
  var a;
  if (t.destination.connectionId === "crew") return "Crew Calendar";
  const n = e.find((s) => s.id === t.destination.connectionId), r = n == null ? void 0 : n.calendars.find(
    (s) => s.id === t.destination.calendarId
  ), o = ((a = t.delivery) == null ? void 0 : a.state) === "unavailable" ? void 0 : t.delivery, i = (n == null ? void 0 : n.displayName) ?? (o == null ? void 0 : o.connectionName);
  return ba(
    i,
    r ?? {
      title: (o == null ? void 0 : o.calendarTitle) || v("destination.unavailable"),
      sourceTitle: (o == null ? void 0 : o.sourceTitle) || ""
    }
  );
}
function xa(t) {
  return t && /^#[0-9a-f]{6}$/i.test(t) ? t : void 0;
}
function Su(t, e) {
  var o, i;
  if (t.destination.connectionId === "crew") return;
  const n = (o = e.find((a) => a.id === t.destination.connectionId)) == null ? void 0 : o.calendars.find((a) => a.id === t.destination.calendarId), r = ((i = t.delivery) == null ? void 0 : i.state) === "unavailable" ? void 0 : t.delivery;
  return xa((n == null ? void 0 : n.color) ?? (r == null ? void 0 : r.calendarColor));
}
function Pu({
  loading: t,
  connections: e,
  error: n,
  onRefresh: r
}) {
  return /* @__PURE__ */ E(
    eo,
    {
      title: v("common.externalCalendarConnections"),
      actions: /* @__PURE__ */ p(U, { disabled: t, onClick: () => void r(), children: v("common.refreshConnections") }),
      children: [
        t && /* @__PURE__ */ p("p", { role: "status", children: v("common.loading") }),
        n && /* @__PURE__ */ p(Dt, { children: ze(n) }),
        e.map((o) => /* @__PURE__ */ p(
          Yu,
          {
            connection: o,
            onRefresh: r
          },
          o.id
        )),
        !t && !e.length && !n && /* @__PURE__ */ p("p", { children: v("connections.empty") })
      ]
    }
  );
}
function Yu({
  connection: t,
  onRefresh: e
}) {
  const n = qt(), { name: r } = Zt(), o = `/api/apps/${r}/calendar`, [i, a] = L(!1), [s, c] = L(null);
  async function l(f) {
    a(!0), c(null);
    try {
      await f(), await e();
    } catch (g) {
      c(Oe(g));
    } finally {
      a(!1);
    }
  }
  function d(f) {
    l(
      () => n.put(`${o}/connection`, {
        connectionId: t.id,
        selectedCalendarIds: f
      })
    );
  }
  const u = t.state === "ready";
  return /* @__PURE__ */ E("section", { className: "cc-connection-group", "aria-label": Zi(t.displayName), children: [
    /* @__PURE__ */ p("h4", { children: Zi(t.displayName) }),
    t.state !== "ready" && /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: Du(t.state, t.code) }),
    s && /* @__PURE__ */ p(Dt, { children: ze(s) }),
    ["needs_authorization", "denied"].includes(t.state) && /* @__PURE__ */ p(
      U,
      {
        disabled: i,
        onClick: () => void l(() => n.post(`${o}/authorize`, { connectionId: t.id })),
        children: v(i ? "common.checkThePermissionPrompt" : "connections.authorize")
      }
    ),
    u && t.capabilities.read && /* @__PURE__ */ E(ln, { children: [
      /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("common.chooseTheCalendarsToDisplay") }),
      /* @__PURE__ */ p("div", { className: "cc-calendar-choices", children: t.calendars.map((f) => /* @__PURE__ */ p(
        ga,
        {
          disabled: i,
          checked: t.selectedCalendarIds.includes(f.id),
          onChange: (g) => d(
            g.target.checked ? [...t.selectedCalendarIds, f.id] : t.selectedCalendarIds.filter((y) => y !== f.id)
          ),
          children: /* @__PURE__ */ E("span", { children: [
            /* @__PURE__ */ p(
              "span",
              {
                className: "cc-calendar-dot",
                "aria-hidden": "true",
                style: { background: xa(f.color) ?? "var(--accent)" }
              }
            ),
            f.sourceTitle,
            " · ",
            f.title,
            !f.writable && /* @__PURE__ */ p("small", { children: v("common.readOnly") })
          ] })
        },
        f.id
      )) })
    ] })
  ] });
}
const wt = (t) => JSON.stringify([t.connectionId, t.calendarId]);
function ai({
  connections: t,
  value: e,
  onChange: n,
  disabled: r = !1,
  label: o = v("common.saveToCalendar")
}) {
  const i = [
    { target: ll, label: "Crew Calendar" },
    ...t.filter((s) => s.state === "ready" && s.capabilities.create).flatMap(
      (s) => s.calendars.filter((c) => c.writable).map((c) => ({
        target: { connectionId: s.id, calendarId: c.id },
        label: ba(s.displayName, c)
      }))
    )
  ], a = i.some(
    (s) => wt(s.target) === wt(e)
  );
  return /* @__PURE__ */ E("label", { className: "cc-field", children: [
    o,
    /* @__PURE__ */ E(
      oi,
      {
        disabled: r,
        value: wt(e),
        onChange: (s) => {
          const [c, l] = JSON.parse(s.target.value);
          n({ connectionId: c, calendarId: l });
        },
        children: [
          !a && /* @__PURE__ */ p("option", { value: wt(e), disabled: !0, children: v("editor.destinationUnavailable") }),
          i.map((s) => /* @__PURE__ */ p("option", { value: wt(s.target), children: s.label }, wt(s.target)))
        ]
      }
    )
  ] });
}
function zu({
  value: t,
  connections: e,
  onRefresh: n
}) {
  const r = qt(), { name: o } = Zt(), [i, a] = L(!1), [s, c] = L(null);
  async function l(d) {
    a(!0), c(null);
    try {
      await r.put(`/api/apps/${o}/calendar/preferences`, d), await n();
    } catch (u) {
      c(Oe(u));
    } finally {
      a(!1);
    }
  }
  return /* @__PURE__ */ E(
    eo,
    {
      title: v("common.defaultCalendar"),
      description: v("settings.localStorageDescription"),
      children: [
        /* @__PURE__ */ p(
          ai,
          {
            label: v("common.defaultSaveCalendar"),
            disabled: i,
            connections: e,
            value: t.defaultDestination,
            onChange: (d) => void l({ defaultDestination: d })
          }
        ),
        /* @__PURE__ */ p(
          ga,
          {
            disabled: i,
            checked: t.showCrew,
            onChange: (d) => void l({ showCrew: d.target.checked }),
            children: v("common.showCrewCalendar")
          }
        ),
        s && /* @__PURE__ */ p(Dt, { children: ze(s) })
      ]
    }
  );
}
function Uu({
  loading: t,
  drafts: e,
  timezone: n,
  error: r,
  onRefresh: o,
  onSelect: i,
  onDismiss: a,
  onOrigin: s
}) {
  return /* @__PURE__ */ E(
    eo,
    {
      title: v("common.eventDrafts"),
      actions: /* @__PURE__ */ p(U, { disabled: t, onClick: o, children: v("common.refreshDrafts") }),
      children: [
        r && /* @__PURE__ */ p(Dt, { children: ze(r) }),
        t && /* @__PURE__ */ p("p", { role: "status", children: v("common.loadingEvents") }),
        !t && !r && !e.length && /* @__PURE__ */ E(ln, { children: [
          /* @__PURE__ */ p("p", { children: v("common.noDraftsToReview") }),
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("drafts.emptyHint") })
        ] }),
        e.length > 0 && /* @__PURE__ */ p("div", { children: e.map((c) => {
          var l, d, u;
          return /* @__PURE__ */ E("div", { className: "cc-list-row", children: [
            /* @__PURE__ */ E("div", { className: "cc-list-content", children: [
              /* @__PURE__ */ p("strong", { children: c.title }),
              /* @__PURE__ */ E("span", { children: [
                Al(c.start, n),
                " ·",
                " ",
                ((l = c.delivery) == null ? void 0 : l.state) === "confirmed" ? v("common.saveConfirmed") : ((d = c.delivery) == null ? void 0 : d.state) === "awaiting_confirmation" ? v("common.awaitingSaveConfirmation") : ((u = c.delivery) == null ? void 0 : u.state) === "unknown" ? v("common.saveNeedsVerification") : v("common.draftForReview")
              ] }),
              c.reason && /* @__PURE__ */ p("small", { children: c.reason })
            ] }),
            /* @__PURE__ */ E("div", { className: "cc-inline-actions", children: [
              /* @__PURE__ */ p(U, { primary: !0, onClick: () => i(c), children: _e(c, "edit") ? v("common.reviewAndEdit") : v("common.checkSaveStatus") }),
              c.origin.sessionKey.startsWith("dashboard:") && /* @__PURE__ */ p(U, { onClick: () => s(c.origin.sessionKey), children: v("common.originalConversation") }),
              _e(c, "dismiss") && /* @__PURE__ */ p(U, { onClick: () => a(c), children: v("common.dismiss") })
            ] })
          ] }, c.id);
        }) })
      ]
    }
  );
}
function $s({
  label: t,
  value: e,
  zone: n,
  onChange: r
}) {
  const o = va(e.wall, n);
  return /* @__PURE__ */ E("div", { className: "cc-time-field", children: [
    /* @__PURE__ */ E("label", { className: "cc-field", children: [
      t,
      /* @__PURE__ */ p(
        Fo,
        {
          type: "datetime-local",
          required: !0,
          value: e.wall,
          onChange: (i) => r(qi(i.target.value, n))
        }
      )
    ] }),
    o.length > 1 && /* @__PURE__ */ E("label", { className: "cc-time-choice", children: [
      v("common.thisTimeOccursTwice"),
      /* @__PURE__ */ E(
        oi,
        {
          "aria-label": v("time.offsetLabel", { field: t }),
          required: !0,
          value: nl(e, n),
          onChange: (i) => {
            var a;
            return r({
              ...e,
              instant: ((a = o.find((s) => s.offset === i.target.value)) == null ? void 0 : a.instant) || null
            });
          },
          children: [
            /* @__PURE__ */ p("option", { value: "", children: v("common.chooseWhichOccurrence") }),
            o.map((i, a) => /* @__PURE__ */ p("option", { value: i.offset, children: v("time.occurrenceOffset", {
              occurrence: a + 1,
              offset: i.offset
            }) }, i.offset))
          ]
        }
      )
    ] })
  ] });
}
function Ca({
  item: t,
  initialTimes: e,
  date: n,
  timezone: r,
  refreshTimezone: o,
  heading: i,
  label: a,
  submitLabel: s,
  onClose: c,
  onSubmit: l,
  children: d,
  secondary: u,
  targetChanged: f = !1
}) {
  const g = () => {
    const I = yu(n);
    return {
      title: (t == null ? void 0 : t.title) || "",
      start: t ? On(t.start, r) : e ? On(e.start, r) : qi(I.start, r),
      end: t != null && t.end ? On(t.end, r) : t ? On(Jc(t), r) : e ? On(e.end, r) : qi(I.end, r),
      notes: (t == null ? void 0 : t.notes) || ""
    };
  }, [y, w] = L(() => {
    const I = g();
    return { zone: r, initial: I, values: I };
  }), x = (I) => ({
    ...I,
    start: Es(I.start, r),
    end: Es(I.end, r)
  }), b = y.zone === r ? y : {
    zone: r,
    initial: x(y.initial),
    values: x(y.values)
  };
  b !== y && w(b);
  const { initial: k, values: C } = b, M = (I) => w((ee) => ({ ...ee, values: I(ee.values) })), [_, N] = L(!1), [O, j] = L(null), [V, X] = L(!1), Z = le(null), P = le(null), B = le(!1), H = f || JSON.stringify(C) !== JSON.stringify(k);
  wi(() => {
    const I = Z.current;
    if (I)
      return P.current && (P.current.autofocus = !0), I.showModal(), () => I.close();
  }, []), wi(() => {
    if (!H && !_) return;
    const I = (ee) => {
      var ve;
      if (ee.key !== "Escape" || ee.defaultPrevented || ee.isComposing) return;
      const ge = document.activeElement;
      ge !== document.body && !((ve = Z.current) != null && ve.contains(ge)) || (ee.preventDefault(), B.current || X(!0));
    };
    return document.addEventListener("keydown", I), () => document.removeEventListener("keydown", I);
  }, [H, _]);
  const oe = (I = !1) => {
    B.current || (H && !I ? X(!0) : c());
  };
  function W(I, ee) {
    M((ge) => ({ ...ge, [I]: ee }));
  }
  async function Q(I) {
    if (!B.current) {
      B.current = !0, N(!0), X(!1), j(null);
      try {
        if (await o() !== r)
          throw new sn(ie("editor.timezoneChanged"));
        const ge = {
          ...C,
          timezone: r,
          start: ks(C.start, r),
          end: ks(C.end, r)
        };
        if (!el(ge.title) || Date.parse(ge.end) <= Date.parse(ge.start))
          throw new sn(ie("editor.invalidFields"));
        const ve = mu(ge);
        if (ve) throw new sn(ie(ve));
        await I(ge);
      } catch (ee) {
        j(Oe(ee));
      } finally {
        B.current = !1, N(!1);
      }
    }
  }
  return /* @__PURE__ */ p(
    "dialog",
    {
      ref: Z,
      className: "cc-editor",
      "aria-labelledby": "cc-event-editor-title",
      onCancel: (I) => {
        I.preventDefault(), oe();
      },
      children: /* @__PURE__ */ E(
        "form",
        {
          onSubmit: (I) => {
            I.preventDefault(), Q(l);
          },
          children: [
            /* @__PURE__ */ E("header", { className: "cc-editor-header", children: [
              /* @__PURE__ */ E("div", { children: [
                /* @__PURE__ */ p(Ki, { variant: "muted", children: a }),
                /* @__PURE__ */ p("h2", { id: "cc-event-editor-title", children: i })
              ] }),
              /* @__PURE__ */ p(
                U,
                {
                  disabled: _,
                  type: "button",
                  "aria-label": v("common.closeEditor"),
                  onClick: () => oe(),
                  children: "×"
                }
              )
            ] }),
            /* @__PURE__ */ p("div", { className: "cc-editor-body", children: /* @__PURE__ */ E("fieldset", { disabled: _, className: "cc-editor-fields", children: [
              /* @__PURE__ */ E("label", { className: "cc-field", children: [
                v("common.title"),
                /* @__PURE__ */ p(
                  Fo,
                  {
                    ref: P,
                    required: !0,
                    value: C.title,
                    onChange: (I) => W("title", I.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ E("div", { className: "cc-field-pair", children: [
                /* @__PURE__ */ p(
                  $s,
                  {
                    label: v("common.start"),
                    value: C.start,
                    zone: r,
                    onChange: (I) => M((ee) => ({ ...ee, start: I }))
                  }
                ),
                /* @__PURE__ */ p(
                  $s,
                  {
                    label: v("common.end"),
                    value: C.end,
                    zone: r,
                    onChange: (I) => M((ee) => ({ ...ee, end: I }))
                  }
                )
              ] }),
              /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("editor.timezoneHint", { zone: r }) }),
              /* @__PURE__ */ E("label", { className: "cc-field", children: [
                v("common.description"),
                /* @__PURE__ */ p(
                  ou,
                  {
                    rows: 3,
                    value: C.notes,
                    onChange: (I) => W("notes", I.target.value)
                  }
                )
              ] }),
              d
            ] }) }),
            V && /* @__PURE__ */ E("div", { className: "cc-editor-confirm", role: "alert", children: [
              /* @__PURE__ */ p("p", { children: v("common.discardYourUnsavedChanges") }),
              /* @__PURE__ */ p(
                U,
                {
                  type: "button",
                  autoFocus: !0,
                  disabled: _,
                  onClick: () => {
                    var I;
                    X(!1), (I = P.current) == null || I.focus();
                  },
                  children: v("common.keepEditing")
                }
              ),
              /* @__PURE__ */ p(U, { type: "button", danger: !0, disabled: _, onClick: () => oe(!0), children: v("common.discardAndClose") })
            ] }),
            !V && O && /* @__PURE__ */ p(Dt, { children: ze(O) }),
            /* @__PURE__ */ E("footer", { className: "cc-editor-footer", children: [
              /* @__PURE__ */ p(U, { type: "button", disabled: _, onClick: () => oe(), children: v("common.cancel") }),
              /* @__PURE__ */ E("div", { children: [
                u && /* @__PURE__ */ p(
                  U,
                  {
                    type: "button",
                    disabled: _,
                    onClick: () => void Q(u.action),
                    children: u.label
                  }
                ),
                /* @__PURE__ */ p(U, { primary: !0, type: "submit", disabled: _, children: _ ? v("common.saving") : s })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Au({
  editor: t,
  ...e
}) {
  switch (t.kind) {
    case "new":
      return /* @__PURE__ */ p(
        ju,
        {
          ...e,
          date: t.seed.date,
          initialTimes: t.seed.times
        }
      );
    case "proposal":
      return /* @__PURE__ */ p(Fu, { ...e, item: t.item });
    case "edit":
      return /* @__PURE__ */ p(qu, { ...e, item: t.item });
  }
}
function Da(t, e, n) {
  const r = e.find((o) => o.id === t.connectionId);
  return t.connectionId === "crew" ? n : ol(r == null ? void 0 : r.confirmation, r == null ? void 0 : r.provider);
}
function ju(t) {
  const e = qt(), { name: n } = Zt(), [r, o] = L(t.defaultDestination), [i] = L(() => crypto.randomUUID());
  return /* @__PURE__ */ p(
    Ca,
    {
      ...t,
      heading: v("common.addEvent"),
      label: v("common.newEvent"),
      submitLabel: Da(r, t.connections, v("common.save")),
      targetChanged: wt(r) !== wt(t.defaultDestination),
      onSubmit: async (a) => {
        const s = Zn(
          await e.post(`/api/apps/${n}/calendar/items`, {
            ...a,
            destination: r,
            requestId: i
          })
        );
        await t.onSaved(s.item);
      },
      children: /* @__PURE__ */ p(
        ai,
        {
          connections: t.connections,
          value: r,
          onChange: o
        }
      )
    }
  );
}
function Fu(t) {
  const e = qt(), { name: n } = Zt(), r = `/api/apps/${n}/calendar/items/${t.item.id}`, [o, i] = L(t.defaultDestination), [a] = L(() => crypto.randomUUID()), s = _e(t.item, "accept"), c = v("common.saveDraftChanges");
  async function l(u) {
    const f = Zn(
      await e.put(r, {
        ...u,
        revision: t.item.revision
      })
    );
    await t.onSaved(f.item);
  }
  async function d(u) {
    const f = Zn(
      await e.post(`${r}/accept`, {
        ...u,
        revision: t.item.revision,
        destination: o,
        requestId: a
      })
    );
    await t.onSaved(f.item);
  }
  return /* @__PURE__ */ p(
    Ca,
    {
      ...t,
      heading: v("common.reviewSuggestion"),
      label: v("common.draftForReview"),
      submitLabel: s ? Da(o, t.connections, v("common.saveAsEvent")) : c,
      targetChanged: s && wt(o) !== wt(t.defaultDestination),
      secondary: s ? { label: c, action: l } : void 0,
      onSubmit: s ? d : l,
      children: s && /* @__PURE__ */ p(
        ai,
        {
          connections: t.connections,
          value: o,
          onChange: i
        }
      )
    }
  );
}
function qu(t) {
  const e = qt(), { name: n } = Zt(), [r, o] = L(t.item.destination), i = _e(t.item, "retarget");
  return /* @__PURE__ */ p(
    Ca,
    {
      ...t,
      heading: v("common.editEventDetails"),
      label: i ? v("common.editExternalSaveDetails") : "Crew Calendar",
      submitLabel: i ? Da(r, t.connections, v("common.saveChanges")) : v("common.saveChanges"),
      targetChanged: wt(r) !== wt(t.item.destination),
      onSubmit: async (a) => {
        const s = Zn(
          await e.put(`/api/apps/${n}/calendar/items/${t.item.id}`, {
            ...a,
            revision: t.item.revision,
            ...i ? { destination: r } : {}
          })
        );
        await t.onSaved(s.item);
      },
      children: i ? /* @__PURE__ */ p(
        ai,
        {
          connections: t.connections,
          value: r,
          onChange: o
        }
      ) : null
    }
  );
}
function Zu({
  items: t,
  loadFailed: e,
  busy: n,
  onRestore: r
}) {
  return e && !t.length ? null : /* @__PURE__ */ p("section", { className: "cc-section", children: /* @__PURE__ */ E(bi, { title: v("trash.count", { count: t.length }), children: [
    t.length > 0 && /* @__PURE__ */ p("div", { children: t.map((o) => /* @__PURE__ */ E("div", { className: "cc-list-row", children: [
      /* @__PURE__ */ p("strong", { children: o.title }),
      /* @__PURE__ */ p(
        U,
        {
          disabled: n || !_e(o, "restore"),
          onClick: () => r(o),
          children: v("common.restore")
        }
      )
    ] }, o.id)) }),
    !t.length && /* @__PURE__ */ p("p", { children: v("common.noDeletedEvents") })
  ] }) });
}
function Hu({
  loading: t,
  records: e,
  error: n,
  trashBusy: r,
  onOpenDelivery: o,
  onRestore: i
}) {
  if (t)
    return /* @__PURE__ */ p(Eo, { label: v("navigation.activity"), children: /* @__PURE__ */ p("p", { role: "status", children: v("common.loadingEvents") }) });
  const a = e.filter(
    (c) => c.status === "confirmed" && c.destination.connectionId !== "crew" && !c.deletedAt
  ), s = e.filter((c) => !!c.deletedAt);
  return /* @__PURE__ */ E(Eo, { label: v("navigation.activity"), children: [
    n && /* @__PURE__ */ p(Dt, { children: ze(n) }),
    /* @__PURE__ */ p(eo, { title: v("common.externalSaveHistory"), children: /* @__PURE__ */ p("div", { children: a.map((c) => /* @__PURE__ */ E("div", { className: "cc-list-row", children: [
      /* @__PURE__ */ p("strong", { children: c.title }),
      /* @__PURE__ */ p(U, { onClick: () => o(c), children: v("common.saveStatus") })
    ] }, c.id)) }) }),
    /* @__PURE__ */ p(
      Zu,
      {
        items: s,
        loadFailed: !!n,
        busy: r,
        onRestore: i
      }
    )
  ] });
}
const ul = (t) => ({
  item: t,
  busy: !1,
  checking: !1,
  unchangedVerification: !1,
  error: null
});
function Is(t) {
  var e, n;
  return ((e = t.delivery) == null ? void 0 : e.state) === "unavailable" || (n = t.delivery) == null ? void 0 : n.id;
}
function Ls(t) {
  return !!t && "key" in t && (t.key === "errors.requestFailed" || t.key === "errors.invalidResponse" || t.key === "errors.storageUnavailable");
}
function Ss(t, e) {
  var n, r, o, i, a, s;
  return t.verifiedAt === e.verifiedAt && ((n = t.verification) == null ? void 0 : n.state) === ((r = e.verification) == null ? void 0 : r.state) && ((i = (o = t.verification) == null ? void 0 : o.error) == null ? void 0 : i.code) === ((s = (a = e.verification) == null ? void 0 : a.error) == null ? void 0 : s.code);
}
class Wu {
  constructor(e, n, r) {
    Mn(this, "state");
    Mn(this, "commandError", null);
    Mn(this, "recovery", null);
    Mn(this, "ports");
    Mn(this, "publish");
    this.ports = n, this.publish = r, this.state = ul(e);
  }
  update(e) {
    this.state = { ...this.state, ...e }, this.publish(this.state);
  }
  setCommandError(e) {
    this.recovery = null, this.commandError = e, this.update({ error: e });
  }
  async read() {
    var a, s, c, l, d, u;
    let e;
    try {
      e = await this.ports.read();
    } catch (f) {
      this.update({ checking: !0, error: Oe(f) });
      return;
    }
    const n = this.state.item, r = e.revision !== n.revision || Is(e) !== Is(n) || ((a = e.delivery) == null ? void 0 : a.state) !== ((s = n.delivery) == null ? void 0 : s.state), o = this.recovery === "conflict" || this.recovery === "prepare" && e.revision === n.revision && ((c = e.delivery) == null ? void 0 : c.state) === "prepared", i = Ls(this.commandError) && ((l = n.delivery) == null ? void 0 : l.state) === "confirmed" && ((d = e.delivery) == null ? void 0 : d.state) === "confirmed" && n.delivery.id === e.delivery.id && !!e.delivery.verification && !Ss(n.delivery, e.delivery);
    return this.recovery = null, (((u = e.delivery) == null ? void 0 : u.state) === "unavailable" || i || r && !o) && (this.commandError = null), this.update({ item: e, checking: !1, error: this.commandError }), e;
  }
  async recover(e, n) {
    const r = Oe(e), o = "key" in r ? r.key : null;
    this.commandError = n === "prepare" && o === "errors.staleEvent" ? ie("delivery.changedBeforeSave") : r, o === "errors.staleEvent" || o === "errors.operationChanged" ? this.recovery = "conflict" : n === "prepare" && Ls(r) && (this.recovery = "prepare"), this.update({ checking: !0 }), await this.read();
  }
  async withBusy(e) {
    if (!this.state.busy) {
      this.update({ busy: !0, unchangedVerification: !1 });
      try {
        await e();
      } finally {
        this.update({ busy: !1 });
      }
    }
  }
  async run(e) {
    await this.withBusy(async () => {
      this.setCommandError(null);
      try {
        await e();
      } catch (n) {
        await this.recover(n, "command");
      }
    });
  }
  async refresh() {
    await this.withBusy(() => this.read());
  }
  async save() {
    const { revision: e, delivery: n } = this.state.item;
    await this.run(async () => {
      var s;
      const r = await this.read();
      if (!r) return;
      if (r.revision !== e) {
        this.setCommandError(ie("delivery.changedBeforeSave"));
        return;
      }
      if (!_e(r, "submit")) return;
      let o;
      try {
        o = await this.ports.prepare(r.revision);
      } catch (c) {
        return this.recover(c, "prepare");
      }
      this.update({ item: o.item, checking: !1 });
      const i = (n == null ? void 0 : n.state) === "prepared" && n.id === o.operation.id;
      if (((s = o.operation.confirmation) == null ? void 0 : s.mode) !== "provider" && !i)
        return;
      this.update({ checking: !0 });
      const a = await this.ports.execute(o.operation.id);
      this.update({ item: a.item, checking: !1 });
    });
  }
  async reconcile(e) {
    const n = e.delivery;
    !n || n.state === "unavailable" || await this.run(async () => {
      var s, c;
      const r = await this.read();
      if (!r || ((s = r.delivery) == null ? void 0 : s.state) === "unavailable") return;
      if (((c = r.delivery) == null ? void 0 : c.id) !== n.id) {
        this.setCommandError(ie("errors.operationChanged"));
        return;
      }
      if (!_e(r, "reconcile")) return;
      this.update({ checking: !0 });
      const o = await this.ports.reconcile(r.delivery.id), i = o.item.delivery, a = n.state === "confirmed" && (i == null ? void 0 : i.state) === "confirmed" && n.id === i.id && Ss(n, i);
      this.update({ item: o.item, checking: !1, unchangedVerification: a });
    });
  }
}
function Ku({
  item: t,
  timezone: e,
  connections: n,
  refreshTimezone: r,
  startImmediately: o = !1,
  onClose: i,
  onChanged: a,
  onEdit: s,
  deleteDisabled: c,
  onDelete: l
}) {
  var B, H, oe;
  const d = le(qt()), { name: u } = Zt(), f = `/api/apps/${u}/calendar/items/${t.id}/delivery`, g = le(null), y = le(!1), [{ item: w, busy: x, checking: b, unchangedVerification: k, error: C }, M] = L(() => ul(t)), [_] = L(
    () => new Wu(
      t,
      {
        read: async () => Zn(
          await d.current.get(`/api/apps/${u}/calendar/items/${t.id}`)
        ).item,
        prepare: async (W) => (await r(), vi(await d.current.post(f, { revision: W }))),
        execute: async (W) => vi(await d.current.post(`${f}/${W}/execute`)),
        reconcile: async (W) => vi(await d.current.post(`${f}/${W}/reconcile`))
      },
      M
    )
  ), N = ((B = w.delivery) == null ? void 0 : B.state) === "unavailable" ? null : w.delivery, O = (H = w.delivery) == null ? void 0 : H.state, j = N == null ? void 0 : N.verification, V = !!j && j.state !== "confirmed", X = !x && !b && !C && !k;
  Ye(() => {
    var W;
    return (W = g.current) == null || W.showModal(), () => {
      var Q;
      return (Q = g.current) == null ? void 0 : Q.close();
    };
  }, []);
  async function Z(W) {
    const Q = _.state.item;
    await W(), JSON.stringify(Q) !== JSON.stringify(_.state.item) && await a(_.state.item, Q);
  }
  Ye(() => {
    y.current || (y.current = !0, Z(() => o ? _.save() : _.refresh()));
  }, []), Ye(() => {
    if (!b && O !== "awaiting_confirmation" && O !== "unknown") return;
    const W = window.setInterval(() => {
      _.state.busy || Z(() => _.refresh());
    }, 1500);
    return () => window.clearInterval(W);
  }, [b, O, _]);
  const P = (W) => `${cn(W, e)} UTC${nl(On(W, e), e)}`;
  return /* @__PURE__ */ E(
    "dialog",
    {
      ref: g,
      className: "cc-editor",
      "aria-labelledby": "cc-external-title",
      onCancel: (W) => {
        W.preventDefault(), x || i();
      },
      children: [
        /* @__PURE__ */ E("header", { className: "cc-editor-header", children: [
          /* @__PURE__ */ E("div", { children: [
            /* @__PURE__ */ p(Ki, { variant: "muted", children: v("common.externalCalendar") }),
            /* @__PURE__ */ p("h2", { id: "cc-external-title", children: v("common.saveStatus") })
          ] }),
          /* @__PURE__ */ p(U, { disabled: x, "aria-label": v("common.closeSaveStatus"), onClick: i, children: "×" })
        ] }),
        /* @__PURE__ */ E("div", { className: "cc-editor-body", children: [
          /* @__PURE__ */ p("h3", { children: w.title }),
          /* @__PURE__ */ E("p", { children: [
            P(w.start),
            " – ",
            w.end ? P(w.end) : ""
          ] }),
          w.notes && /* @__PURE__ */ p("p", { children: w.notes }),
          /* @__PURE__ */ p("p", { children: dl(w, n) }),
          /* @__PURE__ */ E("div", { className: "cc-operation-state", role: "status", children: [
            !O && /* @__PURE__ */ p("p", { children: v("delivery.notSubmitted") }),
            O === "prepared" && /* @__PURE__ */ p("p", { children: v("delivery.reviewHint") }),
            O === "awaiting_confirmation" && /* @__PURE__ */ p("p", { children: Cu(N == null ? void 0 : N.confirmation) }),
            k && /* @__PURE__ */ p("p", { children: v("delivery.noUpdate") }),
            O === "confirmed" && !k && /* @__PURE__ */ p("p", { children: v(X && !V ? "delivery.confirmed" : "delivery.savedPreviously") }),
            O === "cancelled" && /* @__PURE__ */ p("p", { children: v("delivery.cancelled") }),
            O === "failed" && /* @__PURE__ */ p(Dt, { children: N != null && N.error ? ze(Oe(N.error)) : v("delivery.failed") }),
            O === "unknown" && /* @__PURE__ */ p("p", { children: v("delivery.unknown") }),
            ((oe = w.delivery) == null ? void 0 : oe.state) === "unavailable" && /* @__PURE__ */ p(Dt, { children: ze(Oe(w.delivery.error)) }),
            X && V && j.state !== "awaiting_confirmation" && /* @__PURE__ */ p(Dt, { children: j.error ? ze(Oe(j.error)) : v("delivery.eventChanged") })
          ] }),
          b && /* @__PURE__ */ p("p", { role: "status", children: v("delivery.checking") }),
          C && /* @__PURE__ */ p(Dt, { children: ze(C) }),
          !b && (_e(w, "edit") || _e(w, "delete")) && /* @__PURE__ */ E("div", { className: "cc-inline-actions", children: [
            _e(w, "edit") && /* @__PURE__ */ p(U, { disabled: x, onClick: () => s(w), children: v("common.editDetails") }),
            _e(w, "delete") && /* @__PURE__ */ p(
              U,
              {
                danger: !0,
                disabled: x || c,
                onClick: () => void Z(() => _.run(() => l(w))),
                children: v("common.deleteRequest")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ E("footer", { className: "cc-editor-footer", children: [
          /* @__PURE__ */ p(U, { disabled: x, onClick: i, children: v("common.close") }),
          /* @__PURE__ */ E("div", { children: [
            !b && _e(w, "submit") && /* @__PURE__ */ p(
              U,
              {
                primary: !0,
                disabled: x,
                onClick: () => void Z(() => _.save()),
                children: (N == null ? void 0 : N.state) === "prepared" ? ol(N.confirmation, N.provider) : v("common.continueExternalSave")
              }
            ),
            (b || _e(w, "reconcile")) && /* @__PURE__ */ p(
              U,
              {
                disabled: x,
                onClick: () => void Z(
                  () => b ? _.refresh() : _.reconcile(w)
                ),
                children: v(b ? "common.checkCurrentSaveStatus" : "common.verifySaveResult")
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function hl(t, e, n, r) {
  const o = new Date(t.start), i = new Date(t.end);
  if (!Number.isFinite(+o) || !Number.isFinite(+i) || i <= o) return [];
  const a = cn(o, r), s = {
    startDate: t.allDay ? t.startDate : a.slice(0, 10),
    endDate: t.allDay ? ae(ye(Jr(t.endDate), -1)) : cn(i, r).slice(0, 10),
    timeLabels: t.allDay ? void 0 : Ds(+o, +i, r)
  }, c = t.allDay ? zt(t.startDate, e) : zt(a.slice(0, 10), e), l = t.allDay ? zt(t.endDate, e) - 1 : zt(cn(new Date(+i - 1), r).slice(0, 10), e), d = JSON.stringify([
    "event",
    t.connectionId ?? null,
    t.calendarId,
    t.eventId,
    o.getTime()
  ]), u = [];
  for (let f = Math.max(c, n.first); f <= Math.min(l, n.end - 1); f++) {
    const g = Fn(ae(ye(e, f)), r);
    if (g.durationMinutes === 0) continue;
    const y = Math.max(+o, g.startMs), w = Math.min(+i, g.endMs);
    if (!t.allDay && w <= y) continue;
    const x = !t.allDay && (+o < g.startMs || +i >= g.endMs);
    u.push({
      id: `event:${JSON.stringify([t.connectionId ?? null, t.calendarId, t.eventId, t.start, f])}`,
      occurrenceKey: d,
      day: f,
      title: t.title,
      start: t.allDay ? 0 : (y - g.startMs) / 6e4,
      end: t.allDay ? void 0 : (w - g.startMs) / 6e4,
      timeLabels: x ? Ds(y, w, r, g.endMs) : s.timeLabels,
      interval: s,
      allDay: t.allDay,
      source: "",
      calendarColor: xa(t.calendarColor),
      calendarLocation: ba(t.connectionName, {
        title: t.calendarTitle,
        sourceTitle: t.sourceTitle
      }),
      description: t.notes,
      storage: "external",
      itemId: t.itemId,
      providerEvent: t
    });
  }
  return u;
}
function Gu(t, e, n, r, o, i = []) {
  const a = Fn(ae(ye(e, n.first)), r).startMs, s = Fn(ae(ye(e, n.end)), r).startMs;
  return t.filter((c) => !c.deletedAt && c.status !== "dismissed").flatMap((c) => {
    var g;
    const l = c.status === "proposed", d = c.destination.connectionId === "crew";
    if (l ? ((g = c.delivery) == null ? void 0 : g.state) === "confirmed" : c.externalRef || d && !o)
      return [];
    const u = Date.parse(c.start);
    if (!Number.isFinite(u) || u >= s) return [];
    const f = Jc(c);
    return Date.parse(f) <= a ? [] : hl(
      {
        eventId: c.id,
        calendarId: l ? "drafts" : "default",
        title: c.title,
        start: c.start,
        end: f,
        allDay: !1,
        startDate: "",
        endDate: "",
        timezone: c.timezone,
        calendarTitle: l ? v("common.draft") : "Crew Calendar",
        sourceTitle: "Crew",
        notes: c.notes || (l ? c.reason : ""),
        recurring: !1
      },
      e,
      n,
      r
    ).map((y) => {
      var w;
      return {
        ...y,
        id: `draft:${c.id}@${y.day}`,
        occurrenceKey: JSON.stringify(["draft", c.id]),
        storage: l ? "draft" : d ? "local" : "pending",
        itemId: c.id,
        providerEvent: void 0,
        source: l && c.source === "proactive" ? v("common.crewSuggestion") : "",
        calendarLocation: l ? void 0 : dl(c, i),
        calendarColor: l ? y.calendarColor : Su(c, i),
        deliveryState: l || d ? void 0 : ((w = c.delivery) == null ? void 0 : w.state) ?? "unsubmitted"
      };
    });
  });
}
function Vu(t, e) {
  if (!e.length) return t;
  const n = /* @__PURE__ */ new Set();
  for (const { itemId: r } of e)
    r && n.add(r);
  return [
    ...t.filter(
      (r) => r.storage !== "pending" || !r.itemId || !n.has(r.itemId)
    ),
    ...e
  ];
}
function Xu(t) {
  switch (t) {
    case "ok":
      return null;
    case "not_run":
      return { text: v("suggestions.registered"), failure: !1 };
    case "timeout":
      return { text: v("suggestions.runTimeout"), failure: !0 };
    case "blocked":
      return { text: v("suggestions.runBlocked"), failure: !0 };
    case "error":
      return { text: v("suggestions.runFailed"), failure: !0 };
    default:
      return { text: v("suggestions.runUnknown"), failure: !1 };
  }
}
function Qu() {
  const t = qt(), e = le(t);
  e.current = t;
  const { name: n } = Zt(), [r, o] = L(), [i, a] = L(!1), [s, c] = L(null), [l, d] = L(""), [u, f] = L(!1), g = le(!0), y = `/api/apps/${n}/settings`, w = yt(async () => {
    a(!0), c(null);
    try {
      const N = Ns(await e.current.get(y));
      g.current && o(N);
    } catch {
      g.current && c(ie("suggestions.loadError"));
    } finally {
      g.current && a(!1);
    }
  }, [y]);
  Ye(() => (g.current = !0, w(), () => {
    g.current = !1;
  }), [w]);
  async function x(N) {
    a(!0), c(null);
    try {
      const O = Ns(await e.current.put(y, N));
      g.current && (o(O), d(""));
    } catch {
      g.current && c(ie("suggestions.saveError"));
    } finally {
      g.current && a(!1);
    }
  }
  const b = r == null ? void 0 : r.settings.suggestionsEnabled, k = (r == null ? void 0 : r.hook.status) === "ready", C = (r == null ? void 0 : r.settings.sessionKeys) ?? [], M = k && C.length > 0, _ = Xu(r == null ? void 0 : r.hook.executionStatus);
  return /* @__PURE__ */ E(
    eo,
    {
      title: v("common.eventSuggestionsInConversations"),
      actions: /* @__PURE__ */ p(U, { disabled: i, onClick: () => void w(), children: v("common.refreshSettings") }),
      children: [
        /* @__PURE__ */ p(
          La,
          {
            action: /* @__PURE__ */ E("div", { className: "cc-proposal-toggle", children: [
              /* @__PURE__ */ p("span", { children: r ? i ? v("common.savingStatus") : b ? "ON" : "OFF" : v("common.checking") }),
              /* @__PURE__ */ p(
                Nl,
                {
                  checked: b ?? !1,
                  label: v("common.eventSuggestionsInConversations"),
                  disabled: i || !r || !b && !M,
                  onChange: (N) => void x({ suggestionsEnabled: N })
                }
              )
            ] }),
            children: /* @__PURE__ */ E("p", { className: "cc-page-section-note", children: [
              v("suggestions.description"),
              /* @__PURE__ */ p("br", {}),
              v("suggestions.reviewHint")
            ] })
          }
        ),
        /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("suggestions.activationHint") }),
        s && /* @__PURE__ */ p(Dt, { children: ze(s) }),
        r && !k && /* @__PURE__ */ p("p", { role: "status", className: "cc-page-section-note", children: r.hook.status === "blocked" ? v("suggestions.policyBlocked") : v("suggestions.setupRequired") }),
        k && _ && (_.failure ? /* @__PURE__ */ p(Dt, { children: _.text }) : /* @__PURE__ */ p("p", { className: "cc-page-section-note", role: "status", children: _.text })),
        /* @__PURE__ */ E(bi, { title: v("suggestions.conversationCount", { count: C.length }), children: [
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("suggestions.scopeHint") }),
          C.map((N) => {
            var O;
            return /* @__PURE__ */ p(
              La,
              {
                action: /* @__PURE__ */ p(
                  U,
                  {
                    disabled: i,
                    onClick: () => void x({
                      sessionKeys: C.filter((j) => j !== N),
                      ...C.length === 1 ? { suggestionsEnabled: !1 } : {}
                    }),
                    children: v("common.remove")
                  }
                ),
                children: /* @__PURE__ */ p("span", { children: ((O = r == null ? void 0 : r.chats.find((j) => j.sessionKey === N)) == null ? void 0 : O.title) ?? v("common.closedConversation") })
              },
              N
            );
          }),
          /* @__PURE__ */ p(
            Us,
            {
              field: /* @__PURE__ */ E(
                oi,
                {
                  "aria-label": v("common.conversationForSuggestions"),
                  value: l,
                  disabled: i || !r,
                  onChange: (N) => d(N.target.value),
                  children: [
                    /* @__PURE__ */ p("option", { value: "", children: v("common.chooseAConversation") }),
                    r == null ? void 0 : r.chats.filter((N) => !C.includes(N.sessionKey)).map((N) => /* @__PURE__ */ p("option", { value: N.sessionKey, children: N.title }, N.sessionKey))
                  ]
                }
              ),
              action: /* @__PURE__ */ p(
                U,
                {
                  disabled: i || !l,
                  onClick: () => void x({ sessionKeys: [...C, l] }),
                  children: v("common.add")
                }
              )
            }
          )
        ] }),
        (r == null ? void 0 : r.hook.command) && !k && /* @__PURE__ */ E(bi, { title: v("common.connectSuggestions"), children: [
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: v("suggestions.setupInstructions") }),
          /* @__PURE__ */ p("pre", { className: "cc-hook-command", children: r.hook.command })
        ] }),
        /* @__PURE__ */ p(U, { "aria-expanded": u, onClick: () => f((N) => !N), children: v(u ? "suggestions.hideExample" : "suggestions.showExample") }),
        u && /* @__PURE__ */ p("div", { className: "cc-proposal-example", children: /* @__PURE__ */ E("blockquote", { children: [
          v("suggestions.exampleUser"),
          /* @__PURE__ */ p("br", {}),
          v("suggestions.exampleAssistant")
        ] }) })
      ]
    }
  );
}
const ml = '.cc-calendar{--spacing: 4px;--cc-detail-width: 340px;--cc-space-page: calc(var(--spacing) * 4);--cc-space-field: calc(var(--spacing) * 4)}@media(min-width:48rem){.cc-calendar{--cc-space-page: calc(var(--spacing) * 6)}}.cc-calendar{display:flex;flex:1;flex-direction:column;min-height:0;color:var(--text);font-family:var(--font-body);font-size:var(--text-sm);container-type:inline-size;container-name:calendar}.cc-calendar *{box-sizing:border-box}.cc-calendar svg{flex-shrink:0}.cc-calendar [hidden]{display:none}.cc-inline-actions{display:flex;gap:8px;flex-wrap:wrap}.cc-field{display:flex;flex-direction:column;gap:8px;font-size:var(--text-xs);font-weight:500;min-width:0;margin:0}.cc-field small{color:var(--muted);font-size:var(--text-xs);font-weight:400;line-height:1.7}.cc-field-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:var(--cc-space-field)}.cc-field>input{width:100%;flex:none}.cc-native-control{box-sizing:border-box;min-width:0;width:100%;padding:calc(var(--spacing) * 2) calc(var(--spacing) * 3);border:1px solid var(--border);border-radius:var(--radius-md);background:var(--bg-elevated);color:var(--text);font-family:var(--font-body);font-size:var(--text-sm);line-height:var(--leading-normal)}.cc-native-control:disabled{opacity:.4;cursor:not-allowed}textarea.cc-native-control{resize:vertical}.cc-checkbox{display:flex;align-items:center;gap:calc(var(--spacing) * 2);padding:calc(var(--spacing) * 1.5) 0;margin:0;cursor:pointer;font-size:var(--text-sm)}.cc-checkbox input{accent-color:var(--accent)}.cc-route-panel{display:flex;flex:1;min-height:0;overflow:hidden auto}.cc-feedback{--cc-feedback-color: var(--accent);--cc-feedback-background: var(--accent-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px var(--cc-space-page);background:var(--cc-feedback-background);color:var(--cc-feedback-color);font-size:var(--text-xs);flex-wrap:wrap}.cc-feedback>div{display:flex;gap:6px}@container calendar (max-width: 600px){.cc-feedback{padding-block:10px}}.cc-feedback--error{--cc-feedback-color: var(--danger);--cc-feedback-background: var(--danger-subtle);border-inline-start:3px solid var(--danger)}.cc-work-nav{display:flex;gap:4px;padding:0 var(--cc-space-page) 12px;flex-wrap:wrap}.cc-calendar-dot{display:inline-block;width:9px;height:9px;margin-right:7px;border-radius:50%;background:var(--accent)}.cc-app-header{position:relative;z-index:20;flex-shrink:0}.cc-app-title{font:inherit;margin:0}.cc-workspace-page{flex:1;min-width:0;min-height:0;width:100%;overflow-y:auto;padding:calc(var(--spacing) * 4) var(--cc-space-page) calc(var(--spacing) * 6)}.cc-workspace-page>.cc-inline-error{margin-block-end:calc(var(--spacing) * 3)}.cc-page-heading{margin:0 0 calc(var(--spacing) * 4)}.cc-page-heading h2{font-size:var(--text-lg);font-weight:600;letter-spacing:var(--tracking-tight);margin:0}.cc-page-section-note{font-size:var(--text-xs);color:var(--muted);line-height:1.7;margin:0}@container calendar (max-width: 760px){.cc-workspace-page{padding-bottom:calc(var(--spacing) * 4)}}.cc-list-row{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:14px 0;border-top:1px solid var(--border)}.cc-list-content{display:grid;gap:4px;min-width:0;font-size:var(--text-xs)}.cc-list-row strong{min-width:0;overflow-wrap:anywhere;font-size:var(--text-sm);font-weight:500}.cc-list-row small{color:var(--muted);font-size:var(--text-xs);overflow-wrap:anywhere}.cc-section+.cc-section{margin-block-start:calc(var(--spacing) * 6);padding-block-start:calc(var(--spacing) * 6);border-block-start:1px solid var(--border)}.cc-section{container:section / inline-size}.cc-section-header{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--spacing) * 4);min-block-size:calc(var(--spacing) * 8);margin-block-end:calc(var(--spacing) * 3)}.cc-section-header h3{min-inline-size:0;margin:0;font-size:var(--text-base);font-weight:600}.cc-section-actions{display:flex;flex-wrap:wrap;gap:calc(var(--spacing) * 2)}.cc-section-body,.cc-disclosure-body{display:grid;gap:calc(var(--spacing) * 3)}.cc-section-body>p,.cc-disclosure-body>p{margin:0}.cc-section-body>button{justify-self:start}.cc-disclosure{min-inline-size:0}.cc-disclosure>summary{cursor:pointer;font-size:var(--text-sm);font-weight:600;padding-block:calc(var(--spacing) * 1.5)}.cc-disclosure-body{padding-block-start:calc(var(--spacing) * 3)}@container section (max-width: 540px){.cc-section-header{align-items:flex-start;flex-direction:column;gap:calc(var(--spacing) * 2)}}.cc-control-cell{display:grid;grid-template-rows:minmax(0,1fr);align-items:stretch;block-size:calc(var(--spacing) * 10);min-inline-size:0;flex-shrink:0}.cc-control-row{display:flex;align-items:center;gap:calc(var(--spacing) * 2);min-inline-size:0}.cc-control-field{flex:1;min-inline-size:0}.cc-control-meta{flex-shrink:0;white-space:nowrap;color:var(--muted);font-size:var(--text-xs)}.cc-inline-error{margin:0;color:var(--danger);font-size:var(--text-xs);line-height:1.7}.cc-popover{position:relative}.cc-popover-panel{position:absolute;top:calc(100% + var(--spacing) * 2);z-index:25;inline-size:min(300px,calc(100vw - var(--spacing) * 8));padding:calc(var(--spacing) * 4);background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg)}.cc-popover-start{inset-inline-start:0}.cc-popover-end{inset-inline-end:0}.cc-popover-panel h3{margin:0 0 calc(var(--spacing) * 3);font-size:var(--text-sm);font-weight:600}.cc-popover-panel form{display:grid;gap:calc(var(--spacing) * 3)}.cc-content{padding:0 var(--cc-space-page) 12px;min-height:0;flex:1;display:flex;flex-direction:column;overflow:visible}.cc-workspace{position:relative;display:flex;min-height:160px;flex:1;align-items:stretch;gap:16px}.cc-main{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0}.cc-empty{display:flex;align-items:center;justify-content:safe center;flex-direction:column;text-align:center;min-height:0;overflow-y:auto;padding:35px;flex:1;border-top:1px solid var(--border)}.cc-empty-icon{color:var(--accent);background:var(--accent-subtle);padding:17px;border-radius:var(--radius-xl)}.cc-empty h3{margin:24px 0 12px;font-size:var(--text-xl);font-weight:600;letter-spacing:-.025em}.cc-empty p{max-width:340px;color:var(--muted);font-size:var(--text-sm);line-height:1.8;margin:0 0 24px}.cc-search-row{margin-bottom:10px}.cc-state-panel{display:flex;align-items:center;justify-content:safe center;flex-direction:column;text-align:center;min-height:0;overflow-y:auto;padding:28px;flex:1}.cc-state-panel h3{font-size:var(--text-xl);font-weight:500;margin:10px 0}.cc-state-panel p{font-size:var(--text-sm);color:var(--muted);line-height:1.8;margin:8px 0 20px}.cc-empty>button+button{margin-top:10px}@container calendar (max-width: 760px){.cc-content{padding-bottom:10px;overflow:visible}.cc-empty{padding:30px 15px}.cc-empty h3{font-size:var(--text-lg)}}.cc-toolbar{display:flex;flex-shrink:0;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;min-height:44px;margin-bottom:8px;padding:2px 0;position:relative;z-index:10}.cc-date-nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.cc-toolbar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}@container calendar (max-width: 760px){.cc-toolbar .cc-popover{position:static}.cc-toolbar{gap:9px}.cc-toolbar-actions{margin-left:auto}}.cc-date-trigger{display:inline-flex;align-items:center;gap:calc(var(--spacing) * 2);border:0;background:transparent;color:inherit;font:inherit;font-size:var(--text-lg);font-weight:600;letter-spacing:var(--tracking-tight);cursor:pointer;padding:calc(var(--spacing) * 1.5);border-radius:var(--radius-md)}@container calendar (max-width: 760px){.cc-date-trigger{font-size:var(--text-sm)}}.cc-event-button:hover{background:var(--accent-subtle)}.cc-event-button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--accent)}.cc-event-status{flex-shrink:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:var(--radius-sm);padding:0 3px;background:var(--bg-elevated);color:var(--text);font-size:var(--text-xs);font-weight:500}.cc-grid-head{position:sticky;top:0;z-index:6;height:60px;background:var(--bg);display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding-right:0}.cc-all-day{position:sticky;top:60px;z-index:6;background:var(--bg);display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));grid-template-rows:minmax(0,1fr);border-bottom:1px solid var(--border);min-height:29px;max-height:35%;padding-right:0}.cc-grid-corner{align-self:center;text-align:center;font-size:var(--text-xs);font-variant-numeric:tabular-nums;color:var(--accent)}.cc-day-heading{border:0;background:transparent;cursor:pointer;font:inherit;display:flex;gap:2px;flex-direction:column;align-items:center;padding:6px 3px;color:var(--muted);font-size:var(--text-xs);height:58px}.cc-date-number{font-size:var(--text-lg);font-weight:500;color:var(--text)}.cc-all-day>span{align-self:center;padding-left:8px;font-size:var(--text-xs);color:var(--muted)}.cc-all-day>div{overflow-y:auto;padding:3px 4px;border-left:1px solid var(--border)}.cc-all-day-event{font-size:var(--text-xs);display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 6px;background:color-mix(in srgb,var(--cc-calendar-color) 9%,var(--bg));border:0;text-align:left}.cc-time-scroll{overflow-y:scroll;scrollbar-width:thin;scrollbar-color:var(--border) transparent;max-height:none;flex:1;scrollbar-gutter:stable}.cc-time-grid{display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));height:var(--cc-day-height)}.cc-hour-labels{position:relative}.cc-hour-labels>span{position:absolute;right:10px;transform:translateY(-50%);font-size:var(--text-xs);font-variant-numeric:tabular-nums;color:var(--muted)}.cc-hour-labels>span:first-child{transform:none}.cc-day-column{position:relative;border-left:1px solid var(--border);background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--cc-hour-height) - 1px),var(--border) calc(var(--cc-hour-height) - 1px),var(--border) var(--cc-hour-height))}.cc-weekend{background-color:color-mix(in srgb,var(--muted) 3%,var(--bg))}.cc-item{position:absolute;display:flex;flex-direction:column;justify-content:flex-start;text-align:left;white-space:normal;align-items:stretch;border-radius:5px;font-size:var(--text-sm);line-height:1.35;padding:6px 7px;color:var(--text);min-width:0;z-index:2;-webkit-appearance:none;-moz-appearance:none;appearance:none;font-family:inherit;font-weight:400;cursor:pointer}.cc-item-title{display:flex;gap:4px;align-items:flex-start;font-weight:600}.cc-item-title svg{flex-shrink:0;margin-top:1px}.cc-item-title>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cc-item-meta{display:flex;gap:4px;align-items:center;margin-top:3px}.cc-item-time{display:block;font-size:var(--text-xs);color:var(--muted);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cc-item-meta .cc-event-status{flex-shrink:1;min-width:0}.cc-item-meta .cc-event-status+.cc-item-time{min-width:min(5ch,100%);text-overflow:clip}.cc-item-event{--cc-lane-gap: min(4px, calc(var(--cc-lane-width) / 8));padding-left:min(10px,calc(var(--cc-lane-width) / 4));padding-right:min(7px,calc(var(--cc-lane-width) / 8));border:0;background:color-mix(in srgb,var(--cc-calendar-color) 9%,var(--bg));overflow:hidden}.cc-item-event-short{padding-block:4px;padding-left:min(7px,calc(var(--cc-lane-width) / 8));background:var(--bg)}.cc-item-event:before{content:"";position:absolute;top:0;left:0;width:3px;height:100%;border-radius:var(--radius-sm);background:var(--cc-calendar-color)}.cc-item-event-short:before{height:var(--cc-span)}.cc-now-line{position:absolute;left:0;right:0;height:1px;background:var(--accent);z-index:1;pointer-events:none}.cc-now-line:before{content:"";position:absolute;left:-3px;top:-3px;width:7px;height:7px;background:var(--accent);border-radius:50%}.cc-time-axis-note{margin:6px 0;color:var(--muted);font-size:var(--text-xs)}.cc-day-clock{position:absolute;width:54px;text-align:right;right:3px;transform:translateY(-100%);font-size:var(--text-xs);line-height:12px;color:var(--muted);pointer-events:none}.cc-day-clock:first-child{transform:none}.cc-day-clock>span{display:block;white-space:nowrap}.cc-month-view{height:100%;overflow:auto}.cc-month-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));position:sticky;top:0;z-index:1;background:var(--bg);text-align:center;font-size:var(--text-xs);color:var(--muted);padding:10px 0;border-bottom:1px solid var(--border)}.cc-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));min-height:calc(100% - 38px);grid-template-rows:repeat(6,minmax(100px,1fr))}.cc-month-cell{position:relative;min-width:0;padding:5px;border-right:1px solid var(--border);border-bottom:1px solid var(--border)}.cc-month-cell:nth-child(7n){border-right:0}.cc-month-day{display:block;width:27px;height:27px;border:0;background:transparent;color:inherit;border-radius:50%;font-size:var(--text-xs);cursor:pointer;margin-bottom:3px;padding:0}.cc-outside-month .cc-month-day{color:var(--muted)}.cc-outside-month{background:color-mix(in srgb,var(--border) 15%,transparent)}.cc-month-item{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 4px;align-items:center;text-align:left;padding:4px;margin-bottom:3px;border:0;border-left:2px solid var(--cc-calendar-color);border-radius:var(--radius-sm);color:inherit;background:color-mix(in srgb,var(--cc-calendar-color) 7%,transparent);font:inherit;font-size:var(--text-xs);cursor:pointer}.cc-month-item .cc-event-status{grid-column:1 / -1;justify-self:start}.cc-month-item span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cc-month-item-time{flex-shrink:0;color:var(--muted);font-size:var(--text-xs)}.cc-month-more{border:0;background:transparent;color:var(--muted);font-size:var(--text-xs);padding:3px;cursor:pointer}@container calendar (max-width: 760px){.cc-month-cell{padding:3px}.cc-month-item-time{display:none}.cc-month-item span:last-child{grid-column:1 / -1}}.cc-month-add{position:absolute;top:6px;right:6px;border:0;padding:4px;border-radius:var(--radius-sm);color:var(--muted);background:transparent;cursor:pointer}.cc-month-add:hover{background:var(--accent-subtle);color:var(--text)}.cc-year-view{height:100%;overflow:auto;padding:18px}.cc-year-note{font-size:var(--text-xs);color:var(--muted);margin:0 0 18px}.cc-year-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.cc-year-month{border:1px solid transparent;border-radius:var(--radius-lg);background:transparent;color:inherit;text-align:left;padding:10px;cursor:pointer;font:inherit}.cc-year-month:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 4%,transparent)}.cc-year-month:focus-visible{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 4%,transparent)}.cc-year-month-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.cc-year-month-heading strong{font-size:var(--text-sm)}.cc-year-month-heading small{color:var(--muted);font-size:var(--text-xs)}.cc-mini-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;gap:1px 0}.cc-mini-grid>span{min-height:18px;line-height:18px;position:relative;font-size:var(--text-xs)}.cc-mini-weekday{color:var(--muted)}.cc-occupied-day:after{content:"";position:absolute;bottom:0;left:calc(50% - 1.5px);width:3px;height:3px;border-radius:50%;background:var(--accent)}@container calendar (max-width: 900px){.cc-year-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}}@container calendar (max-width: 760px){.cc-year-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cc-year-view{padding:10px}}.cc-agenda{width:100%;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent;scrollbar-gutter:stable;max-height:none;flex:1}.cc-agenda section{margin-bottom:25px}.cc-agenda h3{display:flex;align-items:center;gap:8px;font-size:var(--text-sm);font-weight:600;padding:14px 2px 11px;margin:0;border-bottom:1px solid var(--border)}.cc-agenda h3>span{font-size:var(--text-xs);color:var(--muted);font-weight:400}.cc-agenda-item{display:grid;grid-template-columns:112px minmax(0,1fr) auto;align-items:center;background:transparent;color:var(--text);font:inherit;cursor:pointer;width:100%;text-align:left;border:0;border-bottom:1px solid var(--border);border-radius:0;padding:12px 8px;gap:4px 16px}.cc-agenda-time{width:auto;flex-shrink:0;font-size:var(--text-xs);color:var(--muted);font-variant-numeric:tabular-nums}.cc-agenda-title{display:flex;align-items:center;gap:8px;flex:1;min-width:0;font-size:var(--text-sm);overflow-wrap:anywhere}.cc-agenda-source,.cc-agenda-delivery{grid-column:2;font-size:var(--text-xs)}.cc-agenda-month{font-size:var(--text-sm);font-weight:600;margin:18px 0 4px;color:var(--muted)}.cc-agenda-month:first-child{margin-top:0}.cc-agenda-source{grid-row:2;color:var(--muted)}.cc-agenda-delivery{color:var(--accent)}.cc-agenda-item>svg{grid-column:3;grid-row:1}@container calendar (max-width: 760px){.cc-agenda-item{grid-template-columns:1fr auto;gap:6px}.cc-agenda-time,.cc-agenda-title{grid-column:1}.cc-agenda-source,.cc-agenda-delivery{grid-column:1;grid-row:auto}.cc-agenda-item>svg{grid-column:2}}.cc-detail{width:var(--cc-detail-width);flex:0 0 var(--cc-detail-width);background:var(--card);border-left:1px solid var(--border);padding:18px 20px;overflow-y:auto;max-height:none}.cc-detail-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.cc-kind-label{display:flex;align-items:center;gap:6px;font-size:var(--text-xs);color:var(--accent)}.cc-detail h2{font-size:var(--text-xl);letter-spacing:-.03em;line-height:1.4;font-weight:600;margin:12px 0 18px;overflow-wrap:anywhere}.cc-detail h2:focus{outline:none}.cc-description{font-size:var(--text-sm);color:var(--muted);line-height:1.8;margin:17px 0 22px}.cc-detail dl{display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px 12px;font-size:var(--text-sm);padding:16px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin:0}.cc-detail dt{color:var(--muted);display:flex;gap:6px;align-items:center}.cc-detail dd{margin:0;overflow-wrap:anywhere}.cc-detail-bottom{padding-top:16px;margin:24px 0 0;border-top:1px solid var(--border);font-size:var(--text-xs);color:var(--muted)}.cc-detail-overlay .cc-detail{position:absolute;z-index:8;right:0;top:0;bottom:0;width:min(var(--cc-detail-width),100%);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg)}@container calendar (max-width: 760px){.cc-detail-overlay .cc-detail{width:100%}}.cc-detail .cc-inline-actions{margin-top:18px}.cc-date-badge{display:inline-grid;place-items:center;justify-self:center;flex-shrink:0;position:relative;width:27px;height:27px;border-radius:50%}.cc-date-badge-mini{width:18px;height:18px}.cc-date-badge.cc-date-badge-today{background:var(--accent);color:var(--accent-fg)}.cc-editor{container:editor / inline-size;padding:0;position:fixed;inset:0 0 0 auto;margin:0;width:min(460px,100vw);height:100dvh;max-height:100dvh;max-width:100vw;border:0;border-left:1px solid var(--border);background:var(--card);color:var(--text);box-shadow:var(--shadow-lg);overflow:hidden}.cc-editor[open]{display:flex;flex-direction:column}.cc-editor::backdrop{background:color-mix(in srgb,var(--bg) 60%,transparent);-webkit-backdrop-filter:blur(var(--blur-md));backdrop-filter:blur(var(--blur-md))}.cc-editor form{display:flex;flex-direction:column;min-height:0;margin:0;height:100%}.cc-editor-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(var(--spacing) * 6);border-bottom:1px solid var(--border);flex-shrink:0}.cc-editor-header h2{display:flex;gap:8px;align-items:center;font-size:var(--text-xl);font-weight:600;margin:12px 0 0}.cc-editor-body{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:var(--cc-space-field);padding:calc(var(--spacing) * 6);flex:1;overflow-y:auto;min-height:0}.cc-editor-body>h3{font-size:var(--text-base);font-weight:600;margin:0}.cc-editor-body>p{margin:0}.cc-editor form>:is(.cc-editor-confirm,.cc-inline-error){margin:0 calc(var(--spacing) * 6) calc(var(--spacing) * 2)}.cc-editor-footer{position:static;bottom:0;padding:calc(var(--spacing) * 4) calc(var(--spacing) * 6);border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--card);flex-shrink:0}.cc-editor-footer>div{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}.cc-editor-confirm{border:1px solid var(--border);padding:15px;background:var(--accent-subtle);border-radius:var(--radius-md);font-size:var(--text-sm)}.cc-editor-confirm p{color:var(--muted);font-size:var(--text-xs);line-height:1.7}.cc-operation-state{display:grid;gap:calc(var(--spacing) * 2);padding:12px;border:1px solid var(--border);border-radius:var(--radius-md);font-size:var(--text-sm);line-height:1.6}.cc-operation-state>p{margin:0}@container editor (max-width: 400px){.cc-editor-header,.cc-editor-body{padding:calc(var(--spacing) * 4)}.cc-editor form>:is(.cc-editor-confirm,.cc-inline-error){margin-inline:calc(var(--spacing) * 4)}.cc-editor-footer{padding:calc(var(--spacing) * 4)}}@media(max-height:400px){.cc-editor form>:is(.cc-editor-header,.cc-editor-body,.cc-editor-footer){padding-block:8px}}.cc-editor-fields{border:0;padding:0;margin:0;min-width:0;display:grid;gap:var(--cc-space-field)}.cc-time-field{display:grid;gap:calc(var(--spacing) * 1.5);min-width:0}.cc-time-choice{display:grid;gap:var(--spacing);margin:0;font-size:var(--text-xs);color:var(--muted)}.cc-calendar-choices{display:grid;gap:var(--spacing)}.cc-connection-group{display:grid;gap:calc(var(--spacing) * 2)}.cc-connection-group>button{justify-self:start}.cc-connection-group+.cc-connection-group{padding-block-start:calc(var(--spacing) * 3);border-block-start:1px solid var(--border)}.cc-connection-group h4{font-size:var(--text-sm);font-weight:500;margin:0}.cc-settings-content{max-inline-size:800px}.cc-settings-row{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--spacing) * 4)}.cc-settings-row-content{min-inline-size:0;overflow-wrap:anywhere}.cc-settings-row-action{flex-shrink:0}.cc-proposal-toggle{display:flex;gap:calc(var(--spacing) * 3);align-items:center;color:var(--muted);font-size:var(--text-xs)}.cc-proposal-example{max-width:560px}.cc-proposal-example blockquote{margin:0;padding-left:12px;border-left:2px solid var(--border);font-size:var(--text-sm);line-height:1.7}.cc-hook-command{font-size:var(--text-xs);white-space:pre-wrap;overflow-wrap:anywhere;padding:12px;background:var(--accent-subtle);border-radius:var(--radius-md)}', Bu = 4e3, Ju = 4;
function ah() {
  rl();
  const t = le(qt()), { name: e } = Zt(), [n, r] = L(""), [o, i] = L(null), a = le(0), s = yt(
    async (c) => {
      const l = ++a.current;
      try {
        const { timezone: d } = Mu(
          await t.current.get(`/api/apps/${e}/calendar/timezone`)
        );
        return l === a.current && (r(d), i(null)), d;
      } catch (d) {
        const u = ie("timezone.loadError"), f = d instanceof Error && "status" in d && d.status === 404;
        throw l === a.current && (c && f ? c() : i(u)), new sn(u);
      }
    },
    [e]
  );
  return Ye(() => {
    if (n) return;
    let c = 0, l;
    const d = () => {
      l = window.setTimeout(u, Bu);
    }, u = () => {
      window.clearTimeout(l);
      const f = !o && c < Ju;
      c++, s(f ? d : void 0).catch(() => {
      });
    };
    return o ? window.addEventListener("focus", u) : u(), () => {
      a.current++, window.clearTimeout(l), window.removeEventListener("focus", u);
    };
  }, [s, n, o]), n ? /* @__PURE__ */ p(eh, { timezone: n, refreshTimezone: s }) : /* @__PURE__ */ E("div", { className: "cc-calendar", children: [
    /* @__PURE__ */ p("style", { children: ml }),
    /* @__PURE__ */ p("p", { role: "status", children: ze(o) || v("common.loadingCalendar") }),
    o && /* @__PURE__ */ p(U, { onClick: () => void s().catch(() => {
    }), children: v("common.checkAgain") })
  ] });
}
function eh({
  timezone: t,
  refreshTimezone: e
}) {
  const n = rl(), r = jo(), o = le(qt()), { name: i } = Zt(), { openChat: a } = Ml(), s = `/api/apps/${i}`, [c, l] = L(() => /* @__PURE__ */ new Date()), [d] = L(() => fa(yi(/* @__PURE__ */ new Date(), t))), [u, f] = L(() => yi(/* @__PURE__ */ new Date(), t)), [g, y] = L("week"), [w, x] = L("calendar"), [b, k] = L(
    () => new URLSearchParams(window.location.search).get("view") === "drafts" ? "proposals" : "calendar"
  ), [C, M] = L(null), [_, N] = L(), [O, j] = L(null), V = O == null ? void 0 : O.undo, X = yt(
    (S, De = "info") => {
      j(S ? { notice: S, tone: De } : null);
    },
    []
  ), Z = le(!1), [P, B] = L(!1), H = Bc(u, g, d, w), oe = ye(d, H.first), W = ye(d, H.end), { start: Q, end: I } = fu(
    ae(oe),
    ae(W),
    t
  ), {
    records: ee,
    events: ge,
    connections: ve,
    connectionsLoading: mn,
    externalLoading: Me,
    recordError: xe,
    eventError: we,
    connectionError: Ae,
    recordsLoading: Kt,
    refreshing: Tn,
    preferences: Gt,
    preferencesReady: Mt,
    preferencesLoading: pt,
    loadRecords: F,
    loadConnection: ne,
    loadPreferences: R,
    recordChanged: be,
    deliveryChanged: _n,
    refreshTimezone: si,
    refresh: xr
  } = Lu(Q, I, e, X);
  Ye(() => {
    const S = window.setInterval(() => l(/* @__PURE__ */ new Date()), 6e4);
    return () => window.clearInterval(S);
  }, []);
  const Ea = !pt && Gt.showCrew, ka = xo(
    () => Gu(ee, d, H, t, Ea, ve),
    [
      ee,
      d,
      H.first,
      H.end,
      t,
      Ea,
      ve,
      n
    ]
  ), Ta = xo(
    () => ge.flatMap((S) => hl(S, d, H, t)),
    [ge, d, H.first, H.end, t, n]
  ), _a = xo(
    () => Vu(ka, Ta),
    [ka, Ta]
  ), fl = Math.floor(zt(ae(u), d) / 7), gl = cn(c, t), pl = {
    day: zt(gl.slice(0, 10), d),
    instant: c.toISOString()
  };
  function Ma(S = { date: u }) {
    if (!Mt) {
      X(ie("editor.destinationLoading"));
      return;
    }
    M({ key: crypto.randomUUID(), kind: "new", seed: S });
  }
  function ci(S) {
    if (!_e(S, "edit")) {
      vo(S);
      return;
    }
    if (_e(S, "accept") && !Mt) {
      X(ie("editor.destinationLoading"));
      return;
    }
    M({
      key: crypto.randomUUID(),
      kind: S.status === "proposed" ? "proposal" : "edit",
      item: S
    });
  }
  function vo(S, De = !1) {
    M({
      key: crypto.randomUUID(),
      item: S,
      kind: "delivery",
      startImmediately: De
    });
  }
  function yl(S) {
    f(yi(S.start, t)), k("calendar"), N({
      id: `draft:${S.id}@${zt(cn(S.start, t).slice(0, 10), d)}`,
      serial: Date.now()
    }), ci(S);
  }
  async function vl(S) {
    S.status === "confirmed" && S.destination.connectionId !== "crew" ? vo(S, !0) : M(null), await be(S);
  }
  async function li(S, De) {
    if (!Z.current) {
      Z.current = !0, B(!0);
      try {
        const Ee = Zn(
          await o.current.post(`${s}/calendar/items/${S.id}/${De}`, {
            revision: S.revision
          })
        );
        De === "delete" ? (j({
          notice: ie("common.eventDeleted"),
          tone: "info",
          undo: Ee.item
        }), M((Vt) => (Vt == null ? void 0 : Vt.key) === (C == null ? void 0 : C.key) ? null : Vt)) : X(ie("common.eventRestored")), await be(Ee.item);
      } finally {
        Z.current = !1, B(!1);
      }
    }
  }
  function Na(S) {
    li(S, "restore").catch(
      (De) => X(Oe(De), "error")
    );
  }
  function Ra(S) {
    S != null && S.startsWith("dashboard:") && a({ slotKey: S.slice(10) });
  }
  async function wl(S) {
    try {
      const De = Zn(
        await o.current.post(`${s}/calendar/items/${S.id}/dismiss`, {
          revision: S.revision
        })
      );
      await be(De.item);
    } catch (De) {
      X(Oe(De), "error");
    }
  }
  function bl(S) {
    var Oa, $a;
    const De = _a.find((Cr) => Cr.id === S);
    if (!De) return null;
    const Ee = ee.find((Cr) => Cr.id === De.itemId), Vt = (Ee == null ? void 0 : Ee.origin.sessionKey) || (($a = (Oa = De.providerEvent) == null ? void 0 : Oa.origin) == null ? void 0 : $a.sessionKey);
    return /* @__PURE__ */ E("div", { className: "cc-inline-actions", children: [
      (Vt == null ? void 0 : Vt.startsWith("dashboard:")) && /* @__PURE__ */ p(U, { onClick: () => Ra(Vt), children: v("common.returnToConversation") }),
      De.storage !== "external" && Ee && _e(Ee, "edit") && /* @__PURE__ */ p(U, { onClick: () => ci(Ee), children: _e(Ee, "accept") ? v("common.reviewAndSave") : v("common.edit") }),
      (Ee == null ? void 0 : Ee.status) === "confirmed" && Ee.destination.connectionId !== "crew" && /* @__PURE__ */ p(U, { onClick: () => vo(Ee), children: v("common.externalSaveStatus") }),
      De.storage !== "external" && Ee && _e(Ee, "delete") && /* @__PURE__ */ p(
        U,
        {
          danger: !0,
          disabled: P,
          onClick: () => void li(Ee, "delete").catch(
            (Cr) => X(Oe(Cr), "error")
          ),
          children: v("common.delete")
        }
      )
    ] });
  }
  const di = ee.filter((S) => S.status === "proposed" && !S.deletedAt), xl = Kt || xe && !di.length ? void 0 : di.length, Cl = Kt ? "loading" : pt || Me ? "partial" : "ready";
  return /* @__PURE__ */ E("div", { className: "cc-calendar", children: [
    /* @__PURE__ */ p("style", { children: ml }),
    /* @__PURE__ */ p("header", { className: "cc-app-header", children: /* @__PURE__ */ p(
      Rl,
      {
        title: /* @__PURE__ */ p("h1", { className: "cc-app-title", children: "Calendar" }),
        subtitle: t,
        actions: /* @__PURE__ */ E(ln, { children: [
          /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(
            U,
            {
              "aria-label": v("common.refreshEvents"),
              disabled: Tn,
              onClick: xr,
              children: /* @__PURE__ */ p(Wl, { size: 14 })
            }
          ) }),
          /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ E(U, { disabled: !Mt, onClick: () => Ma(), children: [
            /* @__PURE__ */ p(Fs, { size: 15 }),
            v("common.addEvent")
          ] }) }),
          /* @__PURE__ */ p(vt, { children: /* @__PURE__ */ p(
            U,
            {
              "aria-label": v("common.calendarSettings"),
              "aria-pressed": b === "settings",
              onClick: () => k(b === "settings" ? "calendar" : "settings"),
              children: /* @__PURE__ */ p(Gl, { size: 16 })
            }
          ) })
        ] })
      }
    ) }),
    /* @__PURE__ */ p("nav", { className: "cc-work-nav", "aria-label": v("navigation.label"), children: /* @__PURE__ */ p(
      zs,
      {
        ariaLabel: v("navigation.label"),
        layoutId: r,
        collapse: !1,
        value: b,
        onChange: k,
        segments: [
          { key: "calendar", label: v("common.calendar") },
          {
            key: "proposals",
            label: v("navigation.proposals"),
            count: xl
          },
          { key: "activity", label: v("navigation.activity") }
        ]
      }
    ) }),
    O && /* @__PURE__ */ E(
      "div",
      {
        className: `cc-feedback ${O.tone === "error" ? "cc-feedback--error" : ""}`,
        role: O.tone === "error" ? "alert" : "status",
        children: [
          O.tone === "error" && /* @__PURE__ */ p(ja, { size: 16, "aria-hidden": "true" }),
          ze(O.notice),
          V && /* @__PURE__ */ p(U, { disabled: P, onClick: () => Na(V), children: v("common.undo") }),
          /* @__PURE__ */ p(
            U,
            {
              "aria-label": v("common.dismissMessage"),
              onClick: () => X(null),
              children: "×"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ p(
      "div",
      {
        className: "cc-route-panel",
        hidden: b !== "calendar",
        role: "region",
        "aria-label": v("common.calendar"),
        children: /* @__PURE__ */ p(
          xu,
          {
            timezone: t,
            items: _a,
            weekStart: d,
            referenceTime: pl,
            view: g,
            layout: w,
            onView: y,
            onLayout: x,
            focusDate: u,
            onFocusDate: f,
            offset: fl,
            jump: _,
            status: Cl,
            refreshing: Tn,
            onReload: xr,
            onAdd: Ma,
            eventActions: bl,
            loadError: (xe || we || Ae) && /* @__PURE__ */ E("div", { className: "cc-feedback cc-feedback--error", role: "alert", children: [
              /* @__PURE__ */ p(ja, { size: 16, "aria-hidden": "true" }),
              Eu(xe, we, Ae),
              /* @__PURE__ */ p(U, { disabled: Tn, onClick: xr, children: v("common.checkAgain") })
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ E(Ol, { title: v("common.settings"), hidden: b !== "settings", children: [
      b === "settings" && /* @__PURE__ */ p(Qu, {}),
      Mt && /* @__PURE__ */ p(
        zu,
        {
          value: Gt,
          connections: ve,
          onRefresh: R
        }
      ),
      /* @__PURE__ */ p(
        Pu,
        {
          loading: mn,
          connections: ve,
          error: Ae,
          onRefresh: ne
        }
      )
    ] }),
    b === "proposals" && /* @__PURE__ */ p(Eo, { label: v("navigation.proposals"), children: /* @__PURE__ */ p(
      Uu,
      {
        loading: Kt,
        drafts: di,
        timezone: t,
        error: xe,
        onRefresh: () => void F(),
        onSelect: yl,
        onDismiss: (S) => void wl(S),
        onOrigin: Ra
      }
    ) }),
    b === "activity" && /* @__PURE__ */ p(
      Hu,
      {
        loading: Kt,
        records: ee,
        error: xe,
        trashBusy: P,
        onOpenDelivery: vo,
        onRestore: Na
      }
    ),
    C && (C.kind === "delivery" ? /* @__PURE__ */ p(
      Ku,
      {
        connections: ve,
        refreshTimezone: si,
        item: C.item,
        timezone: t,
        startImmediately: C.startImmediately,
        onClose: () => M(null),
        onChanged: _n,
        onEdit: ci,
        deleteDisabled: P,
        onDelete: (S) => li(S, "delete")
      },
      C.key
    ) : /* @__PURE__ */ p(
      Au,
      {
        editor: C,
        refreshTimezone: si,
        date: u,
        timezone: t,
        connections: ve,
        defaultDestination: Gt.defaultDestination,
        onClose: () => M(null),
        onSaved: vl
      },
      C.key
    ))
  ] });
}
export {
  ah as default
};
