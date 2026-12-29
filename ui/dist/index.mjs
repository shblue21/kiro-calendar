var Al = Object.defineProperty;
var jl = (t, e, n) => e in t ? Al(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Ln = (t, e, n) => jl(t, typeof e != "symbol" ? e + "" : e, n);
import { jsx as p, jsxs as k, Fragment as Yt } from "react/jsx-runtime";
import { useId as Vo, useRef as de, useState as Y, useLayoutEffect as Wr, useCallback as dt, Fragment as Fl, useEffect as Me, useMemo as No } from "react";
import { useLanguageGeneration as ql, activeLocale as Hl, useAppApi as mn, useAppInfo as fn, useChatLauncher as Zl } from "@kirocrew/app-sdk";
import { Badge as na, Input as Xo, Btn as F, SegmentedControl as Qs, Toggle as Wl, PageHeader as Kl } from "@kirocrew/app-sdk/ui";
import * as Fa from "lucide-react";
function $o({ label: t, hidden: e = !1, children: n }) {
  return /* @__PURE__ */ p("section", { className: "cc-workspace-page", "aria-label": t, hidden: e, children: n });
}
function co({
  title: t,
  actions: e,
  description: n,
  children: r
}) {
  const o = Vo();
  return /* @__PURE__ */ k("section", { className: "cc-section", "aria-labelledby": o, children: [
    /* @__PURE__ */ k("header", { className: "cc-section-header", children: [
      /* @__PURE__ */ p("h3", { id: o, children: t }),
      e && /* @__PURE__ */ p("div", { className: "cc-section-actions", children: e })
    ] }),
    /* @__PURE__ */ k("div", { className: "cc-section-body", children: [
      n && /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: n }),
      r
    ] })
  ] });
}
function _i({
  title: t,
  children: e
}) {
  return /* @__PURE__ */ k("details", { className: "cc-disclosure", children: [
    /* @__PURE__ */ p("summary", { children: t }),
    /* @__PURE__ */ p("div", { className: "cc-disclosure-body", children: e })
  ] });
}
function Gl({
  title: t,
  hidden: e,
  children: n
}) {
  return /* @__PURE__ */ p($o, { label: t, hidden: e, children: /* @__PURE__ */ k("div", { className: "cc-settings-content", children: [
    /* @__PURE__ */ p("header", { className: "cc-page-heading", children: /* @__PURE__ */ p("h2", { children: t }) }),
    n
  ] }) });
}
function qa({
  children: t,
  action: e
}) {
  return /* @__PURE__ */ k("div", { className: "cc-settings-row", children: [
    /* @__PURE__ */ p("div", { className: "cc-settings-row-content", children: t }),
    /* @__PURE__ */ p("div", { className: "cc-settings-row-action", children: e })
  ] });
}
function kt({ children: t }) {
  return /* @__PURE__ */ p("div", { className: "cc-control-cell", children: t });
}
function Bs({
  field: t,
  action: e,
  meta: n,
  fieldMaxWidth: r
}) {
  return /* @__PURE__ */ k("div", { className: "cc-control-row", children: [
    /* @__PURE__ */ p("div", { className: "cc-control-field", style: { maxInlineSize: r }, children: /* @__PURE__ */ p(kt, { children: t }) }),
    n != null && /* @__PURE__ */ p("span", { className: "cc-control-meta", children: n }),
    /* @__PURE__ */ p(kt, { children: e })
  ] });
}
function Vl() {
  const t = de(null), [e, n] = Y(0);
  return Wr(() => {
    const r = t.current;
    if (!r) return;
    const o = new ResizeObserver(([a]) => n(a.contentRect.width)), i = getComputedStyle(r);
    return n(
      r.clientWidth - parseFloat(i.paddingLeft) - parseFloat(i.paddingRight)
    ), o.observe(r), () => o.disconnect();
  }, []), { ref: t, width: e };
}
const Kr = Object.freeze({
  hourHeightPx: 64,
  minimumEventHeightPx: 42,
  compactEventThresholdPx: 46,
  minimumDurationMarkPx: 2
}), Dn = 64;
function Mi(t, e) {
  return Math.round(t * e.hourHeightPx * Dn / 60);
}
function bi(t) {
  return Math.round(t * Dn);
}
function nr(t, e = Kr) {
  return Mi(t, e) / Dn;
}
function Xl(t, e = Kr) {
  const n = Mi(t.start, e), o = Math.max(
    n,
    Mi(t.end ?? t.start, e)
  ) - n, i = Math.max(o, bi(e.minimumEventHeightPx)), a = Math.max(o, bi(e.minimumDurationMarkPx)), s = n + Math.max(i, a);
  return {
    topUnit: n,
    occupiedEndUnit: s,
    topPx: n / Dn,
    heightPx: i / Dn,
    durationHeightPx: o / Dn,
    durationMarkHeightPx: a / Dn,
    occupiedHeightPx: (s - n) / Dn,
    compact: o < bi(e.compactEventThresholdPx)
  };
}
function Ql(t, e = Kr) {
  const n = [...t].filter((c) => !c.allDay).sort((c, l) => c.start - l.start), r = [];
  let o = [], i = [], a = -1;
  const s = () => {
    const c = Math.max(1, ...i.map((l) => l.lane + 1));
    i.forEach((l) => l.lanes = c), i = [];
  };
  return n.forEach((c) => {
    const l = Xl(c, e);
    l.topUnit >= a && (s(), o = []), o = o.filter((g) => g.end > l.topUnit);
    let d = 0;
    for (; o.some((g) => g.lane === d); ) d++;
    const u = l.occupiedEndUnit;
    o.push({ end: u, lane: d }), a = Math.max(a, u);
    const f = { item: c, lane: d, lanes: 1, geometry: l };
    r.push(f), i.push(f);
  }), s(), r;
}
const Ha = Object.freeze({
  listBelowPx: 760,
  dockDetailAbovePx: 1440
}), Bl = {
  "timezone.loadError": "Could not read the system time zone.",
  "common.loadingCalendar": "Loading calendar…",
  "common.checkAgain": "Check again",
  "calendar.loadError": "Could not load events. {error}",
  "calendar.connectionLoadError": "Could not load calendar connections. External events may be missing from this view. {error}",
  "settings.loadError": "Could not load calendar preferences. {error}",
  "calendar.lookupError": "Event lookup failed. {error}",
  "editor.titleTooLong": "Use no more than 120 characters for the title.",
  "editor.notesTooLong": "Use no more than 2,000 characters for the description.",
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
  "calendar.savedOnDate": "Event saved for {date}.",
  "calendar.savedOnDifferentDay": "Event saved. It starts on {date}. The calendar groups it under {displayDate}.",
  "calendar.savedOutsideRange": "Event saved for {date}. It’s outside the current view.",
  "calendar.savedOutsideSearch": "Event saved. It doesn’t match your current search.",
  "calendar.savedCrewHidden": "Event saved. Crew Calendar is hidden in Settings.",
  "calendar.savedEventsHidden": "Event saved. Events and drafts are hidden in the Show menu.",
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
  "calendar.clockChangeNotice": "Check the time labels for each day. The + or − value below a time is its UTC offset.",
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
  "time.invalid": "This date or time doesn’t exist. Choose a different date or time.",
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
  "editor.eventTooLong": "Events can last up to 7 days (168 hours). Shorten the event and try again.",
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
  "delivery.calendarHidden": "If the event doesn’t appear in Crew, check that this calendar is selected under Settings → External calendar connections.",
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
};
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
    const v = h.__decideRounding(e, g, c, s);
    if ((v === 1 || v === 0 && (1 & f) == 1) && (f = f + 1 >>> 0, f === 0 && (d++, d >>> 20 != 0 && (d = 0, a++, 1023 < a)))) return e.sign ? -1 / 0 : 1 / 0;
    const b = e.sign ? -2147483648 : 0;
    return a = a + 1023 << 20, h.__kBitConversionInts[h.__kBitConversionIntHigh] = b | a | d, h.__kBitConversionInts[h.__kBitConversionIntLow] = f, h.__kBitConversionDouble[0];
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
      const v = [], b = [];
      let x = !1;
      do {
        let w = 0, E = 0;
        for (; ; ) {
          let C;
          if (a - 48 >>> 0 < f) C = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) C = (32 | a) - 87;
          else {
            x = !0;
            break;
          }
          if (E += c, w = w << c | C, ++i === o) {
            x = !0;
            break;
          }
          if (a = e.charCodeAt(i), 30 < E + c) break;
        }
        v.push(w), b.push(E);
      } while (!x);
      h.__fillFromParts(u, v, b);
    } else {
      u.__initializeDigits();
      let v = !1, b = 0;
      do {
        let x = 0, w = 1;
        for (; ; ) {
          let C;
          if (a - 48 >>> 0 < f) C = a - 48;
          else if ((32 | a) - 97 >>> 0 < g) C = (32 | a) - 87;
          else {
            v = !0;
            break;
          }
          const _ = w * n;
          if (1073741823 < _) break;
          if (w = _, x = x * n + C, b++, ++i === o) {
            v = !0;
            break;
          }
          a = e.charCodeAt(i);
        }
        l = 30 * h.__kBitsPerCharTableMultiplier - 1;
        const E = 0 | (c * b + l >>> h.__kBitsPerCharTableShift) / 30;
        u.__inplaceMultiplyAdd(w, x, E);
      } while (!v);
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
    for (let b = 0; b < r - 1; b++) {
      const x = e.__digit(b), w = (f | x << g) & a;
      d[u--] = h.__kConversionChars[w];
      const E = i - g;
      for (f = x >>> E, g = 30 - E; g >= i; ) d[u--] = h.__kConversionChars[f & a], f >>>= i, g -= i;
    }
    const v = (f | s << g) & a;
    for (d[u--] = h.__kConversionChars[v], f = s >>> i - g; f !== 0; ) d[u--] = h.__kConversionChars[f & a], f >>>= i;
    if (e.sign && (d[u--] = "-"), u != -1) throw new Error("implementation bug");
    return d.join("");
  }
  static __toStringGeneric(e, n, r) {
    const o = e.length;
    if (o === 0) return "";
    if (o === 1) {
      let b = e.__unsignedDigit(0).toString(n);
      return r === !1 && e.sign && (b = "-" + b), b;
    }
    const i = 30 * o - h.__clz30(e.__digit(o - 1)), a = h.__kMaxBitsPerChar[n], s = a - 1;
    let c = i * h.__kBitsPerCharTableMultiplier;
    c += s - 1, c = 0 | c / s;
    const l = c + 1 >> 1, d = h.exponentiate(h.__oneDigit(n, !1), h.__oneDigit(l, !1));
    let u, f;
    const g = d.__unsignedDigit(0);
    if (d.length === 1 && 32767 >= g) {
      u = new h(e.length, !1), u.__initializeDigits();
      let b = 0;
      for (let x = 2 * e.length - 1; 0 <= x; x--) {
        const w = b << 15 | e.__halfDigit(x);
        u.__setHalfDigit(x, 0 | w / g), b = 0 | w % g;
      }
      f = b.toString(n);
    } else {
      const b = h.__absoluteDivLarge(e, d, !0, !0);
      u = b.quotient;
      const x = b.remainder.__trim();
      f = h.__toStringGeneric(x, n, !0);
    }
    u.__trim();
    let v = h.__toStringGeneric(u, n, !0);
    for (; f.length < l; ) f = "0" + f;
    return r === !1 && e.sign && (v = "-" + v), v + f;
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
    const g = 20, v = 29 - c;
    if (v !== (0 | (l - 1) % 30)) throw new Error("implementation bug");
    let b, x = 0;
    if (20 > v) {
      const w = g - v;
      x = w + 32, b = u >>> w, u = u << 32 - w | f >>> w, f <<= 32 - w;
    } else if (v === 20) x = 32, b = u, u = f, f = 0;
    else {
      const w = v - g;
      x = 32 - w, b = u << w | f >>> 32 - w, u = f << w, f = 0;
    }
    if (s >>>= 0, b >>>= 0, s > b) return h.__absoluteGreater(r);
    if (s < b) return h.__absoluteLess(r);
    for (let w = a - 2; 0 <= w; w--) {
      0 < x ? (x -= 30, b = u >>> 2, u = u << 30 | f >>> 2, f <<= 30) : b = 0;
      const E = e.__unsignedDigit(w);
      if (E > b) return h.__absoluteGreater(r);
      if (E < b) return h.__absoluteLess(r);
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
      const u = e.__digit(d), f = 32767 & u, g = u >>> 15, v = h.__imul(f, i), b = h.__imul(f, a), x = h.__imul(g, i), w = h.__imul(g, a);
      l += c + v + s, s = l >>> 30, l &= 1073741823, l += ((32767 & b) << 15) + ((32767 & x) << 15), s += l >>> 30, c = w + (b >>> 15) + (x >>> 15), r.__setDigit(o, 1073741823 & l);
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
      const l = this.__digit(c), d = 32767 & l, u = l >>> 15, f = h.__imul(d, o), g = h.__imul(d, i), v = h.__imul(u, o), b = h.__imul(u, i);
      let x = s + f + a;
      a = x >>> 30, x &= 1073741823, x += ((32767 & g) << 15) + ((32767 & v) << 15), a += x >>> 30, s = b + (g >>> 15) + (v >>> 15), this.__setDigit(c, 1073741823 & x);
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
    for (let v, b = s; 0 <= b; b--) {
      v = 32767;
      const x = u.__halfDigit(b + i);
      if (x !== f) {
        const E = (x << 15 | u.__halfDigit(b + i - 1)) >>> 0;
        v = 0 | E / f;
        let C = 0 | E % f;
        const _ = n.__halfDigit(i - 2), N = u.__halfDigit(b + i - 2);
        for (; h.__imul(v, _) >>> 0 > (C << 16 | N) >>> 0 && (v--, C += f, !(32767 < C)); ) ;
      }
      h.__internalMultiplyAdd(n, v, 0, a, l);
      let w = u.__inplaceSub(l, b, i + 1);
      w !== 0 && (w = u.__inplaceAdd(n, b, i), u.__setHalfDigit(b + i, 32767 & u.__halfDigit(b + i) + w), v--), r && (1 & b ? g = v << 15 : c.__setDigit(b >>> 1, g | v));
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
        const v = e.__digit(g + a + 1);
        d.__setDigit(g, 1073741823 & v << 30 - s | u), u = v >>> s;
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
      const v = 0 - n.__digit(s) - l;
      l = 1 & v >>> 30, a.__setDigit(s, 1073741823 & v);
    }
    for (; s < c; s++) a.__setDigit(s, 0 | 1073741823 & -l);
    let d = c < n.length ? n.__digit(c) : 0;
    const u = e % 30;
    let f;
    if (u == 0) f = 0 - d - l, f &= 1073741823;
    else {
      const g = 32 - u;
      d = d << g >>> g;
      const v = 1 << 32 - g;
      f = v - d - l, f &= v - 1;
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
const bt = h.BigInt(0), Gr = h.BigInt(1), ra = h.BigInt(2), Jl = h.BigInt(10), ed = h.BigInt(24), td = h.BigInt(60), nd = h.BigInt(1e3), lo = h.BigInt(1e6), Ar = h.BigInt(1e9), Js = h.multiply(h.BigInt(3600), Ar), rd = h.multiply(td, Ar), _n = h.multiply(Js, ed);
function Jt(t) {
  return typeof t == "bigint" ? h.BigInt(t.toString(10)) : t;
}
function ec(t) {
  return h.equal(h.remainder(t, ra), bt);
}
function Pn(t) {
  return h.lessThan(t, bt) ? h.unaryMinus(t) : t;
}
function Io(t, e) {
  return h.lessThan(t, e) ? -1 : h.greaterThan(t, e) ? 1 : 0;
}
function $r(t, e) {
  return { quotient: h.divide(t, e), remainder: h.remainder(t, e) };
}
var Za, Wa;
const A = "slot-epochNanoSeconds", j = "slot-iso-date", me = "slot-iso-date-time", pe = "slot-time", T = "slot-calendar", tc = "slot-date-brand", nc = "slot-year-month-brand", rc = "slot-month-day-brand", re = "slot-time-zone", Ve = "slot-years", Xe = "slot-months", ut = "slot-weeks", Qe = "slot-days", Be = "slot-hours", Je = "slot-minutes", et = "slot-seconds", tt = "slot-milliseconds", nt = "slot-microseconds", ht = "slot-nanoseconds", oc = "date", ic = "ym", ac = "md", sc = "time", cc = "datetime", lc = "instant", Qn = "original", ar = "timezone-canonical", Ni = "timezone-original", Ir = "calendar-id", dc = "locale", Oi = "options", uc = /* @__PURE__ */ new WeakMap(), Ri = Symbol.for("@@Temporal__GetSlots");
(Za = globalThis)[Ri] || (Za[Ri] = function(t) {
  return uc.get(t);
});
const Qo = globalThis[Ri], $i = Symbol.for("@@Temporal__CreateSlots");
(Wa = globalThis)[$i] || (Wa[$i] = function(t) {
  uc.set(t, /* @__PURE__ */ Object.create(null));
});
const gn = globalThis[$i];
function st(t, ...e) {
  if (!t || typeof t != "object") return !1;
  const n = Qo(t);
  return !!n && e.every(((r) => r in n));
}
function m(t, e) {
  var r;
  const n = (r = Qo(t)) == null ? void 0 : r[e];
  if (n === void 0) throw new TypeError(`Missing internal slot ${e}`);
  return n;
}
function Z(t, e, n) {
  const r = Qo(t);
  if (r === void 0) throw new TypeError("Missing slots for the given container");
  if (r[e]) throw new TypeError(`${e} already has set`);
  r[e] = n;
}
const Ii = {};
function pn(t, e) {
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
  Li(e, t), Li(`${e}.prototype`, t.prototype);
}
function Li(t, e) {
  const n = `%${t}%`;
  if (Ii[n] !== void 0) throw new Error(`intrinsic ${t} already exists`);
  Ii[n] = e;
}
function Ie(t) {
  return Ii[t];
}
function cr(t, e) {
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
function xi(t, e, n) {
  let r = t, o = n;
  if (r === 0) return o;
  const i = Math.sign(r) || Math.sign(o);
  r = Math.abs(r), o = Math.abs(o);
  const a = r.toPrecision(Math.trunc(1 + Math.log10(r)));
  if (o === 0) return i * Number.parseInt(a + "0".repeat(e), 10);
  const s = a + o.toPrecision(Math.trunc(1 + Math.log10(o))).padStart(e, "0");
  return i * Number.parseInt(s, 10);
}
function Bo(t, e) {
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
function Jo(t, e, n, r, o) {
  return o === "zero" ? t : o === "infinity" ? e : n < 0 ? t : n > 0 ? e : o === "half-zero" ? t : o === "half-infinity" ? e : r ? t : e;
}
class K {
  constructor(e) {
    this.totalNs = Jt(e), this.sec = h.toNumber(h.divide(this.totalNs, Ar)), this.subsec = h.toNumber(h.remainder(this.totalNs, Ar));
  }
  static validateNew(e, n) {
    if (h.greaterThan(Pn(e), K.MAX)) throw new RangeError(`${n} of duration time units cannot exceed ${K.MAX} s`);
    return new K(e);
  }
  static fromEpochNsDiff(e, n) {
    const r = h.subtract(Jt(e), Jt(n));
    return new K(r);
  }
  static fromComponents(e, n, r, o, i, a) {
    const s = h.add(h.add(h.add(h.add(h.add(h.BigInt(a), h.multiply(h.BigInt(i), nd)), h.multiply(h.BigInt(o), lo)), h.multiply(h.BigInt(r), Ar)), h.multiply(h.BigInt(n), rd)), h.multiply(h.BigInt(e), Js));
    return K.validateNew(s, "total");
  }
  abs() {
    return new K(Pn(this.totalNs));
  }
  add(e) {
    return K.validateNew(h.add(this.totalNs, e.totalNs), "sum");
  }
  add24HourDays(e) {
    return K.validateNew(h.add(this.totalNs, h.multiply(h.BigInt(e), _n)), "sum");
  }
  addToEpochNs(e) {
    return h.add(Jt(e), this.totalNs);
  }
  cmp(e) {
    return Io(this.totalNs, e.totalNs);
  }
  divmod(e) {
    const { quotient: n, remainder: r } = $r(this.totalNs, h.BigInt(e));
    return { quotient: h.toNumber(n), remainder: new K(r) };
  }
  fdiv(e) {
    const n = Jt(e), r = h.BigInt(n);
    let { quotient: o, remainder: i } = $r(this.totalNs, r);
    const a = [];
    let s;
    const c = (h.lessThan(this.totalNs, bt) ? -1 : 1) * Math.sign(h.toNumber(n));
    for (; !h.equal(i, bt) && a.length < 50; ) i = h.multiply(i, Jl), { quotient: s, remainder: i } = $r(i, r), a.push(Math.abs(h.toNumber(s)));
    return c * +(Pn(o).toString() + "." + a.join(""));
  }
  isZero() {
    return h.equal(this.totalNs, bt);
  }
  round(e, n) {
    const r = Jt(e);
    if (h.equal(r, Gr)) return this;
    const { quotient: o, remainder: i } = $r(this.totalNs, r), a = h.lessThan(this.totalNs, bt) ? "negative" : "positive", s = h.multiply(Pn(o), r), c = h.add(s, r), l = Io(Pn(h.multiply(i, ra)), r), d = Bo(n, a), u = h.equal(Pn(this.totalNs), s) ? s : Jo(s, c, l, ec(o), d), f = a === "positive" ? u : h.unaryMinus(u);
    return K.validateNew(f, "rounding");
  }
  sign() {
    return this.cmp(new K(bt));
  }
  subtract(e) {
    return K.validateNew(h.subtract(this.totalNs, e.totalNs), "difference");
  }
}
K.MAX = h.BigInt("9007199254740991999999999"), K.ZERO = new K(bt);
const Ka = /[A-Za-z._][A-Za-z._0-9+-]*/, uo = new RegExp(`(?:${/(?:[+-](?:[01][0-9]|2[0-3])(?::?[0-5][0-9])?)/.source}|(?:${Ka.source})(?:\\/(?:${Ka.source}))*)`), hc = /(?:[+-]\d{6}|\d{4})/, Lo = /(?:0[1-9]|1[0-2])/, Si = /(?:0[1-9]|[12]\d|3[01])/, od = new RegExp(`(${hc.source})(?:-(${Lo.source})-(${Si.source})|(${Lo.source})(${Si.source}))`), mc = /(\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?|(\d{2})(?:(\d{2})(?:[.,](\d{1,9}))?)?)?/, fc = /((?:[+-])(?:[01][0-9]|2[0-3])(?::?(?:[0-5][0-9])(?::?(?:[0-5][0-9])(?:[.,](?:\d{1,9}))?)?)?)/, gc = new RegExp(`([zZ])|${fc.source}?`), mr = /\[(!)?([a-z_][a-z0-9_-]*)=([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)\]/g, id = new RegExp([`^${od.source}`, `(?:(?:[tT]|\\s+)${mc.source}(?:${gc.source})?)?`, `(?:\\[!?(${uo.source})\\])?`, `((?:${mr.source})*)$`].join("")), ad = new RegExp([`^[tT]?${mc.source}`, `(?:${gc.source})?`, `(?:\\[!?${uo.source}\\])?`, `((?:${mr.source})*)$`].join("")), sd = new RegExp(`^(${hc.source})-?(${Lo.source})(?:\\[!?${uo.source}\\])?((?:${mr.source})*)$`), cd = new RegExp(`^(?:--)?(${Lo.source})-?(${Si.source})(?:\\[!?${uo.source}\\])?((?:${mr.source})*)$`), Ci = /(\d+)(?:[.,](\d{1,9}))?/, ld = new RegExp(`(?:${Ci.source}H)?(?:${Ci.source}M)?(?:${Ci.source}S)?`), dd = new RegExp(`^([+-])?P${/(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?/.source}(?:T(?!$)${ld.source})?$`, "i"), Mn = 864e5, So = 1e6 * Mn, ud = 6e10, pc = 1e8 * Mn, fr = Ht(pc), Vr = h.unaryMinus(fr), hd = h.add(h.subtract(Vr, _n), Gr), md = h.subtract(h.add(fr, _n), Gr), fd = 146097 * Mn, Ga = -271821, Va = 275760, jr = Date.UTC(1847, 0, 1), gd = ["iso8601", "hebrew", "islamic", "islamic-umalqura", "islamic-tbla", "islamic-civil", "islamic-rgsa", "islamicc", "persian", "ethiopic", "ethioaa", "ethiopic-amete-alem", "coptic", "chinese", "dangi", "roc", "indian", "buddhist", "japanese", "gregory"], pd = /* @__PURE__ */ new Set(["ACT", "AET", "AGT", "ART", "AST", "BET", "BST", "CAT", "CNT", "CST", "CTT", "EAT", "ECT", "IET", "IST", "JST", "MIT", "NET", "NST", "PLT", "PNT", "PRT", "PST", "SST", "VST"]);
function ye(t) {
  return typeof t == "object" && t !== null || typeof t == "function";
}
function ei(t) {
  if (typeof t == "bigint") throw new TypeError("Cannot convert BigInt to number");
  return Number(t);
}
function ti(t) {
  if (typeof t == "symbol") throw new TypeError("Cannot convert a Symbol value to a String");
  return String(t);
}
function q(t) {
  const e = ei(t);
  if (e === 0) return 0;
  if (Number.isNaN(e) || e === 1 / 0 || e === -1 / 0) throw new RangeError("invalid number value");
  const n = Math.trunc(e);
  return n === 0 ? 0 : n;
}
function Xa(t, e) {
  const n = q(t);
  if (n <= 0)
    throw e !== void 0 ? new RangeError(`property '${e}' cannot be a a number less than one`) : new RangeError("Cannot convert a number less than one to a positive integer");
  return n;
}
function Pt(t) {
  const e = ei(t);
  if (Number.isNaN(e)) throw new RangeError("not a number");
  if (e === 1 / 0 || e === -1 / 0) throw new RangeError("infinity is out of range");
  if (!(function(n) {
    if (typeof n != "number" || Number.isNaN(n) || n === 1 / 0 || n === -1 / 0) return !1;
    const r = Math.abs(n);
    return Math.floor(r) === r;
  })(e)) throw new RangeError(`unsupported fractional value ${t}`);
  return e === 0 ? 0 : e;
}
function Xr(t, e) {
  return String(t).padStart(e, "0");
}
function ke(t) {
  if (typeof t != "string") throw new TypeError(`expected a string, not ${String(t)}`);
  return t;
}
function Pi(t, e) {
  if (ye(t)) {
    const n = t == null ? void 0 : t.toString();
    if (typeof n == "string" || typeof n == "number") return n;
    throw new TypeError("Cannot convert object to primitive value");
  }
  return t;
}
const Yi = ["era", "eraYear", "year", "month", "monthCode", "day", "hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], yd = { era: ti, eraYear: q, year: q, month: Xa, monthCode: function(t) {
  const e = ke(Pi(t));
  if (e.length < 3 || e.length > 4 || e[0] !== "M" || "0123456789".indexOf(e[1]) === -1 || "0123456789".indexOf(e[2]) === -1 || e[1] + e[2] === "00" && e[3] !== "L" || e[3] !== "L" && e[3] !== void 0) throw new RangeError(`bad month code ${e}; must match M01-M99 or M00L-M99L`);
  return e;
}, day: Xa, hour: q, minute: q, second: q, millisecond: q, microsecond: q, nanosecond: q, offset: function(t) {
  const e = ke(Pi(t));
  return Tr(e), e;
}, timeZone: it }, vd = { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, gr = [["years", "year", "date"], ["months", "month", "date"], ["weeks", "week", "date"], ["days", "day", "date"], ["hours", "hour", "time"], ["minutes", "minute", "time"], ["seconds", "second", "time"], ["milliseconds", "millisecond", "time"], ["microseconds", "microsecond", "time"], ["nanoseconds", "nanosecond", "time"]], Qa = Object.fromEntries(gr.map(((t) => [t[0], t[1]]))), wd = Object.fromEntries(gr.map((([t, e]) => [e, t]))), Fr = gr.map((([, t]) => t)), pr = { day: So, hour: 36e11, minute: 6e10, second: 1e9, millisecond: 1e6, microsecond: 1e3, nanosecond: 1 }, Po = ["days", "hours", "microseconds", "milliseconds", "minutes", "months", "nanoseconds", "seconds", "weeks", "years"], bd = Intl.DateTimeFormat, Ba = /* @__PURE__ */ new Map();
function yc(t) {
  const e = to(t);
  let n = Ba.get(e);
  return n === void 0 && (n = new bd("en-us", { timeZone: e, hour12: !1, era: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }), Ba.set(e, n)), n;
}
function Ne(t) {
  return st(t, A) && !st(t, re, T);
}
function fe(t) {
  return st(t, Ve, Xe, Qe, Be, Je, et, tt, nt, ht);
}
function ge(t) {
  return st(t, tc);
}
function be(t) {
  return st(t, pe);
}
function he(t) {
  return st(t, me);
}
function Oe(t) {
  return st(t, nc);
}
function wt(t) {
  return st(t, rc);
}
function W(t) {
  return st(t, A, re, T);
}
function D(t, e) {
  if (!e(t)) throw new TypeError("invalid receiver: method called with the wrong type of this-object");
}
function Dr(t) {
  if (st(t, T) || st(t, re)) throw new TypeError("with() does not support a calendar or timeZone property");
  if (be(t)) throw new TypeError("with() does not accept Temporal.PlainTime, use withPlainTime() instead");
  if (t.calendar !== void 0) throw new TypeError("with() does not support a calendar property");
  if (t.timeZone !== void 0) throw new TypeError("with() does not support a timeZone property");
}
function ho(t, e) {
  return e === "never" || e === "auto" && t === "iso8601" ? "" : `[${e === "critical" ? "!" : ""}u-ca=${t}]`;
}
function ni(t) {
  let e, n, r = !1;
  for (mr.lastIndex = 0; n = mr.exec(t); ) {
    const { 1: o, 2: i, 3: a } = n;
    if (i === "u-ca") {
      if (e === void 0) e = a, r = o === "!";
      else if (o === "!" || r) throw new RangeError(`Invalid annotations in ${t}: more than one u-ca present with critical flag`);
    } else if (o === "!") throw new RangeError(`Unrecognized annotation: !${i}=${a}`);
  }
  return e;
}
function Vt(t) {
  const e = id.exec(t);
  if (!e) throw new RangeError(`invalid RFC 9557 string: ${t}`);
  const n = ni(e[16]);
  let r = e[1];
  if (r === "-000000") throw new RangeError(`invalid RFC 9557 string: ${t}`);
  const o = +r, i = +(e[2] ?? e[4] ?? 1), a = +(e[3] ?? e[5] ?? 1), s = e[6] !== void 0, c = +(e[6] ?? 0), l = +(e[7] ?? e[10] ?? 0);
  let d = +(e[8] ?? e[11] ?? 0);
  d === 60 && (d = 59);
  const u = (e[9] ?? e[12] ?? "") + "000000000", f = +u.slice(0, 3), g = +u.slice(3, 6), v = +u.slice(6, 9);
  let b, x = !1;
  e[13] ? (b = void 0, x = !0) : e[14] && (b = e[14]);
  const w = e[15];
  return la(o, i, a, c, l, d, f, g, v), { year: o, month: i, day: a, time: s ? { hour: c, minute: l, second: d, millisecond: f, microsecond: g, nanosecond: v } : "start-of-day", tzAnnotation: w, offset: b, z: x, calendar: n };
}
function vc(t) {
  const e = ad.exec(t);
  let n, r, o, i, a, s, c;
  if (e) {
    c = ni(e[10]), n = +(e[1] ?? 0), r = +(e[2] ?? e[5] ?? 0), o = +(e[3] ?? e[6] ?? 0), o === 60 && (o = 59);
    const l = (e[4] ?? e[7] ?? "") + "000000000";
    if (i = +l.slice(0, 3), a = +l.slice(3, 6), s = +l.slice(6, 9), e[8]) throw new RangeError("Z designator not supported for PlainTime");
  } else {
    let l, d;
    if ({ time: l, z: d, calendar: c } = Vt(t), l === "start-of-day") throw new RangeError(`time is missing in string: ${t}`);
    if (d) throw new RangeError("Z designator not supported for PlainTime");
    ({ hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s } = l);
  }
  if (ai(n, r, o, i, a, s), /[tT ][0-9][0-9]/.test(t)) return { hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
  try {
    const { month: l, day: d } = ia(t);
    Fn(1972, l, d);
  } catch {
    try {
      const { year: l, month: d } = oa(t);
      Fn(l, d, 1);
    } catch {
      return { hour: n, minute: r, second: o, millisecond: i, microsecond: a, nanosecond: s, calendar: c };
    }
  }
  throw new RangeError(`invalid RFC 9557 time-only string ${t}; may need a T prefix`);
}
function oa(t) {
  const e = sd.exec(t);
  let n, r, o, i;
  if (e) {
    o = ni(e[3]);
    let a = e[1];
    if (a === "-000000") throw new RangeError(`invalid RFC 9557 string: ${t}`);
    if (n = +a, r = +e[2], i = 1, o !== void 0 && o !== "iso8601") throw new RangeError("YYYY-MM format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ year: n, month: r, calendar: o, day: i, z: a } = Vt(t), a) throw new RangeError("Z designator not supported for PlainYearMonth");
  }
  return { year: n, month: r, calendar: o, referenceISODay: i };
}
function ia(t) {
  const e = cd.exec(t);
  let n, r, o, i;
  if (e) {
    if (o = ni(e[3]), n = +e[1], r = +e[2], o !== void 0 && o !== "iso8601") throw new RangeError("MM-DD format is only valid with iso8601 calendar");
  } else {
    let a;
    if ({ month: n, day: r, calendar: o, year: i, z: a } = Vt(t), a) throw new RangeError("Z designator not supported for PlainMonthDay");
  }
  return { month: n, day: r, calendar: o, referenceISOYear: i };
}
const wc = new RegExp(`^${uo.source}$`, "i"), bc = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])?)?/.source}$`);
function xc(t) {
  const e = Cd.test(t) ? "Seconds not allowed in offset time zone" : "Invalid time zone";
  throw new RangeError(`${e}: ${t}`);
}
function Tn(t) {
  return wc.test(t) || xc(t), bc.test(t) ? { offsetMinutes: Tr(t) / 6e10 } : { tzName: t };
}
function qr(t, e, n, r) {
  let o = t, i = e, a = n;
  switch (r) {
    case "reject":
      Fn(o, i, a);
      break;
    case "constrain":
      ({ year: o, month: i, day: a } = zc(o, i, a));
  }
  return { year: o, month: i, day: a };
}
function ri(t, e, n, r, o, i, a) {
  let s = t, c = e, l = n, d = r, u = o, f = i;
  switch (a) {
    case "reject":
      ai(s, c, l, d, u, f);
      break;
    case "constrain":
      s = rt(s, 0, 23), c = rt(c, 0, 59), l = rt(l, 0, 59), d = rt(d, 0, 999), u = rt(u, 0, 999), f = rt(f, 0, 999);
  }
  return { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f };
}
function Cc(t) {
  if (!ye(t)) throw new TypeError("invalid duration-like");
  const e = { years: void 0, months: void 0, weeks: void 0, days: void 0, hours: void 0, minutes: void 0, seconds: void 0, milliseconds: void 0, microseconds: void 0, nanoseconds: void 0 };
  let n = !1;
  for (let r = 0; r < Po.length; r++) {
    const o = Po[r], i = t[o];
    i !== void 0 && (n = !0, e[o] = Pt(i));
  }
  if (!n) throw new TypeError("invalid duration-like");
  return e;
}
function Ye({ years: t, months: e, weeks: n, days: r }, o, i, a) {
  return { years: t, months: a ?? e, weeks: i ?? n, days: o ?? r };
}
function ne(t, e) {
  return { isoDate: t, time: e };
}
function B(t) {
  return sn(t, "overflow", ["constrain", "reject"], "constrain");
}
function Hr(t) {
  return sn(t, "disambiguation", ["compatible", "earlier", "later", "reject"], "compatible");
}
function zt(t, e) {
  return sn(t, "roundingMode", ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"], e);
}
function Oo(t, e) {
  return sn(t, "offset", ["prefer", "use", "ignore", "reject"], e);
}
function mo(t) {
  return sn(t, "calendarName", ["auto", "always", "never", "critical"], "auto");
}
function Er(t) {
  let e = t.roundingIncrement;
  if (e === void 0) return 1;
  const n = q(e);
  if (n < 1 || n > 1e9) throw new RangeError(`roundingIncrement must be at least 1 and at most 1e9, not ${e}`);
  return n;
}
function kr(t, e, n) {
  const r = n ? e : e - 1;
  if (t > r) throw new RangeError(`roundingIncrement must be at least 1 and less than ${r}, not ${t}`);
  if (e % t != 0) throw new RangeError(`Rounding increment must divide evenly into ${e}`);
}
function fo(t) {
  const e = t.fractionalSecondDigits;
  if (e === void 0) return "auto";
  if (typeof e != "number") {
    if (ti(e) !== "auto") throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${e}`);
    return "auto";
  }
  const n = Math.floor(e);
  if (!Number.isFinite(n) || n < 0 || n > 9) throw new RangeError(`fractionalSecondDigits must be 'auto' or 0 through 9, not ${e}`);
  return n;
}
function go(t, e) {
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
const un = Symbol("~required~");
function pt(t, e, n, r, o = []) {
  let i = [];
  for (let l = 0; l < gr.length; l++) {
    const d = gr[l], u = d[1], f = d[2];
    n !== "datetime" && n !== f || i.push(u);
  }
  i = i.concat(o);
  let a = r;
  a === un ? a = void 0 : a !== void 0 && i.push(a);
  let s = [];
  s = s.concat(i);
  for (let l = 0; l < i.length; l++) {
    const d = i[l], u = wd[d];
    u !== void 0 && s.push(u);
  }
  let c = sn(t, e, s, a);
  if (c === void 0 && r === un) throw new RangeError(`${e} is required`);
  return c && c in Qa ? Qa[c] : c;
}
function Di(t) {
  const e = t.relativeTo;
  if (e === void 0) return {};
  let n, r, o, i, a, s = "option", c = !1;
  if (ye(e)) {
    if (W(e)) return { zonedRelativeTo: e };
    if (ge(e)) return { plainRelativeTo: e };
    if (he(e)) return { plainRelativeTo: ot(m(e, me).isoDate, m(e, T)) };
    o = bo(e);
    const l = Dt(o, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], []);
    ({ isoDate: n, time: r } = yo(o, l, "constrain")), { offset: a, timeZone: i } = l, a === void 0 && (s = "wall");
  } else {
    let l, d, u, f, g;
    if ({ year: u, month: f, day: g, time: r, calendar: o, tzAnnotation: l, offset: a, z: d } = Vt(ke(e)), l) i = it(l), d ? s = "exact" : a || (s = "wall"), c = !0;
    else if (d) throw new RangeError("Z designator not supported for PlainDate relativeTo; either remove the Z or add a bracketed time zone");
    o || (o = "iso8601"), o = ct(o), n = { year: u, month: f, day: g };
  }
  return i === void 0 ? { plainRelativeTo: ot(n, o) } : { zonedRelativeTo: Pe(Yo(n, r, s, s === "option" ? Tr(a) : 0, i, "compatible", "reject", c), i, o) };
}
function en(t) {
  return m(t, Ve) !== 0 ? "year" : m(t, Xe) !== 0 ? "month" : m(t, ut) !== 0 ? "week" : m(t, Qe) !== 0 ? "day" : m(t, Be) !== 0 ? "hour" : m(t, Je) !== 0 ? "minute" : m(t, et) !== 0 ? "second" : m(t, tt) !== 0 ? "millisecond" : m(t, nt) !== 0 ? "microsecond" : "nanosecond";
}
function on(t, e) {
  return Fr.indexOf(t) > Fr.indexOf(e) ? e : t;
}
function At(t) {
  return t === "year" || t === "month" || t === "week";
}
function tn(t) {
  return At(t) || t === "day" ? "date" : "time";
}
function $n(t) {
  return Ie("%calendarImpl%")(t);
}
function po(t) {
  return Ie("%calendarImpl%")(m(t, T));
}
function at(t, e, n = "date") {
  const r = /* @__PURE__ */ Object.create(null), o = $n(t).isoToDate(e, { year: !0, monthCode: !0, day: !0 });
  return r.monthCode = o.monthCode, n !== "month-day" && n !== "date" || (r.day = o.day), n !== "year-month" && n !== "date" || (r.year = o.year), r;
}
function Dt(t, e, n, r, o) {
  const i = $n(t).extraFields(n), a = n.concat(r, i), s = /* @__PURE__ */ Object.create(null);
  let c = !1;
  a.sort();
  for (let l = 0; l < a.length; l++) {
    const d = a[l], u = e[d];
    if (u !== void 0) c = !0, s[d] = (0, yd[d])(u);
    else if (o !== "partial") {
      if (o.includes(d)) throw new TypeError(`required property '${d}' missing or undefined`);
      s[d] = vd[d];
    }
  }
  if (o === "partial" && !c) throw new TypeError("no supported properties found");
  return s;
}
function zi(t, e = "complete") {
  const n = ["hour", "microsecond", "millisecond", "minute", "nanosecond", "second"];
  let r = !1;
  const o = /* @__PURE__ */ Object.create(null);
  for (let i = 0; i < n.length; i++) {
    const a = n[i], s = t[a];
    s !== void 0 ? (o[a] = q(s), r = !0) : e === "complete" && (o[a] = 0);
  }
  if (!r) throw new TypeError("invalid time-like");
  return o;
}
function Lr(t, e) {
  if (ye(t)) {
    if (ge(t)) return B(I(e)), ot(m(t, j), m(t, T));
    if (W(t)) {
      const c = It(m(t, re), m(t, A));
      return B(I(e)), ot(c.isoDate, m(t, T));
    }
    if (he(t)) return B(I(e)), ot(m(t, me).isoDate, m(t, T));
    const s = bo(t);
    return ot(Nn(s, Dt(s, t, ["year", "month", "monthCode", "day"], [], []), B(I(e))), s);
  }
  let { year: n, month: r, day: o, calendar: i, z: a } = Vt(ke(t));
  if (a) throw new RangeError("Z designator not supported for PlainDate");
  return i || (i = "iso8601"), i = ct(i), B(I(e)), ot({ year: n, month: r, day: o }, i);
}
function yo(t, e, n) {
  return ne(Nn(t, e, n), ri(e.hour, e.minute, e.second, e.millisecond, e.microsecond, e.nanosecond, n));
}
function Sr(t, e) {
  let n, r, o;
  if (ye(t)) {
    if (he(t)) return B(I(e)), _t(m(t, me), m(t, T));
    if (W(t)) {
      const s = It(m(t, re), m(t, A));
      return B(I(e)), _t(s, m(t, T));
    }
    if (ge(t)) return B(I(e)), _t(ne(m(t, j), { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), m(t, T));
    o = bo(t);
    const i = Dt(o, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], []), a = B(I(e));
    ({ isoDate: n, time: r } = yo(o, i, a));
  } else {
    let i, a, s, c;
    if ({ year: a, month: s, day: c, time: r, calendar: o, z: i } = Vt(ke(t)), i) throw new RangeError("Z designator not supported for PlainDateTime");
    r === "start-of-day" && (r = { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), la(a, s, c, r.hour, r.minute, r.second, r.millisecond, r.microsecond, r.nanosecond), o || (o = "iso8601"), o = ct(o), B(I(e)), n = { year: a, month: s, day: c };
  }
  return _t(ne(n, r), o);
}
function Rt(t) {
  const e = Ie("%Temporal.Duration%");
  if (fe(t)) return new e(m(t, Ve), m(t, Xe), m(t, ut), m(t, Qe), m(t, Be), m(t, Je), m(t, et), m(t, tt), m(t, nt), m(t, ht));
  if (!ye(t)) return (function(o) {
    const { years: i, months: a, weeks: s, days: c, hours: l, minutes: d, seconds: u, milliseconds: f, microseconds: g, nanoseconds: v } = (function(b) {
      const x = dd.exec(b);
      if (!x) throw new RangeError(`invalid duration: ${b}`);
      if (x.every(((M, Q) => Q < 2 || M === void 0))) throw new RangeError(`invalid duration: ${b}`);
      const w = x[1] === "-" ? -1 : 1, E = x[2] === void 0 ? 0 : q(x[2]) * w, C = x[3] === void 0 ? 0 : q(x[3]) * w, _ = x[4] === void 0 ? 0 : q(x[4]) * w, N = x[5] === void 0 ? 0 : q(x[5]) * w, $ = x[6] === void 0 ? 0 : q(x[6]) * w, O = x[7], z = x[8], U = x[9], J = x[10], ee = x[11];
      let P = 0, H = 0, X = 0;
      if (O !== void 0) {
        if (z ?? U ?? J ?? ee) throw new RangeError("only the smallest unit can be fractional");
        X = 3600 * q((O + "000000000").slice(0, 9)) * w;
      } else if (P = z === void 0 ? 0 : q(z) * w, U !== void 0) {
        if (J ?? ee) throw new RangeError("only the smallest unit can be fractional");
        X = 60 * q((U + "000000000").slice(0, 9)) * w;
      } else H = J === void 0 ? 0 : q(J) * w, ee !== void 0 && (X = q((ee + "000000000").slice(0, 9)) * w);
      const te = X % 1e3, ce = Math.trunc(X / 1e3) % 1e3, G = Math.trunc(X / 1e6) % 1e3;
      return H += Math.trunc(X / 1e9) % 60, P += Math.trunc(X / 6e10), si(E, C, _, N, $, P, H, G, ce, te), { years: E, months: C, weeks: _, days: N, hours: $, minutes: P, seconds: H, milliseconds: G, microseconds: ce, nanoseconds: te };
    })(o);
    return new (Ie("%Temporal.Duration%"))(i, a, s, c, l, d, u, f, g, v);
  })(ke(t));
  const n = { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 };
  let r = Cc(t);
  for (let o = 0; o < Po.length; o++) {
    const i = Po[o], a = r[i];
    a !== void 0 && (n[i] = a);
  }
  return new e(n.years, n.months, n.weeks, n.days, n.hours, n.minutes, n.seconds, n.milliseconds, n.microseconds, n.nanoseconds);
}
function Pr(t) {
  let e;
  if (ye(t)) {
    if (Ne(t) || W(t)) return Ft(m(t, A));
    e = Pi(t);
  } else e = t;
  const { year: n, month: r, day: o, time: i, offset: a, z: s } = (function(b) {
    const x = Vt(b);
    if (!x.z && !x.offset) throw new RangeError("Temporal.Instant requires a time zone offset");
    return x;
  })(ke(e)), { hour: c = 0, minute: l = 0, second: d = 0, millisecond: u = 0, microsecond: f = 0, nanosecond: g = 0 } = i === "start-of-day" ? {} : i, v = eo(n, r, o, c, l, d, u, f, g - (s ? 0 : Tr(a)));
  return ur(v.isoDate), Ft($e(v));
}
function Ja(t, e) {
  if (ye(t)) {
    if (wt(t)) return B(I(e)), lr(m(t, j), m(t, T));
    let s;
    return st(t, T) ? s = m(t, T) : (s = t.calendar, s === void 0 && (s = "iso8601"), s = wo(s)), lr(zo(s, Dt(s, t, ["year", "month", "monthCode", "day"], [], []), B(I(e))), s);
  }
  let { month: n, day: r, referenceISOYear: o, calendar: i } = ia(ke(t));
  if (i === void 0 && (i = "iso8601"), i = ct(i), B(I(e)), i === "iso8601") return lr({ year: 1972, month: n, day: r }, i);
  let a = { year: o, month: n, day: r };
  return Bn(a), a = zo(i, at(i, a, "month-day"), "constrain"), lr(a, i);
}
function En(t, e) {
  let n;
  if (ye(t)) {
    if (be(t)) return B(I(e)), nn(m(t, pe));
    if (he(t)) return B(I(e)), nn(m(t, me).time);
    if (W(t)) {
      const l = It(m(t, re), m(t, A));
      return B(I(e)), nn(l.time);
    }
    const { hour: r, minute: o, second: i, millisecond: a, microsecond: s, nanosecond: c } = zi(t);
    n = ri(r, o, i, a, s, c, B(I(e)));
  } else n = vc(ke(t)), B(I(e));
  return nn(n);
}
function Dc(t) {
  return t === void 0 ? { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 } : m(En(t), pe);
}
function Yr(t, e) {
  if (ye(t)) {
    if (Oe(t)) return B(I(e)), dr(m(t, j), m(t, T));
    const s = bo(t);
    return dr(Qr(s, Dt(s, t, ["year", "month", "monthCode"], [], []), B(I(e))), s);
  }
  let { year: n, month: r, referenceISODay: o, calendar: i } = oa(ke(t));
  i === void 0 && (i = "iso8601"), i = ct(i), B(I(e));
  let a = { year: n, month: r, day: o };
  return da(a), a = Qr(i, at(i, a, "year-month"), "constrain"), dr(a, i);
}
function Yo(t, e, n, r, o, i, a, s) {
  if (e === "start-of-day") return xn(o, t);
  const c = ne(t, e);
  if (n === "wall" || a === "ignore") return ze(o, c, i);
  if (n === "exact" || a === "use") {
    const u = eo(t.year, t.month, t.day, e.hour, e.minute, e.second, e.millisecond, e.microsecond, e.nanosecond - r);
    ur(u.isoDate);
    const f = $e(u);
    return Kt(f), f;
  }
  ur(t);
  const l = $e(c), d = Br(o, c);
  for (let u = 0; u < d.length; u++) {
    const f = d[u], g = h.toNumber(h.subtract(l, f)), v = kn(g, 6e10, "halfExpand");
    if (g === r || s && v === r) return f;
  }
  if (a === "reject") {
    const u = Ui(r), f = Jr(c, "iso8601", "auto");
    throw new RangeError(`Offset ${u} is invalid for ${f} in ${o}`);
  }
  return $c(d, o, c, i);
}
function zr(t, e) {
  let n, r, o, i, a, s, c, l = !1, d = "option";
  if (ye(t)) {
    if (W(t)) {
      const b = I(e);
      return Hr(b), Oo(b, "reject"), B(b), Pe(m(t, A), m(t, re), m(t, T));
    }
    a = bo(t);
    const f = Dt(a, t, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset", "timeZone"], ["timeZone"]);
    ({ offset: i, timeZone: o } = f), i === void 0 && (d = "wall");
    const g = I(e);
    s = Hr(g), c = Oo(g, "reject");
    const v = B(g);
    ({ isoDate: n, time: r } = yo(a, f, v));
  } else {
    let f, g, v, b, x;
    ({ year: v, month: b, day: x, time: r, tzAnnotation: f, offset: i, z: g, calendar: a } = (function(E) {
      const C = Vt(E);
      if (!C.tzAnnotation) throw new RangeError("Temporal.ZonedDateTime requires a time zone ID in brackets");
      return C;
    })(ke(t))), o = it(f), g ? d = "exact" : i || (d = "wall"), a || (a = "iso8601"), a = ct(a), l = !0;
    const w = I(e);
    s = Hr(w), c = Oo(w, "reject"), B(w), n = { year: v, month: b, day: x };
  }
  let u = 0;
  return d === "option" && (u = Tr(i)), Pe(Yo(n, r, d, u, o, s, c, l), o, a);
}
function Ec(t, e, n) {
  Bn(e), gn(t), Z(t, j, e), Z(t, T, n), Z(t, tc, !0);
}
function ot(t, e) {
  const n = Ie("%Temporal.PlainDate%"), r = Object.create(n.prototype);
  return Ec(r, t, e), r;
}
function kc(t, e, n) {
  qn(e), gn(t), Z(t, me, e), Z(t, T, n);
}
function _t(t, e) {
  const n = Ie("%Temporal.PlainDateTime%"), r = Object.create(n.prototype);
  return kc(r, t, e), r;
}
function Tc(t, e, n) {
  Bn(e), gn(t), Z(t, j, e), Z(t, T, n), Z(t, rc, !0);
}
function lr(t, e) {
  const n = Ie("%Temporal.PlainMonthDay%"), r = Object.create(n.prototype);
  return Tc(r, t, e), r;
}
function _c(t, e) {
  gn(t), Z(t, pe, e);
}
function nn(t) {
  const e = Ie("%Temporal.PlainTime%"), n = Object.create(e.prototype);
  return _c(n, t), n;
}
function Mc(t, e, n) {
  da(e), gn(t), Z(t, j, e), Z(t, T, n), Z(t, nc, !0);
}
function dr(t, e) {
  const n = Ie("%Temporal.PlainYearMonth%"), r = Object.create(n.prototype);
  return Mc(r, t, e), r;
}
function Nc(t, e) {
  Kt(e), gn(t), Z(t, A, e);
}
function Ft(t) {
  const e = Ie("%Temporal.Instant%"), n = Object.create(e.prototype);
  return Nc(n, t), n;
}
function Oc(t, e, n, r) {
  Kt(e), gn(t), Z(t, A, e), Z(t, re, n), Z(t, T, r);
}
function Pe(t, e, n = "iso8601") {
  const r = Ie("%Temporal.ZonedDateTime%"), o = Object.create(r.prototype);
  return Oc(o, t, e, n), o;
}
function es(t) {
  return Yi.filter(((e) => t[e] !== void 0));
}
function jn(t, e, n) {
  const r = es(n), o = $n(t).fieldKeysToIgnore(r), i = /* @__PURE__ */ Object.create(null), a = es(e);
  for (let s = 0; s < Yi.length; s++) {
    let c;
    const l = Yi[s];
    a.includes(l) && !o.includes(l) && (c = e[l]), r.includes(l) && (c = n[l]), c !== void 0 && (i[l] = c);
  }
  return i;
}
function xt(t, e, n, r) {
  const o = $n(t).dateAdd(e, n, r);
  return Bn(o), o;
}
function vo(t, e, n, r) {
  return $n(t).dateUntil(e, n, r);
}
function wo(t) {
  if (ye(t) && st(t, T)) return m(t, T);
  const e = ke(t);
  try {
    return ct(e);
  } catch {
  }
  let n;
  try {
    ({ calendar: n } = Vt(e));
  } catch {
    try {
      ({ calendar: n } = vc(e));
    } catch {
      try {
        ({ calendar: n } = oa(e));
      } catch {
        ({ calendar: n } = ia(e));
      }
    }
  }
  return n || (n = "iso8601"), ct(n);
}
function bo(t) {
  if (st(t, T)) return m(t, T);
  const { calendar: e } = t;
  return e === void 0 ? "iso8601" : wo(e);
}
function Wt(t, e) {
  return ct(t) === ct(e);
}
function Nn(t, e, n) {
  const r = $n(t);
  r.resolveFields(e, "date");
  const o = r.dateToISO(e, n);
  return Bn(o), o;
}
function Qr(t, e, n) {
  const r = $n(t);
  r.resolveFields(e, "year-month"), e.day = 1;
  const o = r.dateToISO(e, n);
  return da(o), o;
}
function zo(t, e, n) {
  const r = $n(t);
  r.resolveFields(e, "month-day");
  const o = r.monthDayToISOReferenceDate(e, n);
  return Bn(o), o;
}
function it(t) {
  if (ye(t) && W(t)) return m(t, re);
  const e = ke(t);
  if (e === "UTC") return "UTC";
  const { tzName: n, offsetMinutes: r } = (function(i) {
    const { tzAnnotation: a, offset: s, z: c } = (function(l) {
      if (wc.test(l)) return { tzAnnotation: l, offset: void 0, z: !1 };
      try {
        const { tzAnnotation: d, offset: u, z: f } = Vt(l);
        if (f || d || u) return { tzAnnotation: d, offset: u, z: f };
      } catch {
      }
      xc(l);
    })(i);
    return a ? Tn(a) : c ? Tn("UTC") : s ? Tn(s) : void 0;
  })(e);
  if (r !== void 0) return aa(r);
  const o = Uo(n);
  if (!o) throw new RangeError(`Unrecognized time zone ${n}`);
  return o.identifier;
}
function Rc(t, e) {
  if (t === e) return !0;
  const n = Tn(t).offsetMinutes, r = Tn(e).offsetMinutes;
  if (n === void 0 && r === void 0) {
    const o = Uo(e);
    if (!o) return !1;
    const i = Uo(t);
    return !!i && i.primaryIdentifier === o.primaryIdentifier;
  }
  return n === r;
}
function rn(t, e) {
  const n = Tn(t).offsetMinutes;
  return n !== void 0 ? 6e10 * n : Ai(t, e);
}
function Ui(t) {
  const e = t < 0 ? "-" : "+", n = Math.abs(t), r = Math.floor(n / 36e11), o = Math.floor(n / 6e10) % 60, i = Math.floor(n / 1e9) % 60, a = n % 1e9;
  return `${e}${oi(r, o, i, a, i === 0 && a === 0 ? "minute" : "auto")}`;
}
function It(t, e) {
  const n = rn(t, e);
  let { isoDate: { year: r, month: o, day: i }, time: { hour: a, minute: s, second: c, millisecond: l, microsecond: d, nanosecond: u } } = Sc(e);
  return eo(r, o, i, a, s, c, l, d, u + n);
}
function ze(t, e, n) {
  return $c(Br(t, e), t, e, n);
}
function $c(t, e, n, r) {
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
  const i = $e(n), a = h.subtract(i, _n);
  Kt(a);
  const s = rn(e, a), c = h.add(i, _n);
  Kt(c);
  const l = rn(e, c) - s;
  switch (r) {
    case "earlier": {
      const d = K.fromComponents(0, 0, 0, 0, 0, -l), u = yr(n.time, d);
      return Br(e, ne(yt(n.isoDate.year, n.isoDate.month, n.isoDate.day + u.deltaDays), u))[0];
    }
    case "compatible":
    case "later": {
      const d = K.fromComponents(0, 0, 0, 0, 0, l), u = yr(n.time, d), f = Br(e, ne(yt(n.isoDate.year, n.isoDate.month, n.isoDate.day + u.deltaDays), u));
      return f[f.length - 1];
    }
  }
}
function Br(t, e) {
  if (t === "UTC") return ur(e.isoDate), [$e(e)];
  const n = Tn(t).offsetMinutes;
  if (n !== void 0) {
    const r = eo(e.isoDate.year, e.isoDate.month, e.isoDate.day, e.time.hour, e.time.minute - n, e.time.second, e.time.millisecond, e.time.microsecond, e.time.nanosecond);
    ur(r.isoDate);
    const o = $e(r);
    return Kt(o), [o];
  }
  return ur(e.isoDate), (function(r, o) {
    let i = $e(o), a = h.subtract(i, _n);
    h.lessThan(a, Vr) && (a = i);
    let s = h.add(i, _n);
    h.greaterThan(s, fr) && (s = i);
    const c = Ai(r, a), l = Ai(r, s);
    return (c === l ? [c] : [c, l]).map(((u) => {
      const f = h.subtract(i, h.BigInt(u)), g = (function(v, b) {
        const { epochMilliseconds: x, time: { millisecond: w, microsecond: E, nanosecond: C } } = Sc(b), { year: _, month: N, day: $, hour: O, minute: z, second: U } = Pc(v, x);
        return eo(_, N, $, O, z, U, w, E, C);
      })(r, f);
      if (vr(o, g) === 0) return Kt(f), f;
    })).filter(((u) => u !== void 0));
  })(t, e);
}
function xn(t, e) {
  const n = ne(e, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), r = Br(t, n);
  if (r.length) return r[0];
  const o = $e(n), i = h.subtract(o, _n);
  return Kt(i), ca(t, i);
}
function xo(t) {
  let e;
  return e = t < 0 || t > 9999 ? (t < 0 ? "-" : "+") + Xr(Math.abs(t), 6) : Xr(t, 4), e;
}
function Ct(t) {
  return Xr(t, 2);
}
function Ic(t, e) {
  let n;
  if (e === "auto") {
    if (t === 0) return "";
    n = Xr(t, 9).replace(/0+$/, "");
  } else {
    if (e === 0) return "";
    n = Xr(t, 9).slice(0, e);
  }
  return `.${n}`;
}
function oi(t, e, n, r, o) {
  let i = `${Ct(t)}:${Ct(e)}`;
  return o === "minute" || (i += `:${Ct(n)}`, i += Ic(r, o)), i;
}
function ts(t, e, n) {
  let r = e;
  r === void 0 && (r = "UTC");
  const o = m(t, A), i = Jr(It(r, o), "iso8601", n, "never");
  let a = "Z";
  return e !== void 0 && (a = Lc(rn(r, o))), `${i}${a}`;
}
function _o(t, e) {
  const n = m(t, Ve), r = m(t, Xe), o = m(t, ut), i = m(t, Qe), a = m(t, Be), s = m(t, Je), c = jo(t);
  let l = "";
  n !== 0 && (l += `${Math.abs(n)}Y`), r !== 0 && (l += `${Math.abs(r)}M`), o !== 0 && (l += `${Math.abs(o)}W`), i !== 0 && (l += `${Math.abs(i)}D`);
  let d = "";
  a !== 0 && (d += `${Math.abs(a)}H`), s !== 0 && (d += `${Math.abs(s)}M`);
  const u = K.fromComponents(0, 0, m(t, et), m(t, tt), m(t, nt), m(t, ht));
  u.isZero() && !["second", "millisecond", "microsecond", "nanosecond"].includes(en(t)) && e === "auto" || (d += `${Math.abs(u.sec)}${Ic(Math.abs(u.subsec), e)}S`);
  let f = `${c < 0 ? "-" : ""}P${l}`;
  return d && (f = `${f}T${d}`), f;
}
function ns(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, j);
  return `${xo(n)}-${Ct(r)}-${Ct(o)}${ho(m(t, T), e)}`;
}
function rs({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a) {
  return oi(t, e, n, 1e6 * r + 1e3 * o + i, a);
}
function Jr(t, e, n, r = "auto") {
  const { isoDate: { year: o, month: i, day: a }, time: { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f } } = t;
  return `${xo(o)}-${Ct(i)}-${Ct(a)}T${oi(s, c, l, 1e6 * d + 1e3 * u + f, n)}${ho(e, r)}`;
}
function os(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, j);
  let i = `${Ct(r)}-${Ct(o)}`;
  const a = m(t, T);
  e !== "always" && e !== "critical" && a === "iso8601" || (i = `${xo(n)}-${i}`);
  const s = ho(a, e);
  return s && (i += s), i;
}
function is(t, e = "auto") {
  const { year: n, month: r, day: o } = m(t, j);
  let i = `${xo(n)}-${Ct(r)}`;
  const a = m(t, T);
  e !== "always" && e !== "critical" && a === "iso8601" || (i += `-${Ct(o)}`);
  const s = ho(a, e);
  return s && (i += s), i;
}
function as(t, e, n = "auto", r = "auto", o = "auto", i = void 0) {
  let a = m(t, A);
  if (i) {
    const { unit: d, increment: u, roundingMode: f } = i;
    a = Hi(a, u, d, f);
  }
  const s = m(t, re), c = rn(s, a);
  let l = Jr(It(s, a), "iso8601", e, "never");
  return o !== "never" && (l += Lc(c)), r !== "never" && (l += `[${r === "critical" ? "!" : ""}${s}]`), l += ho(m(t, T), n), l;
}
function ss(t) {
  return bc.test(t);
}
function Tr(t) {
  const e = Dd.exec(t);
  if (!e) throw new RangeError(`invalid time zone offset: ${t}; must match ±HH:MM[:SS.SSSSSSSSS]`);
  return (e[1] === "-" ? -1 : 1) * (1e9 * (60 * (60 * +e[2] + +(e[3] || 0)) + +(e[4] || 0)) + +((e[5] || 0) + "000000000").slice(0, 9));
}
let Sn;
const xd = Object.assign(/* @__PURE__ */ Object.create(null), { "/": !0, "-": !0, _: !0 });
function Uo(t) {
  var i;
  if (Sn === void 0) {
    const a = (i = Intl.supportedValuesOf) == null ? void 0 : i.call(Intl, "timeZone");
    if (a) {
      Sn = /* @__PURE__ */ new Map();
      for (let s = 0; s < a.length; s++) {
        const c = a[s];
        Sn.set(to(c), c);
      }
    } else Sn = null;
  }
  const e = to(t);
  let n = Sn == null ? void 0 : Sn.get(e);
  if (n) return { identifier: n, primaryIdentifier: n };
  try {
    n = yc(t).resolvedOptions().timeZone;
  } catch {
    return;
  }
  if (e === "antarctica/south_pole" && (n = "Antarctica/McMurdo"), pd.has(t)) throw new RangeError(`${t} is a legacy time zone identifier from ICU. Use ${n} instead`);
  const r = [...e].map(((a, s) => s === 0 || xd[e[s - 1]] ? a.toUpperCase() : a)).join("").split("/");
  if (r.length === 1) return e === "gb-eire" ? { identifier: "GB-Eire", primaryIdentifier: n } : { identifier: e.length <= 3 || /[-0-9]/.test(e) ? e.toUpperCase() : r[0], primaryIdentifier: n };
  if (r[0] === "Etc") return { identifier: `Etc/${["Zulu", "Greenwich", "Universal"].includes(r[1]) ? r[1] : r[1].toUpperCase()}`, primaryIdentifier: n };
  if (r[0] === "Us") return { identifier: `US/${r[1]}`, primaryIdentifier: n };
  const o = /* @__PURE__ */ new Map([["Act", "ACT"], ["Lhi", "LHI"], ["Nsw", "NSW"], ["Dar_Es_Salaam", "Dar_es_Salaam"], ["Port_Of_Spain", "Port_of_Spain"], ["Port-Au-Prince", "Port-au-Prince"], ["Isle_Of_Man", "Isle_of_Man"], ["Comodrivadavia", "ComodRivadavia"], ["Knox_In", "Knox_IN"], ["Dumontdurville", "DumontDUrville"], ["Mcmurdo", "McMurdo"], ["Denoronha", "DeNoronha"], ["Easterisland", "EasterIsland"], ["Bajanorte", "BajaNorte"], ["Bajasur", "BajaSur"]]);
  return r[1] = o.get(r[1]) ?? r[1], r.length > 2 && (r[2] = o.get(r[2]) ?? r[2]), { identifier: r.join("/"), primaryIdentifier: n };
}
function Un(t, e) {
  const { year: n, month: r, day: o, hour: i, minute: a, second: s } = Pc(t, e);
  let c = e % 1e3;
  return c < 0 && (c += 1e3), 1e6 * (sa({ isoDate: { year: n, month: r, day: o }, time: { hour: i, minute: a, second: s, millisecond: c } }) - e);
}
function Ai(t, e) {
  return Un(t, Lt(e, "floor"));
}
function aa(t) {
  const e = t < 0 ? "-" : "+", n = Math.abs(t);
  return `${e}${oi(Math.floor(n / 60), n % 60, 0, 0, "minute")}`;
}
function Lc(t) {
  return aa(kn(t, ud, "halfExpand") / 6e10);
}
function sa({ isoDate: { year: t, month: e, day: n }, time: { hour: r, minute: o, second: i, millisecond: a } }) {
  const s = t % 400, c = (t - s) / 400, l = /* @__PURE__ */ new Date();
  return l.setUTCHours(r, o, i, a), l.setUTCFullYear(s, e - 1, n), l.getTime() + fd * c;
}
function $e(t) {
  const e = sa(t), n = 1e3 * t.time.microsecond + t.time.nanosecond;
  return h.add(Ht(e), h.BigInt(n));
}
function Sc(t) {
  let e = Lt(t, "trunc"), n = h.toNumber(h.remainder(t, lo));
  n < 0 && (n += 1e6, e -= 1);
  const r = Math.floor(n / 1e3) % 1e3, o = n % 1e3, i = new Date(e);
  return { epochMilliseconds: e, isoDate: { year: i.getUTCFullYear(), month: i.getUTCMonth() + 1, day: i.getUTCDate() }, time: { hour: i.getUTCHours(), minute: i.getUTCMinutes(), second: i.getUTCSeconds(), millisecond: i.getUTCMilliseconds(), microsecond: r, nanosecond: o } };
}
function ca(t, e) {
  if (t === "UTC") return null;
  const n = Lt(e, "floor");
  if (n < jr) return ca(t, Ht(jr));
  const r = Date.now(), o = Math.max(n, r) + 366 * Mn * 3;
  let i = n, a = Un(t, i), s = i, c = a;
  for (; a === c && i < o; ) {
    if (s = i + 2 * Mn * 7, s > pc) return null;
    c = Un(t, s), a === c && (i = s);
  }
  return a === c ? null : Ht(Wc(((l) => Un(t, l)), i, s, a, c));
}
function ji(t, e) {
  if (t === "UTC") return null;
  const n = Lt(e, "ceil"), r = Date.now(), o = r + 366 * Mn * 3;
  if (n > o) {
    const l = ji(t, Ht(o));
    if (l === null || h.lessThan(l, Ht(r))) return l;
  }
  if (t === "Africa/Casablanca" || t === "Africa/El_Aaiun") {
    const l = Date.UTC(2088, 0, 1);
    if (l < n) return ji(t, Ht(l));
  }
  let i = n - 1;
  if (i < jr) return null;
  let a = Un(t, i), s = i, c = a;
  for (; a === c && i > jr; ) {
    if (s = i - 2 * Mn * 7, s < jr) return null;
    c = Un(t, s), a === c && (i = s);
  }
  return a === c ? null : Ht(Wc(((l) => Un(t, l)), s, i, c, a));
}
function Pc(t, e) {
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
  })(yc(t).format(e));
}
function Ao(t) {
  return t !== void 0 && !(t % 4 != 0 || t % 100 == 0 && t % 400 != 0);
}
function An(t, e) {
  return { standard: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], leapyear: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] }[Ao(t) ? "leapyear" : "standard"][e - 1];
}
function jo(t) {
  const e = [m(t, Ve), m(t, Xe), m(t, ut), m(t, Qe), m(t, Be), m(t, Je), m(t, et), m(t, tt), m(t, nt), m(t, ht)];
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function ii(t) {
  const e = ["years", "months", "weeks", "days"];
  for (let n = 0; n < e.length; n++) {
    const r = t[e[n]];
    if (r !== 0) return r < 0 ? -1 : 1;
  }
  return 0;
}
function Yc(t) {
  const e = ii(t.date);
  return e !== 0 ? e : t.time.sign();
}
function zn(t, e) {
  let n = t, r = e;
  if (!Number.isFinite(n) || !Number.isFinite(r)) throw new RangeError("infinity is out of range");
  return r -= 1, n += Math.floor(r / 12), r %= 12, r < 0 && (r += 12), r += 1, { year: n, month: r };
}
function yt(t, e, n) {
  let r = t, o = e, i = n;
  if (!Number.isFinite(i)) throw new RangeError("infinity is out of range");
  ({ year: r, month: o } = zn(r, o));
  const a = 146097;
  if (Math.abs(i) > a) {
    const l = Math.trunc(i / a);
    r += 400 * l, i -= l * a;
  }
  let s = 0, c = o > 2 ? r : r - 1;
  for (; s = Ao(c) ? 366 : 365, i < -s; ) r -= 1, c -= 1, i += s;
  for (c += 1; s = Ao(c) ? 366 : 365, i > s; ) r += 1, c += 1, i -= s;
  for (; i < 1; ) ({ year: r, month: o } = zn(r, o - 1)), i += An(r, o);
  for (; i > An(r, o); ) i -= An(r, o), { year: r, month: o } = zn(r, o + 1);
  return { year: r, month: o, day: i };
}
function eo(t, e, n, r, o, i, a, s, c) {
  const l = Cn(r, o, i, a, s, c);
  return ne(yt(t, e, n + l.deltaDays), l);
}
function Cn(t, e, n, r, o, i) {
  let a, s = t, c = e, l = n, d = r, u = o, f = i;
  ({ div: a, mod: f } = cr(f, 3)), u += a, f < 0 && (u -= 1, f += 1e3), { div: a, mod: u } = cr(u, 3), d += a, u < 0 && (d -= 1, u += 1e3), l += Math.trunc(d / 1e3), d %= 1e3, d < 0 && (l -= 1, d += 1e3), c += Math.trunc(l / 60), l %= 60, l < 0 && (c -= 1, l += 60), s += Math.trunc(c / 60), c %= 60, c < 0 && (s -= 1, c += 60);
  let g = Math.trunc(s / 24);
  return s %= 24, s < 0 && (g -= 1, s += 24), g += 0, s += 0, c += 0, l += 0, d += 0, u += 0, f += 0, { deltaDays: g, hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f };
}
function cs(t, e) {
  const n = Ye(t, 0);
  if (ii(n) === 0) return t.days;
  const r = m(e, j), o = xt(m(e, T), r, n, "constrain"), i = Hn(r.year, r.month - 1, r.day), a = Hn(o.year, o.month - 1, o.day) - i;
  return t.days + a;
}
function vt(t) {
  return new (Ie("%Temporal.Duration%"))(-m(t, Ve), -m(t, Xe), -m(t, ut), -m(t, Qe), -m(t, Be), -m(t, Je), -m(t, et), -m(t, tt), -m(t, nt), -m(t, ht));
}
function rt(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
function zc(t, e, n) {
  const r = rt(e, 1, 12);
  return { year: t, month: r, day: rt(n, 1, An(t, r)) };
}
function _e(t, e, n) {
  if (t < e || t > n) throw new RangeError(`value out of range: ${e} <= ${t} <= ${n}`);
}
function Fn(t, e, n) {
  _e(e, 1, 12), _e(n, 1, An(t, e));
}
function Bn(t) {
  qn(ne(t, { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }));
}
function ai(t, e, n, r, o, i) {
  _e(t, 0, 23), _e(e, 0, 59), _e(n, 0, 59), _e(r, 0, 999), _e(o, 0, 999), _e(i, 0, 999);
}
function la(t, e, n, r, o, i, a, s, c) {
  Fn(t, e, n), ai(r, o, i, a, s, c);
}
function qn(t) {
  const e = $e(t);
  (h.lessThan(e, hd) || h.greaterThan(e, md)) && Kt(e);
}
function Fi(t) {
  $e(t);
}
function Kt(t) {
  if (h.lessThan(t, Vr) || h.greaterThan(t, fr)) throw new RangeError("date/time value is outside of supported range");
}
function da({ year: t, month: e }) {
  _e(t, Ga, Va), t === Ga ? _e(e, 4, 12) : t === Va && _e(e, 1, 9);
}
function si(t, e, n, r, o, i, a, s, c, l) {
  let d = 0;
  const u = [t, e, n, r, o, i, a, s, c, l];
  for (let w = 0; w < u.length; w++) {
    const E = u[w];
    if (E === 1 / 0 || E === -1 / 0) throw new RangeError("infinite values not allowed as duration fields");
    if (E !== 0) {
      const C = E < 0 ? -1 : 1;
      if (d !== 0 && C !== d) throw new RangeError("mixed-sign values not allowed as duration fields");
      d = C;
    }
  }
  if (Math.abs(t) >= 2 ** 32 || Math.abs(e) >= 2 ** 32 || Math.abs(n) >= 2 ** 32) throw new RangeError("years, months, and weeks must be < 2³²");
  const f = cr(s, 3), g = cr(c, 6), v = cr(l, 9), b = cr(1e6 * f.mod + 1e3 * g.mod + v.mod, 9).div, x = 86400 * r + 3600 * o + 60 * i + a + f.div + g.div + v.div + b;
  if (!Number.isSafeInteger(x)) throw new RangeError("total of duration time units cannot exceed 9007199254740991.999999999 s");
}
function sr(t) {
  return { date: { years: m(t, Ve), months: m(t, Xe), weeks: m(t, ut), days: m(t, Qe) }, time: K.fromComponents(m(t, Be), m(t, Je), m(t, et), m(t, tt), m(t, nt), m(t, ht)) };
}
function qt(t) {
  const e = K.fromComponents(m(t, Be), m(t, Je), m(t, et), m(t, tt), m(t, nt), m(t, ht)).add24HourDays(m(t, Qe));
  return { date: { years: m(t, Ve), months: m(t, Xe), weeks: m(t, ut), days: 0 }, time: e };
}
function Uc(t) {
  const e = qt(t), n = Math.trunc(e.time.sec / 86400);
  return si(e.date.years, e.date.months, e.date.weeks, n, 0, 0, 0, 0, 0, 0), { ...e.date, days: n };
}
function Mt(t, e) {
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
      o = Math.trunc(r / 1e3), r %= 1e3, i = xi(a, 3, Math.trunc(o / 1e3)), o %= 1e3, a = 0;
      break;
    case "microsecond":
      o = xi(a, 6, Math.trunc(r / 1e3)), r %= 1e3, a = 0;
      break;
    case "nanosecond":
      r = xi(a, 9, r), a = 0;
  }
  return new (Ie("%Temporal.Duration%"))(t.date.years, t.date.months, t.date.weeks, t.date.days + n * l, n * c, n * s, n * a, n * i, n * o, n * r);
}
function an(t, e) {
  return ii(t), e.sign(), { date: t, time: e };
}
function Hn(t, e, n) {
  return sa({ isoDate: { year: t, month: e + 1, day: n }, time: { hour: 0, minute: 0, second: 0, millisecond: 0 } }) / Mn;
}
function ur({ year: t, month: e, day: n }) {
  if (Math.abs(Hn(t, e - 1, n)) > 1e8) throw new RangeError("date/time value is outside the supported range");
}
function ua(t, e) {
  const n = e.hour - t.hour, r = e.minute - t.minute, o = e.second - t.second, i = e.millisecond - t.millisecond, a = e.microsecond - t.microsecond, s = e.nanosecond - t.nanosecond;
  return K.fromComponents(n, r, o, i, a, s);
}
function ha(t, e, n, r, o) {
  let i = K.fromEpochNsDiff(e, t);
  return i = Fo(i, n, r, o), an({ years: 0, months: 0, weeks: 0, days: 0 }, i);
}
function Ac(t, e, n, r) {
  Fi(t), Fi(e);
  let o = ua(t.time, e.time);
  const i = o.sign(), a = Gt(t.isoDate, e.isoDate);
  let s = e.isoDate;
  a === i && (s = yt(s.year, s.month, s.day + i), o = o.add24HourDays(-i));
  const c = on("day", r), l = vo(n, t.isoDate, s, c);
  return r !== c && (o = o.add24HourDays(l.days), l.days = 0), an(l, o);
}
function jc(t, e, n, r, o) {
  const i = h.subtract(e, t);
  if (h.equal(i, bt)) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: K.ZERO };
  const a = h.lessThan(i, bt) ? -1 : 1, s = It(n, t), c = It(n, e);
  let l, d = 0, u = a === 1 ? 2 : 1, f = ua(s.time, c.time);
  for (f.sign() === -a && d++; d <= u; d++) {
    l = ne(yt(c.isoDate.year, c.isoDate.month, c.isoDate.day - d * a), s.time);
    const v = ze(n, l, "compatible");
    if (f = K.fromEpochNsDiff(e, v), f.sign() !== -a) break;
  }
  const g = on("day", o);
  return an(vo(r, s.isoDate, l.isoDate, g), f);
}
function Fc(t, e, n, r, o, i, a, s, c) {
  let l, d, u, f, g = e;
  switch (s) {
    case "year": {
      const P = kn(g.date.years, a, "trunc");
      l = P, d = P + a * t, u = { years: l, months: 0, weeks: 0, days: 0 }, f = { ...u, years: d };
      break;
    }
    case "month": {
      const P = kn(g.date.months, a, "trunc");
      l = P, d = P + a * t, u = Ye(g.date, 0, 0, l), f = Ye(g.date, 0, 0, d);
      break;
    }
    case "week": {
      const P = Ye(g.date, 0, 0), H = xt(i, r.isoDate, P, "constrain"), X = vo(i, H, yt(H.year, H.month, H.day + g.date.days), "week"), te = kn(g.date.weeks + X.weeks, a, "trunc");
      l = te, d = te + a * t, u = Ye(g.date, 0, l), f = Ye(g.date, 0, d);
      break;
    }
    case "day": {
      const P = kn(g.date.days, a, "trunc");
      l = P, d = P + a * t, u = Ye(g.date, l), f = Ye(g.date, d);
      break;
    }
  }
  const v = xt(i, r.isoDate, u, "constrain"), b = xt(i, r.isoDate, f, "constrain");
  let x, w;
  const E = ne(v, r.time), C = ne(b, r.time);
  o ? (x = ze(o, E, "compatible"), w = ze(o, C, "compatible")) : (x = $e(E), w = $e(C));
  const _ = K.fromEpochNsDiff(n, x), N = K.fromEpochNsDiff(w, x), $ = Bo(c, t < 0 ? "negative" : "positive"), O = _.add(_).abs().subtract(N.abs()).sign(), z = Math.abs(l) / a % 2 == 0, U = _.isZero() ? Math.abs(l) : _.cmp(N) ? Jo(Math.abs(l), Math.abs(d), O, z, $) : Math.abs(d), J = new K(h.add(h.multiply(N.totalNs, h.BigInt(l)), h.multiply(_.totalNs, h.BigInt(a * t)))).fdiv(N.totalNs), ee = U === Math.abs(d);
  return g = { date: ee ? f : u, time: K.ZERO }, { nudgeResult: { duration: g, nudgedEpochNs: ee ? w : x, didExpandCalendarUnit: ee }, total: J };
}
function ci(t, e, n, r, o, i, a, s, c) {
  let l = t;
  const d = At(s) || r && s === "day", u = Yc(l) < 0 ? -1 : 1;
  let f;
  return d ? { nudgeResult: f } = Fc(u, l, e, n, r, o, a, s, c) : f = r ? (function(g, v, b, x, w, E, C, _) {
    let N = v;
    const $ = xt(w, b.isoDate, N.date, "constrain"), O = ne($, b.time), z = ne(yt($.year, $.month, $.day + g), b.time), U = ze(x, O, "compatible"), J = ze(x, z, "compatible"), ee = K.fromEpochNsDiff(J, U);
    if (ee.sign() !== g) throw new RangeError("time zone returned inconsistent Instants");
    const P = h.BigInt(pr[C] * E);
    let H = N.time.round(P, _);
    const X = H.subtract(ee), te = X.sign() !== -g;
    let ce, G;
    return te ? (ce = g, H = X.round(P, _), G = H.addToEpochNs(J)) : (ce = 0, G = H.addToEpochNs(U)), { duration: an(Ye(N.date, N.date.days + ce), H), nudgedEpochNs: G, didExpandCalendarUnit: te };
  })(u, l, n, r, o, a, s, c) : (function(g, v, b, x, w, E) {
    let C = g;
    const _ = C.time.add24HourDays(C.date.days), N = _.round(h.BigInt(x * pr[w]), E), $ = N.subtract(_), { quotient: O } = _.divmod(So), { quotient: z } = N.divmod(So), U = Math.sign(z - O) === _.sign(), J = $.addToEpochNs(v);
    let ee = 0, P = N;
    return tn(b) === "date" && (ee = z, P = N.add(K.fromComponents(24 * -z, 0, 0, 0, 0, 0))), { duration: { date: Ye(C.date, ee), time: P }, nudgedEpochNs: J, didExpandCalendarUnit: U };
  })(l, e, i, a, s, c), l = f.duration, f.didExpandCalendarUnit && s !== "week" && (l = (function(g, v, b, x, w, E, C, _) {
    let N = v;
    if (_ === C) return N;
    const $ = Fr.indexOf(C);
    for (let O = Fr.indexOf(_) - 1; O >= $; O--) {
      const z = Fr[O];
      if (z === "week" && C !== "week") continue;
      let U;
      switch (z) {
        case "year":
          U = { years: N.date.years + g, months: 0, weeks: 0, days: 0 };
          break;
        case "month": {
          const P = N.date.months + g;
          U = Ye(N.date, 0, 0, P);
          break;
        }
        case "week": {
          const P = N.date.weeks + g;
          U = Ye(N.date, 0, P);
          break;
        }
      }
      const J = ne(xt(E, x.isoDate, U, "constrain"), x.time);
      let ee;
      if (ee = w ? ze(w, J, "compatible") : $e(J), Io(b, ee) === -g) break;
      N = { date: U, time: K.ZERO };
    }
    return N;
  })(u, l, f.nudgedEpochNs, n, r, o, i, on(s, "day"))), l;
}
function ls(t, e, n, r, o, i) {
  return At(i) || r && i === "day" ? Fc(Yc(t) < 0 ? -1 : 1, t, e, n, r, o, 1, i, "trunc").total : Zr(t.time.add24HourDays(t.date.days), i);
}
function qc(t, e, n, r, o, i, a) {
  if (vr(t, e) == 0) return { date: { years: 0, months: 0, weeks: 0, days: 0 }, time: K.ZERO };
  qn(t), qn(e);
  const s = Ac(t, e, n, r);
  return i === "nanosecond" && o === 1 ? s : ci(s, $e(e), t, null, n, r, o, i, a);
}
function Hc(t, e, n, r, o, i, a, s) {
  if (tn(o) === "time") return ha(t, e, i, a, s);
  const c = jc(t, e, n, r, o);
  return a === "nanosecond" && i === 1 ? c : ci(c, e, It(n, t), n, r, o, i, a, s);
}
function _r(t, e, n, r, o, i) {
  const a = gr.reduce(((g, v) => {
    const b = v[0], x = v[1], w = v[2];
    return n !== "datetime" && w !== n || r.includes(x) || g.push(x, b), g;
  }), []);
  let s = pt(e, "largestUnit", n, "auto");
  if (r.includes(s)) throw new RangeError(`largestUnit must be one of ${a.join(", ")}, not ${s}`);
  const c = Er(e);
  let l = zt(e, "trunc");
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
  const d = pt(e, "smallestUnit", n, o);
  if (r.includes(d)) throw new RangeError(`smallestUnit must be one of ${a.join(", ")}, not ${d}`);
  const u = on(i, d);
  if (s === "auto" && (s = u), on(s, d) !== s) throw new RangeError(`largestUnit ${s} cannot be smaller than smallestUnit ${d}`);
  const f = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[d];
  return f !== void 0 && kr(c, f, !1), { largestUnit: s, roundingIncrement: c, roundingMode: l, smallestUnit: d };
}
function ds(t, e, n, r) {
  const o = Pr(n), i = _r(t, I(r), "time", [], "nanosecond", "second");
  let a = Mt(ha(m(e, A), m(o, A), i.roundingIncrement, i.smallestUnit, i.roundingMode), i.largestUnit);
  return t === "since" && (a = vt(a)), a;
}
function us(t, e, n, r) {
  const o = Lr(n), i = m(e, T), a = m(o, T);
  if (!Wt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = _r(t, I(r), "date", [], "day", "day"), c = Ie("%Temporal.Duration%"), l = m(e, j), d = m(o, j);
  if (Gt(l, d) === 0) return new c();
  let u = { date: vo(i, l, d, s.largestUnit), time: K.ZERO };
  if (s.smallestUnit !== "day" || s.roundingIncrement !== 1) {
    const g = ne(l, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    u = ci(u, $e(ne(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), g, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let f = Mt(u, "day");
  return t === "since" && (f = vt(f)), f;
}
function hs(t, e, n, r) {
  const o = Sr(n), i = m(e, T), a = m(o, T);
  if (!Wt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = _r(t, I(r), "datetime", [], "nanosecond", "day"), c = Ie("%Temporal.Duration%"), l = m(e, me), d = m(o, me);
  if (vr(l, d) === 0) return new c();
  let u = Mt(qc(l, d, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  return t === "since" && (u = vt(u)), u;
}
function ms(t, e, n, r) {
  const o = En(n), i = _r(t, I(r), "time", [], "nanosecond", "hour");
  let a = ua(m(e, pe), m(o, pe));
  a = Fo(a, i.roundingIncrement, i.smallestUnit, i.roundingMode);
  let s = Mt(an({ years: 0, months: 0, weeks: 0, days: 0 }, a), i.largestUnit);
  return t === "since" && (s = vt(s)), s;
}
function fs(t, e, n, r) {
  const o = Yr(n), i = m(e, T), a = m(o, T);
  if (!Wt(i, a)) throw new RangeError(`cannot compute difference between months of ${i} and ${a} calendars`);
  const s = _r(t, I(r), "date", ["week", "day"], "month", "year"), c = Ie("%Temporal.Duration%");
  if (Gt(m(e, j), m(o, j)) == 0) return new c();
  const l = at(i, m(e, j), "year-month");
  l.day = 1;
  const d = Nn(i, l, "constrain"), u = at(i, m(o, j), "year-month");
  u.day = 1;
  const f = Nn(i, u, "constrain");
  let g = { date: Ye(vo(i, d, f, s.largestUnit), 0, 0), time: K.ZERO };
  if (s.smallestUnit !== "month" || s.roundingIncrement !== 1) {
    const b = ne(d, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    g = ci(g, $e(ne(f, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 })), b, null, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode);
  }
  let v = Mt(g, "day");
  return t === "since" && (v = vt(v)), v;
}
function gs(t, e, n, r) {
  const o = zr(n), i = m(e, T), a = m(o, T);
  if (!Wt(i, a)) throw new RangeError(`cannot compute difference between dates of ${i} and ${a} calendars`);
  const s = _r(t, I(r), "datetime", [], "nanosecond", "hour"), c = m(e, A), l = m(o, A), d = Ie("%Temporal.Duration%");
  let u;
  if (tn(s.largestUnit) !== "date") u = Mt(ha(c, l, s.roundingIncrement, s.smallestUnit, s.roundingMode), s.largestUnit);
  else {
    const f = m(e, re);
    if (!Rc(f, m(o, re))) throw new RangeError("When calculating difference between time zones, largestUnit must be 'hours' or smaller because day lengths can vary between time zones due to DST or time zone offset changes.");
    if (h.equal(c, l)) return new d();
    u = Mt(Hc(c, l, f, i, s.largestUnit, s.roundingIncrement, s.smallestUnit, s.roundingMode), "hour");
  }
  return t === "since" && (u = vt(u)), u;
}
function yr({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a) {
  let s = n, c = i;
  return s += a.sec, c += a.subsec, Cn(t, e, s, r, o, c);
}
function qi(t, e) {
  const n = e.addToEpochNs(t);
  return Kt(n), n;
}
function Ur(t, e, n, r, o = "constrain") {
  if (ii(r.date) === 0) return qi(t, r.time);
  const i = It(e, t);
  return qi(ze(e, ne(xt(n, i.isoDate, r.date, o), i.time), "compatible"), r.time);
}
function ps(t, e, n) {
  let r = Rt(n);
  t === "subtract" && (r = vt(r));
  const o = on(en(e), en(r));
  if (At(o)) throw new RangeError("For years, months, or weeks arithmetic, use date arithmetic relative to a starting point");
  const i = qt(e), a = qt(r);
  return Mt(an({ years: 0, months: 0, weeks: 0, days: 0 }, i.time.add(a.time)), o);
}
function ys(t, e, n) {
  let r = Rt(n);
  t === "subtract" && (r = vt(r));
  const o = en(r);
  if (tn(o) === "date") throw new RangeError(`Duration field ${o} not supported by Temporal.Instant. Try Temporal.ZonedDateTime instead.`);
  const i = qt(r);
  return Ft(qi(m(e, A), i.time));
}
function vs(t, e, n, r) {
  const o = m(e, T);
  let i = Rt(n);
  t === "subtract" && (i = vt(i));
  const a = Uc(i), s = B(I(r));
  return ot(xt(o, m(e, j), a, s), o);
}
function ws(t, e, n, r) {
  let o = Rt(n);
  t === "subtract" && (o = vt(o));
  const i = B(I(r)), a = m(e, T), s = qt(o), c = m(e, me), l = yr(c.time, s.time), d = Ye(s.date, l.deltaDays);
  return si(d.years, d.months, d.weeks, d.days, 0, 0, 0, 0, 0, 0), _t(ne(xt(a, c.isoDate, d, i), l), a);
}
function bs(t, e, n) {
  let r = Rt(n);
  t === "subtract" && (r = vt(r));
  const o = qt(r), { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = yr(m(e, pe), o.time);
  return nn(ri(i, a, s, c, l, d, "reject"));
}
function xs(t, e, n, r) {
  let o = Rt(n);
  t === "subtract" && (o = vt(o));
  const i = B(I(r)), a = jo(o), s = m(e, T), c = at(s, m(e, j), "year-month");
  c.day = 1;
  let l = Nn(s, c, "constrain");
  if (a < 0) {
    const u = xt(s, l, { months: 1 }, "constrain");
    l = yt(u.year, u.month, u.day - 1);
  }
  const d = Uc(o);
  return Bn(l), dr(Qr(s, at(s, xt(s, l, d, i), "year-month"), i), s);
}
function Cs(t, e, n, r) {
  let o = Rt(n);
  t === "subtract" && (o = vt(o));
  const i = B(I(r)), a = m(e, re), s = m(e, T), c = sr(o);
  return Pe(Ur(m(e, A), a, s, c, i), a, s);
}
function kn(t, e, n) {
  const r = Math.trunc(t / e), o = t % e, i = t < 0 ? "negative" : "positive", a = Math.abs(r), s = a + 1, c = mt(Math.abs(2 * o) - e), l = a % 2 == 0, d = Bo(n, i), u = o === 0 ? a : Jo(a, s, c, l, d);
  return e * (i === "positive" ? u : -u);
}
function Hi(t, e, n, r) {
  const o = pr[n] * e;
  return (function(i, a, s) {
    const c = Jt(i), l = Jt(a), d = h.divide(c, l), u = h.remainder(c, l), f = Bo(s, "positive");
    let g, v;
    h.lessThan(c, bt) ? (g = h.subtract(d, Gr), v = d) : (g = d, v = h.add(d, Gr));
    const b = Io(Pn(h.multiply(u, ra)), l) * (h.lessThan(c, bt) ? -1 : 1) + 0, x = h.equal(u, bt) ? d : Jo(g, v, b, ec(g), f);
    return h.multiply(x, l);
  })(t, h.BigInt(o), r);
}
function Zi(t, e, n, r) {
  Fi(t);
  const { year: o, month: i, day: a } = t.isoDate, s = Wi(t.time, e, n, r);
  return ne(yt(o, i, a + s.deltaDays), s);
}
function Wi({ hour: t, minute: e, second: n, millisecond: r, microsecond: o, nanosecond: i }, a, s, c) {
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
  const d = pr[s], u = kn(l, d * a, c) / d;
  switch (s) {
    case "day":
      return { deltaDays: u, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 };
    case "hour":
      return Cn(u, 0, 0, 0, 0, 0);
    case "minute":
      return Cn(t, u, 0, 0, 0, 0);
    case "second":
      return Cn(t, e, u, 0, 0, 0);
    case "millisecond":
      return Cn(t, e, n, u, 0, 0);
    case "microsecond":
      return Cn(t, e, n, r, u, 0);
    case "nanosecond":
      return Cn(t, e, n, r, o, u);
    default:
      throw new Error(`Invalid unit ${s}`);
  }
}
function Fo(t, e, n, r) {
  const o = pr[n];
  return t.round(h.BigInt(o * e), r);
}
function Zr(t, e) {
  const n = pr[e];
  return t.fdiv(h.BigInt(n));
}
function Gt(t, e) {
  return t.year !== e.year ? mt(t.year - e.year) : t.month !== e.month ? mt(t.month - e.month) : t.day !== e.day ? mt(t.day - e.day) : 0;
}
function Ki(t, e) {
  return t.hour !== e.hour ? mt(t.hour - e.hour) : t.minute !== e.minute ? mt(t.minute - e.minute) : t.second !== e.second ? mt(t.second - e.second) : t.millisecond !== e.millisecond ? mt(t.millisecond - e.millisecond) : t.microsecond !== e.microsecond ? mt(t.microsecond - e.microsecond) : t.nanosecond !== e.nanosecond ? mt(t.nanosecond - e.nanosecond) : 0;
}
function vr(t, e) {
  const n = Gt(t.isoDate, e.isoDate);
  return n !== 0 ? n : Ki(t.time, e.time);
}
function Zc(t) {
  const e = qo(t);
  return globalThis.BigInt !== void 0 ? globalThis.BigInt(e.toString(10)) : e;
}
function Lt(t, e) {
  const n = Jt(t), { quotient: r, remainder: o } = $r(n, lo);
  let i = h.toNumber(r);
  return e === "floor" && h.toNumber(o) < 0 && (i -= 1), e === "ceil" && h.toNumber(o) > 0 && (i += 1), i;
}
function Ht(t) {
  if (!Number.isInteger(t)) throw new RangeError("epoch milliseconds must be an integer");
  return h.multiply(h.BigInt(t), lo);
}
function qo(t) {
  let e = t;
  if (typeof t == "object") {
    const n = t[Symbol.toPrimitive];
    n && typeof n == "function" && (e = n.call(t, "number"));
  }
  if (typeof e == "number") throw new TypeError("cannot convert number to bigint");
  return typeof e == "bigint" ? h.BigInt(e.toString(10)) : h.BigInt(e);
}
const Gi = (() => {
  let t = h.BigInt(Date.now() % 1e6);
  return () => {
    const e = Date.now(), n = h.BigInt(e), r = h.add(Ht(e), t);
    return t = h.remainder(n, lo), h.greaterThan(r, fr) ? fr : h.lessThan(r, Vr) ? Vr : r;
  };
})();
function Or() {
  return new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function mt(t) {
  return t < 0 ? -1 : t > 0 ? 1 : t;
}
function I(t) {
  if (t === void 0) return /* @__PURE__ */ Object.create(null);
  if (ye(t) && t !== null) return t;
  throw new TypeError("Options parameter must be an object, not " + (t === null ? "null" : typeof t));
}
function Zn(t, e) {
  const n = /* @__PURE__ */ Object.create(null);
  return n[t] = e, n;
}
function sn(t, e, n, r) {
  let o = t[e];
  if (o !== void 0) {
    if (o = ti(o), !n.includes(o)) throw new RangeError(`${e} must be one of ${n.join(", ")}, not ${o}`);
    return o;
  }
  if (r === un) throw new RangeError(`${e} option is required`);
  return r;
}
function ct(t) {
  const e = to(t);
  if (!gd.includes(to(e))) throw new RangeError(`invalid calendar identifier ${e}`);
  switch (e) {
    case "ethiopic-amete-alem":
      return "ethioaa";
    case "islamicc":
      return "islamic-civil";
  }
  return e;
}
function to(t) {
  let e = "";
  for (let n = 0; n < t.length; n++) {
    const r = t.charCodeAt(n);
    e += r >= 65 && r <= 90 ? String.fromCharCode(r + 32) : String.fromCharCode(r);
  }
  return e;
}
function In(t) {
  throw new TypeError(`Do not use built-in arithmetic operators with Temporal objects. When comparing, use ${t === "PlainMonthDay" ? "Temporal.PlainDate.compare(obj1.toPlainDate(year), obj2.toPlainDate(year))" : `Temporal.${t}.compare(obj1, obj2)`}, not obj1 > obj2. When coercing to strings, use \`\${obj}\` or String(obj), not '' + obj. When coercing to numbers, use properties or methods of the object, not \`+obj\`. When concatenating with strings, use \`\${str}\${obj}\` or str.concat(obj), not str + obj. In React, coerce to a string before rendering a Temporal object.`);
}
const Cd = new RegExp(`^${fc.source}$`), Dd = new RegExp(`^${/([+-])([01][0-9]|2[0-3])(?::?([0-5][0-9])(?::?([0-5][0-9])(?:[.,](\d{1,9}))?)?)?/.source}$`);
function Wc(t, e, n, r = t(e), o = t(n)) {
  let i = e, a = n, s = r, c = o;
  for (; a - i > 1; ) {
    let l = Math.trunc((i + a) / 2);
    const d = t(l);
    d === s ? (i = l, s = d) : d === c && (a = l, c = d);
  }
  return a;
}
function Kc(t) {
  return [...t];
}
function Gc(t, e) {
  if (t !== "gregory" && t !== "iso8601") return;
  const n = Co[t];
  let r = e.year;
  const { dayOfWeek: o, dayOfYear: i, daysInYear: a } = n.isoToDate(e, { dayOfWeek: !0, dayOfYear: !0, daysInYear: !0 }), s = n.getFirstDayOfWeek(), c = n.getMinimalDaysInFirstWeek();
  let l = (o + 7 - s) % 7, d = (o - i + 7001 - s) % 7, u = Math.floor((i - 1 + d) / 7);
  if (7 - d >= c && ++u, u == 0) u = (function(f, g, v, b) {
    let x = (b - f - v + 1) % 7;
    x < 0 && (x += 7);
    let w = Math.floor((v + x - 1) / 7);
    return 7 - x >= g && ++w, w;
  })(s, c, i + n.isoToDate(n.dateAdd(e, { years: -1 }, "constrain"), { daysInYear: !0 }).daysInYear, o), r--;
  else if (i >= a - 5) {
    let f = (l + a - i) % 7;
    f < 0 && (f += 7), 6 - f >= c && i + 7 - l > a && (u = 1, r++);
  }
  return { week: u, year: r };
}
function Ds(t, e, n, r, o) {
  if (e !== o.year) {
    if (t * (e - o.year) > 0) return !0;
  } else if (n !== o.month) {
    if (t * (n - o.month) > 0) return !0;
  } else if (r !== o.day && t * (r - o.day) > 0) return !0;
  return !1;
}
const Co = {};
function Wn(t) {
  if (!t.startsWith("M")) throw new RangeError(`Invalid month code: ${t}.  Month codes must start with M.`);
  const e = +t.slice(1);
  if (Number.isNaN(e)) throw new RangeError(`Invalid month code: ${t}`);
  return e;
}
function Zt(t, e = !1) {
  return `M${`${t}`.padStart(2, "0")}${e ? "L" : ""}`;
}
function ma(t, e = void 0, n = 12) {
  let { month: r, monthCode: o } = t;
  if (o === void 0) {
    if (r === void 0) throw new TypeError("Either month or monthCode are required");
    e === "reject" && _e(r, 1, n), e === "constrain" && (r = rt(r, 1, n)), o = Zt(r);
  } else {
    const i = Wn(o);
    if (o !== Zt(i)) throw new RangeError(`Invalid month code: ${o}`);
    if (r !== void 0 && r !== i) throw new RangeError(`monthCode ${o} and month ${r} must match if both are present`);
    if (r = i, r < 1 || r > n) throw new RangeError(`Invalid monthCode: ${o}`);
  }
  return { ...t, month: r, monthCode: o };
}
Co.iso8601 = { resolveFields(t, e) {
  if ((e === "date" || e === "year-month") && t.year === void 0) throw new TypeError("year is required");
  if ((e === "date" || e === "month-day") && t.day === void 0) throw new TypeError("day is required");
  Object.assign(t, ma(t));
}, dateToISO: (t, e) => qr(t.year, t.month, t.day, e), monthDayToISOReferenceDate(t, e) {
  const { month: n, day: r } = qr(t.year ?? 1972, t.month, t.day, e);
  return { month: n, day: r, year: 1972 };
}, extraFields: () => [], fieldKeysToIgnore(t) {
  const e = /* @__PURE__ */ new Set();
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    e.add(r), r === "month" ? e.add("monthCode") : r === "monthCode" && e.add("month");
  }
  return Kc(e);
}, dateAdd(t, { years: e = 0, months: n = 0, weeks: r = 0, days: o = 0 }, i) {
  let { year: a, month: s, day: c } = t;
  return a += e, s += n, { year: a, month: s } = zn(a, s), { year: a, month: s, day: c } = qr(a, s, c, i), c += o + 7 * r, yt(a, s, c);
}, dateUntil(t, e, n) {
  const r = -Gt(t, e);
  if (r === 0) return { years: 0, months: 0, weeks: 0, days: 0 };
  let o, i = 0, a = 0;
  if (n === "year" || n === "month") {
    let d = e.year - t.year;
    for (d !== 0 && (d -= r); !Ds(r, t.year + d, t.month, t.day, e); ) i = d, d += r;
    let u = r;
    for (o = zn(t.year + i, t.month + u); !Ds(r, o.year, o.month, t.day, e); ) a = u, u += r, o = zn(o.year, o.month + r);
    n === "month" && (a += 12 * i, i = 0);
  }
  o = zn(t.year + i, t.month + a);
  const s = zc(o.year, o.month, t.day);
  let c = 0, l = Hn(e.year, e.month - 1, e.day) - Hn(s.year, s.month - 1, s.day);
  return n === "week" && (c = Math.trunc(l / 7), l %= 7), { years: i, months: a, weeks: c, days: l };
}, isoToDate({ year: t, month: e, day: n }, r) {
  const o = { era: void 0, eraYear: void 0, year: t, month: e, day: n, daysInWeek: 7, monthsInYear: 12 };
  if (r.monthCode && (o.monthCode = Zt(e)), r.dayOfWeek) {
    const i = e + (e < 3 ? 10 : -2), a = t - (e < 3 ? 1 : 0), s = Math.floor(a / 100), c = a - 100 * s, l = (n + Math.floor(2.6 * i - 0.2) + (c + Math.floor(c / 4)) + (Math.floor(s / 4) - 2 * s)) % 7;
    o.dayOfWeek = l + (l <= 0 ? 7 : 0);
  }
  if (r.dayOfYear) {
    let i = n;
    for (let a = e - 1; a > 0; a--) i += An(t, a);
    o.dayOfYear = i;
  }
  return r.weekOfYear && (o.weekOfYear = Gc("iso8601", { year: t, month: e, day: n })), r.daysInMonth && (o.daysInMonth = An(t, e)), (r.daysInYear || r.inLeapYear) && (o.inLeapYear = Ao(t), o.daysInYear = o.inLeapYear ? 366 : 365), o;
}, getFirstDayOfWeek: () => 1, getMinimalDaysInFirstWeek: () => 4 };
class Te {
  constructor(e) {
    if (this.map = /* @__PURE__ */ new Map(), this.calls = 0, this.hits = 0, this.misses = 0, e !== void 0) {
      let n = 0;
      for (const r of e.map.entries()) {
        if (++n > Te.MAX_CACHE_ENTRIES) break;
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
    if (Te.objectMap.get(e)) throw new RangeError("object already cached");
    Te.objectMap.set(e, this), this.report();
  }
  static getCacheForObject(e) {
    let n = Te.objectMap.get(e);
    return n || (n = new Te(), Te.objectMap.set(e, n)), n;
  }
}
function Vc({ isoYear: t, isoMonth: e, isoDay: n }) {
  return `${xo(t)}-${Ct(e)}-${Ct(n)}T00:00Z`;
}
function Ei(t, e) {
  return { years: t.year - e.year, months: t.month - e.month, days: t.day - e.day };
}
Te.objectMap = /* @__PURE__ */ new WeakMap(), Te.MAX_CACHE_ENTRIES = 1e3;
class Jn {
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
    const c = Vc({ isoYear: r, isoMonth: o, isoDay: i }), l = this.getCalendarParts(c), d = {};
    for (let f = 0; f < l.length; f++) {
      const { type: g, value: v } = l[f];
      if (g !== "year" && g !== "relatedYear" || (this.hasEra ? d.eraYear = +v : d.year = +v), g === "month") {
        const b = /^([0-9]*)(.*?)$/.exec(v);
        if (!b || b.length != 3 || !b[1] && !b[2]) throw new RangeError(`Unexpected month: ${v}`);
        if (d.month = b[1] ? +b[1] : 1, d.month < 1) throw new RangeError(`Invalid month ${v} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10527)`);
        if (d.month > 13) throw new RangeError(`Invalid month ${v} from ${c}[u-ca-${this.id}] (probably due to https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
        b[2] && (d.monthExtra = b[2]);
      }
      g === "day" && (d.day = +v), this.hasEra && g === "era" && v != null && v !== "" && (d.era = v.split(" (")[0].normalize("NFD").replace(/[^-0-9 \p{L}]/gu, "").replace(/ /g, "-").toLowerCase());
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
    return { month: s, monthCode: c } = ma(i, r, a), { ...i, month: s, monthCode: c };
  }
  regulateMonthDayNaive(e, n, r) {
    const o = this.monthsInYear(e, r);
    let { month: i, day: a } = e;
    return n === "reject" ? (_e(i, 1, o), _e(a, 1, this.maximumMonthLength(e))) : (i = rt(i, 1, o), a = rt(a, 1, this.maximumMonthLength({ ...e, month: i }))), { ...e, month: i, day: a };
  }
  calendarToIsoDate(e, n = "constrain", r) {
    const o = e;
    let i = this.adjustCalendarDate(e, r, n, !1);
    i = this.regulateMonthDayNaive(i, n, r);
    const { year: a, month: s, day: c } = i, l = JSON.stringify({ func: "calendarToIsoDate", year: a, month: s, day: c, overflow: n, id: this.id });
    let d, u = r.get(l);
    if (u || o.year !== void 0 && o.month !== void 0 && o.day !== void 0 && (o.year !== i.year || o.month !== i.month || o.day !== i.day) && (d = JSON.stringify({ func: "calendarToIsoDate", year: o.year, month: o.month, day: o.day, overflow: n, id: this.id }), u = r.get(d), u)) return u;
    let f = this.estimateIsoDate({ year: a, month: s, day: c });
    const g = (E) => {
      let C = this.addDaysIso(f, E);
      if (i.day > this.minimumMonthLength(i)) {
        let _ = this.isoToCalendarDate(C, r);
        for (; _.month !== s || _.year !== a; ) {
          if (n === "reject") throw new RangeError(`day ${c} does not exist in month ${s} of year ${a}`);
          C = this.addDaysIso(C, -1), _ = this.isoToCalendarDate(C, r);
        }
      }
      return C;
    };
    let v = 0, b = this.isoToCalendarDate(f, r), x = Ei(i, b);
    if (x.years !== 0 || x.months !== 0 || x.days !== 0) {
      const E = 365 * x.years + 30 * x.months + x.days;
      f = this.addDaysIso(f, E), b = this.isoToCalendarDate(f, r), x = Ei(i, b), x.years === 0 && x.months === 0 ? f = g(x.days) : v = this.compareCalendarDates(i, b);
    }
    let w = 8;
    for (; v; ) {
      f = this.addDaysIso(f, v * w);
      const E = b;
      b = this.isoToCalendarDate(f, r);
      const C = v;
      if (v = this.compareCalendarDates(i, b), v) {
        if (x = Ei(i, b), x.years === 0 && x.months === 0) f = g(x.days), v = 0;
        else if (C && v !== C) if (w > 1) w /= 2;
        else {
          if (n === "reject") throw new RangeError(`Can't find ISO date from calendar date: ${JSON.stringify({ ...o })}`);
          this.compareCalendarDates(b, E) > 0 && (f = this.addDaysIso(f, -1)), v = 0;
        }
      }
    }
    if (r.set(l, f), d && r.set(d, f), i.year === void 0 || i.month === void 0 || i.day === void 0 || i.monthCode === void 0 || this.hasEra && (i.era === void 0 || i.eraYear === void 0)) throw new RangeError("Unexpected missing property");
    return f;
  }
  compareCalendarDates(e, n) {
    return e.year !== n.year ? mt(e.year - n.year) : e.month !== n.month ? mt(e.month - n.month) : e.day !== n.day ? mt(e.day - n.day) : 0;
  }
  regulateDate(e, n = "constrain", r) {
    const o = this.calendarToIsoDate(e, n, r);
    return this.isoToCalendarDate(o, r);
  }
  addDaysIso(e, n) {
    return yt(e.year, e.month, e.day + n);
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
        const v = this.monthsInYear(d, o);
        for (; i.month - 1 != l % v; ) g = this.addDaysIso(g, -1), i = this.isoToCalendarDate(g, o);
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
          let v = 0;
          n.monthCode > e.monthCode && (v = 1), n.monthCode < e.monthCode && (v = -1), v || (v = Math.sign(u)), c = v * l < 0 ? d - l : d;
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
    return Hn(i.year, i.month - 1, i.day) - Hn(o.year, o.month - 1, o.day);
  }
  monthDaySearchStartYear(e, n) {
    return 1972;
  }
  monthDayFromFields(e, n, r) {
    let o, i, a, s, c, { era: l, eraYear: d, year: u, month: f, monthCode: g, day: v } = e;
    if (f !== void 0 && u === void 0 && (!this.hasEra || l === void 0 || d === void 0)) throw new TypeError("when month is present, year (or era and eraYear) are required");
    (g === void 0 || u !== void 0 || this.hasEra && d !== void 0) && ({ monthCode: g, day: v } = this.isoToCalendarDate(this.calendarToIsoDate(e, n, r), r));
    const b = { year: this.monthDaySearchStartYear(g, v), month: 12, day: 31 }, x = this.isoToCalendarDate(b, r), w = x.monthCode > g || x.monthCode === g && x.day >= v ? x.year : x.year - 1;
    for (let E = 0; E < 20; E++) {
      const C = this.adjustCalendarDate({ day: v, monthCode: g, year: w - E }, r), _ = this.calendarToIsoDate(C, "constrain", r), N = this.isoToCalendarDate(_, r);
      if ({ year: o, month: i, day: a } = _, N.monthCode === g && N.day === v) return { month: i, day: a, year: o };
      if (n === "constrain") {
        const $ = this.maxLengthOfMonthCodeInAnyYear(N.monthCode);
        if (N.monthCode === g && N.day === $ && v > $) return { month: i, day: a, year: o };
        (s === void 0 || N.monthCode === s.monthCode && N.day > s.day) && (s = N, c = _);
      }
    }
    if (n === "constrain" && c !== void 0) return c;
    throw new RangeError(`No recent ${this.id} year with monthCode ${g} and day ${v}`);
  }
  getFirstDayOfWeek() {
  }
  getMinimalDaysInFirstWeek() {
  }
}
class Ed extends Jn {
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
    return this.inLeapYear({ year: e }) ? n === 6 ? Zt(5, !0) : Zt(n < 6 ? n : n - 1) : Zt(n);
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
      a = Wn(s), this.inLeapYear({ year: i }) && a >= 6 && a++;
      const d = this.monthsInYear({ year: i });
      if (a < 1 || a > d) throw new RangeError(`Invalid monthCode: ${s}`);
    }
    else if (r === "reject" ? (_e(a, 1, this.monthsInYear({ year: i })), _e(c, 1, this.maximumMonthLength({ year: i, month: a }))) : (a = rt(a, 1, this.monthsInYear({ year: i })), c = rt(c, 1, this.maximumMonthLength({ year: i, month: a }))), s === void 0) s = this.getMonthCode(i, a);
    else if (this.getMonthCode(i, a) !== s) throw new RangeError(`monthCode ${s} doesn't correspond to month ${a} in Hebrew year ${i}`);
    return { ...e, day: c, month: a, monthCode: s, year: i };
  }
}
class Mr extends Jn {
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
class kd extends Mr {
  constructor() {
    super(...arguments), this.id = "islamic";
  }
}
class Td extends Mr {
  constructor() {
    super(...arguments), this.id = "islamic-umalqura";
  }
}
class _d extends Mr {
  constructor() {
    super(...arguments), this.id = "islamic-tbla";
  }
}
class Md extends Mr {
  constructor() {
    super(...arguments), this.id = "islamic-civil";
  }
}
class Nd extends Mr {
  constructor() {
    super(...arguments), this.id = "islamic-rgsa";
  }
}
class Od extends Mr {
  constructor() {
    super(...arguments), this.id = "islamicc";
  }
}
class Rd extends Jn {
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
    return Wn(e) <= 6 ? 31 : 30;
  }
  estimateIsoDate(e) {
    const { year: n } = this.adjustCalendarDate(e);
    return { year: n + 621, month: 1, day: 1 };
  }
}
class $d extends Jn {
  constructor() {
    super(...arguments), this.id = "indian", this.calendarType = "solar", this.months = { 1: { length: 30, month: 3, day: 22, leap: { length: 31, month: 3, day: 21 } }, 2: { length: 31, month: 4, day: 21 }, 3: { length: 31, month: 5, day: 22 }, 4: { length: 31, month: 6, day: 22 }, 5: { length: 31, month: 7, day: 23 }, 6: { length: 31, month: 8, day: 23 }, 7: { length: 30, month: 9, day: 23 }, 8: { length: 30, month: 10, day: 23 }, 9: { length: 30, month: 11, day: 22 }, 10: { length: 30, month: 12, day: 22 }, 11: { length: 30, month: 1, nextYear: !0, day: 21 }, 12: { length: 30, month: 2, nextYear: !0, day: 20 } }, this.vulnerableToBceBug = (/* @__PURE__ */ new Date("0000-01-01T00:00Z")).toLocaleDateString("en-US-u-ca-indian", { timeZone: "UTC" }) !== "10/11/-79 Saka";
  }
  inLeapYear(e) {
    return fa(e.year + 78);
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
    const n = Wn(e);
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
    return yt(n.year + 78 + (r.nextYear ? 1 : 0), r.month, r.day + n.day - 1);
  }
  checkIcuBugs(e) {
    if (this.vulnerableToBceBug && e.year < 1) throw new RangeError(`calendar '${this.id}' is broken for ISO dates before 0001-01-01 (see https://bugs.chromium.org/p/v8/issues/detail?id=10529)`);
  }
}
function fa(t) {
  return t % 4 == 0 && (t % 100 != 0 || t % 400 == 0);
}
class Xc extends Jn {
  constructor(e, n) {
    super(), this.calendarType = "solar", this.id = e, this.isoEpoch = n;
  }
  inLeapYear(e) {
    const { year: n } = this.estimateIsoDate({ month: 1, day: 1, year: e.year });
    return fa(n);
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
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][Wn(e) - 1];
  }
  estimateIsoDate(e) {
    const n = this.adjustCalendarDate(e);
    return qr(n.year + this.isoEpoch.year, n.month + this.isoEpoch.month, n.day + this.isoEpoch.day, "constrain");
  }
}
class Qc extends Jn {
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
    return fa(n);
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
    return [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][Wn(e) - 1];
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
    return i === void 0 && (o = { ...o, month: Wn(a) }), this.validateCalendarDate(o), o = this.completeEraYear(o), super.adjustCalendarDate(o, n, r);
  }
  estimateIsoDate(e) {
    const n = this.adjustCalendarDate(e), { year: r, month: o, day: i } = n, { anchorEra: a } = this;
    return qr(r + a.isoEpoch.year - (a.hasYearZero ? 0 : 1), o, i, "constrain");
  }
}
class ga extends Qc {
  constructor(e, n) {
    super(e, n);
  }
  isoToCalendarDate(e) {
    const { year: n, month: r, day: o } = e, i = Zt(r), a = n - this.anchorEra.isoEpoch.year + 1;
    return this.completeEraYear({ year: a, month: r, monthCode: i, day: o });
  }
}
const jt = { inLeapYear(t) {
  const { year: e } = t;
  return (e + 1) % 4 == 0;
}, monthsInYear: () => 13, minimumMonthLength(t) {
  const { month: e } = t;
  return e === 13 ? this.inLeapYear(t) ? 6 : 5 : 30;
}, maximumMonthLength(t) {
  return this.minimumMonthLength(t);
}, maxLengthOfMonthCodeInAnyYear: (t) => t === "M13" ? 6 : 30 };
class Id extends Xc {
  constructor(e, n) {
    super(e, n), this.inLeapYear = jt.inLeapYear, this.monthsInYear = jt.monthsInYear, this.minimumMonthLength = jt.minimumMonthLength, this.maximumMonthLength = jt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = jt.maxLengthOfMonthCodeInAnyYear;
  }
}
class Bc extends Qc {
  constructor(e, n) {
    super(e, n), this.inLeapYear = jt.inLeapYear, this.monthsInYear = jt.monthsInYear, this.minimumMonthLength = jt.minimumMonthLength, this.maximumMonthLength = jt.maximumMonthLength, this.maxLengthOfMonthCodeInAnyYear = jt.maxLengthOfMonthCodeInAnyYear;
  }
}
class Ld extends Id {
  constructor() {
    super("ethioaa", { year: -5492, month: 7, day: 17 });
  }
}
class Sd extends Bc {
  constructor() {
    super("coptic", [{ code: "coptic", isoEpoch: { year: 284, month: 8, day: 29 } }, { code: "coptic-inverse", reverseOf: "coptic" }]);
  }
}
class Pd extends Bc {
  constructor() {
    super("ethiopic", [{ code: "ethioaa", names: ["ethiopic-amete-alem", "mundi"], isoEpoch: { year: -5492, month: 7, day: 17 } }, { code: "ethiopic", names: ["incar"], isoEpoch: { year: 8, month: 8, day: 27 }, anchorEpoch: { year: 5501 } }]);
  }
}
class Yd extends ga {
  constructor() {
    super("roc", [{ code: "roc", names: ["minguo"], isoEpoch: { year: 1912, month: 1, day: 1 } }, { code: "roc-inverse", names: ["before-roc"], reverseOf: "roc" }]);
  }
}
class zd extends Xc {
  constructor() {
    super("buddhist", { year: -543, month: 1, day: 1 });
  }
}
class Ud extends ga {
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
class Ad extends ga {
  constructor() {
    super("japanese", [{ code: "reiwa", isoEpoch: { year: 2019, month: 5, day: 1 }, anchorEpoch: { year: 2019, month: 5, day: 1 } }, { code: "heisei", isoEpoch: { year: 1989, month: 1, day: 8 }, anchorEpoch: { year: 1989, month: 1, day: 8 } }, { code: "showa", isoEpoch: { year: 1926, month: 12, day: 25 }, anchorEpoch: { year: 1926, month: 12, day: 25 } }, { code: "taisho", isoEpoch: { year: 1912, month: 7, day: 30 }, anchorEpoch: { year: 1912, month: 7, day: 30 } }, { code: "meiji", isoEpoch: { year: 1868, month: 9, day: 8 }, anchorEpoch: { year: 1868, month: 9, day: 8 } }, { code: "japanese", names: ["japanese", "gregory", "ad", "ce"], isoEpoch: { year: 1, month: 1, day: 1 } }, { code: "japanese-inverse", names: ["japanese-inverse", "gregory-inverse", "bc", "bce"], reverseOf: "japanese" }]), this.erasBeginMidYear = !0;
  }
  reviseIntlEra(e, n) {
    const { era: r, eraYear: o } = e, { year: i } = n;
    return this.eras.find(((a) => a.code === r)) ? { era: r, eraYear: o } : i < 1 ? { era: "japanese-inverse", eraYear: 1 - i } : { era: "japanese", eraYear: i };
  }
}
class Jc extends Jn {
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
    const i = this.getFormatter(), a = (x, w) => {
      const E = Vc({ isoYear: x, isoMonth: 2, isoDay: 1 }), C = new Date(E);
      C.setUTCDate(w + 1);
      const _ = i.formatToParts(C), N = _.find(((U) => U.type === "month")).value, $ = +_.find(((U) => U.type === "day")).value, O = _.find(((U) => U.type === "relatedYear"));
      let z;
      if (O === void 0) throw new RangeError(`Intl.DateTimeFormat.formatToParts lacks relatedYear in ${this.id} calendar. Try Node 14+ or modern browsers.`);
      return z = +O.value, { calendarMonthString: N, calendarDay: $, calendarYearToVerify: z };
    };
    let s = 17, { calendarMonthString: c, calendarDay: l, calendarYearToVerify: d } = a(e, s);
    c !== "1" && (s += 29, { calendarMonthString: c, calendarDay: l } = a(e, s)), s -= l - 5;
    const u = {};
    let f, g, v = 1, b = !1;
    do
      ({ calendarMonthString: c, calendarDay: l, calendarYearToVerify: d } = a(e, s)), f && (u[g].daysInMonth = f + 30 - l), d !== e ? b = !0 : (u[c] = { monthIndex: v++ }, s += 30), f = l, g = c;
    while (!b);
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
      const d = Zt(a, s !== void 0), u = `${a}${s || ""}`, f = this.getMonthList(i, n)[u];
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
        f = d[g], f && (a = f.monthIndex, l = Zt(g));
      }
      if (a === void 0) throw new RangeError(`Unmatched month ${l} in Chinese year ${i}`);
    } else if (l === void 0) {
      const d = this.getMonthList(i, n), u = Object.entries(d), f = u.length;
      r === "reject" ? (_e(a, 1, f), _e(c, 1, this.maximumMonthLength())) : (a = rt(a, 1, f), c = rt(c, 1, this.maximumMonthLength()));
      const g = u.find(((v) => v[1].monthIndex === a));
      if (g === void 0) throw new RangeError(`Invalid month ${a} in Chinese year ${i}`);
      l = Zt(+g[0].replace("bis", ""), g[0].indexOf("bis") !== -1);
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
class jd extends Jc {
  constructor() {
    super(...arguments), this.id = "chinese";
  }
}
class Fd extends Jc {
  constructor() {
    super(...arguments), this.id = "dangi";
  }
}
class qd {
  constructor(e) {
    this.helper = e;
  }
  extraFields(e) {
    return this.helper.hasEra && e.includes("year") ? ["era", "eraYear"] : [];
  }
  resolveFields(e) {
    if (this.helper.calendarType !== "lunisolar") {
      const n = new Te();
      ma(e, void 0, this.helper.monthsInYear({ year: e.year ?? 1972 }, n));
    }
  }
  dateToISO(e, n) {
    const r = new Te(), o = this.helper.calendarToIsoDate(e, n, r);
    return r.setObject(o), o;
  }
  monthDayToISOReferenceDate(e, n) {
    const r = new Te(), o = this.helper.monthDayFromFields(e, n, r);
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
    return Kc(n);
  }
  dateAdd(e, { years: n, months: r, weeks: o, days: i }, a) {
    const s = Te.getCacheForObject(e), c = this.helper.isoToCalendarDate(e, s), l = this.helper.addCalendar(c, { years: n, months: r, weeks: o, days: i }, a, s), d = this.helper.calendarToIsoDate(l, "constrain", s);
    return Te.getCacheForObject(d) || new Te(s).setObject(d), d;
  }
  dateUntil(e, n, r) {
    const o = Te.getCacheForObject(e), i = Te.getCacheForObject(n), a = this.helper.isoToCalendarDate(e, o), s = this.helper.isoToCalendarDate(n, i);
    return this.helper.untilCalendar(a, s, r, o);
  }
  isoToDate(e, n) {
    const r = Te.getCacheForObject(e), o = this.helper.isoToCalendarDate(e, r);
    if (n.dayOfWeek && (o.dayOfWeek = Co.iso8601.isoToDate(e, { dayOfWeek: !0 }).dayOfWeek), n.dayOfYear) {
      const i = this.helper.startOfCalendarYear(o), a = this.helper.calendarDaysUntil(i, o, r);
      o.dayOfYear = a + 1;
    }
    if (n.weekOfYear && (o.weekOfYear = Gc(this.helper.id, e)), o.daysInWeek = 7, n.daysInMonth && (o.daysInMonth = this.helper.daysInMonth(o, r)), n.daysInYear) {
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
for (const t of [Ed, Rd, Pd, Ld, Sd, jd, Fd, Yd, $d, zd, Ud, Ad, kd, Td, _d, Md, Nd, Od]) {
  const e = new t();
  Co[e.id] = new qd(e);
}
Li("calendarImpl", (function(t) {
  return Co[t];
}));
const no = Intl.DateTimeFormat;
function rr(t, e) {
  let n = m(t, e);
  return typeof n == "function" && (n = new no(m(t, dc), n(m(t, Oi))), (function(r, o, i) {
    const a = Qo(r);
    if (a === void 0) throw new TypeError("Missing slots for the given container");
    if (a[o] === void 0) throw new TypeError(`tried to reset ${o} which was not set`);
    a[o] = i;
  })(t, e, n)), n;
}
function Rr(t) {
  return st(t, Qn);
}
class ro {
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
          const v = u[g];
          Object.prototype.hasOwnProperty.call(s, v) && (f[v] = s[v]);
        }
        s = f;
      } else s = /* @__PURE__ */ Object.create(null);
      const c = new no(o, s), l = c.resolvedOptions();
      if (gn(r), a) {
        const u = Object.assign(/* @__PURE__ */ Object.create(null), l);
        for (const f in u) Object.prototype.hasOwnProperty.call(s, f) || delete u[f];
        u.hour12 = s.hour12, u.hourCycle = s.hourCycle, Z(r, Oi, u);
      } else Z(r, Oi, s);
      Z(r, dc, l.locale), Z(r, Qn, c), Z(r, ar, l.timeZone), Z(r, Ir, l.calendar), Z(r, oc, Bd), Z(r, ic, Xd), Z(r, ac, Qd), Z(r, sc, Vd), Z(r, cc, Jd), Z(r, lc, eu);
      const d = a ? s.timeZone : void 0;
      if (d === void 0) Z(r, Ni, l.timeZone);
      else {
        const u = ti(d);
        if (u.startsWith("−")) throw new RangeError("Unicode minus (U+2212) is not supported in time zone offsets");
        Z(r, Ni, it(u));
      }
    })(this, e, n);
  }
  get format() {
    D(this, Rr);
    const e = Zd.bind(this);
    return Object.defineProperties(e, { length: { value: 1, enumerable: !1, writable: !1, configurable: !0 }, name: { value: "", enumerable: !1, writable: !1, configurable: !0 } }), e;
  }
  formatRange(e, n) {
    return D(this, Rr), Kd.call(this, e, n);
  }
  formatToParts(e, ...n) {
    return D(this, Rr), Wd.call(this, e, ...n);
  }
  formatRangeToParts(e, n) {
    return D(this, Rr), Gd.call(this, e, n);
  }
  resolvedOptions() {
    return D(this, Rr), Hd.call(this);
  }
}
"formatToParts" in no.prototype || delete ro.prototype.formatToParts, "formatRangeToParts" in no.prototype || delete ro.prototype.formatRangeToParts;
const Nt = function(t = void 0, e = void 0) {
  return new ro(t, e);
};
function Hd() {
  const t = m(this, Qn).resolvedOptions();
  return t.timeZone = m(this, Ni), t;
}
function Zd(t, ...e) {
  let n, r, o = wr(t, this);
  return o.formatter ? (n = o.formatter, r = [Lt(o.epochNs, "floor")]) : (n = m(this, Qn), r = [t, ...e]), n.format(...r);
}
function Wd(t, ...e) {
  let n, r, o = wr(t, this);
  return o.formatter ? (n = o.formatter, r = [Lt(o.epochNs, "floor")]) : (n = m(this, Qn), r = [t, ...e]), n.formatToParts(...r);
}
function Kd(t, e) {
  if (t === void 0 || e === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const n = Ho(t), r = Ho(e);
  let o, i = [n, r];
  if (cn(n) !== cn(r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
  if (cn(n)) {
    if (!el(n, r)) throw new TypeError("Intl.DateTimeFormat.formatRange accepts two values of the same type");
    const { epochNs: a, formatter: s } = wr(n, this), { epochNs: c, formatter: l } = wr(r, this);
    s && (o = s, i = [Lt(a, "floor"), Lt(c, "floor")]);
  }
  return o || (o = m(this, Qn)), o.formatRange(...i);
}
function Gd(t, e) {
  if (t === void 0 || e === void 0) throw new TypeError("Intl.DateTimeFormat.formatRange requires two values");
  const n = Ho(t), r = Ho(e);
  let o, i = [n, r];
  if (cn(n) !== cn(r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
  if (cn(n)) {
    if (!el(n, r)) throw new TypeError("Intl.DateTimeFormat.formatRangeToParts accepts two values of the same type");
    const { epochNs: a, formatter: s } = wr(n, this), { epochNs: c, formatter: l } = wr(r, this);
    s && (o = s, i = [Lt(a, "floor"), Lt(c, "floor")]);
  }
  return o || (o = m(this, Qn)), o.formatRangeToParts(...i);
}
function Do(t = {}, e = {}) {
  const n = Object.assign({}, t), r = ["year", "month", "day", "hour", "minute", "second", "weekday", "dayPeriod", "timeZoneName", "dateStyle", "timeStyle"];
  for (let o = 0; o < r.length; o++) {
    const i = r[o];
    n[i] = i in e ? e[i] : n[i], n[i] !== !1 && n[i] !== void 0 || delete n[i];
  }
  return n;
}
function Vd(t) {
  const e = Do(t, { year: !1, month: !1, day: !1, weekday: !1, timeZoneName: !1, dateStyle: !1 });
  if (e.timeStyle !== "long" && e.timeStyle !== "full" || (delete e.timeStyle, Object.assign(e, { hour: "numeric", minute: "2-digit", second: "2-digit" })), !di(e)) {
    if (Eo(t)) throw new TypeError(`cannot format Temporal.PlainTime with options [${Object.keys(t)}]`);
    Object.assign(e, { hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return e;
}
function Xd(t) {
  const e = { short: { year: "2-digit", month: "numeric" }, medium: { year: "numeric", month: "short" }, long: { year: "numeric", month: "long" }, full: { year: "numeric", month: "long" } }, n = Do(t, { day: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in n && n.dateStyle) {
    const r = n.dateStyle;
    delete n.dateStyle, Object.assign(n, e[r]);
  }
  if (!("year" in n || "month" in n || "era" in n)) {
    if (Eo(t)) throw new TypeError(`cannot format PlainYearMonth with options [${Object.keys(t)}]`);
    Object.assign(n, { year: "numeric", month: "numeric" });
  }
  return n;
}
function Qd(t) {
  const e = { short: { month: "numeric", day: "numeric" }, medium: { month: "short", day: "numeric" }, long: { month: "long", day: "numeric" }, full: { month: "long", day: "numeric" } }, n = Do(t, { year: !1, hour: !1, minute: !1, second: !1, weekday: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if ("dateStyle" in n && n.dateStyle) {
    const r = n.dateStyle;
    delete n.dateStyle, Object.assign(n, e[r]);
  }
  if (!("month" in n) && !("day" in n)) {
    if (Eo(t)) throw new TypeError(`cannot format PlainMonthDay with options [${Object.keys(t)}]`);
    Object.assign(n, { month: "numeric", day: "numeric" });
  }
  return n;
}
function Bd(t) {
  const e = Do(t, { hour: !1, minute: !1, second: !1, dayPeriod: !1, timeZoneName: !1, timeStyle: !1 });
  if (!li(e)) {
    if (Eo(t)) throw new TypeError(`cannot format PlainDate with options [${Object.keys(t)}]`);
    Object.assign(e, { year: "numeric", month: "numeric", day: "numeric" });
  }
  return e;
}
function Jd(t) {
  const e = Do(t, { timeZoneName: !1 });
  if ((e.timeStyle === "long" || e.timeStyle === "full") && (delete e.timeStyle, Object.assign(e, { hour: "numeric", minute: "2-digit", second: "2-digit" }), e.dateStyle) && (Object.assign(e, { short: { year: "numeric", month: "numeric", day: "numeric" }, medium: { year: "numeric", month: "short", day: "numeric" }, long: { year: "numeric", month: "long", day: "numeric" }, full: { year: "numeric", month: "long", day: "numeric", weekday: "long" } }[e.dateStyle]), delete e.dateStyle), !di(e) && !li(e)) {
    if (Eo(t)) throw new TypeError(`cannot format PlainDateTime with options [${Object.keys(t)}]`);
    Object.assign(e, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
  }
  return e;
}
function eu(t) {
  let e = t;
  return di(e) || li(e) || (e = Object.assign({}, e, { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" })), e;
}
function li(t) {
  return "year" in t || "month" in t || "day" in t || "weekday" in t || "dateStyle" in t || "era" in t;
}
function di(t) {
  return "hour" in t || "minute" in t || "second" in t || "timeStyle" in t || "dayPeriod" in t || "fractionalSecondDigits" in t;
}
function Eo(t) {
  return li(t) || di(t) || "dateStyle" in t || "timeStyle" in t || "timeZoneName" in t;
}
function cn(t) {
  return ge(t) || be(t) || he(t) || W(t) || Oe(t) || wt(t) || Ne(t);
}
function Ho(t) {
  return cn(t) ? t : ei(t);
}
function el(t, e) {
  return !(!cn(t) || !cn(e) || be(t) && !be(e) || ge(t) && !ge(e) || he(t) && !he(e) || W(t) && !W(e) || Oe(t) && !Oe(e) || wt(t) && !wt(e) || Ne(t) && !Ne(e));
}
function wr(t, e) {
  if (be(t)) {
    const n = { isoDate: { year: 1970, month: 1, day: 1 }, time: m(t, pe) };
    return { epochNs: ze(m(e, ar), n, "compatible"), formatter: rr(e, sc) };
  }
  if (Oe(t)) {
    const n = m(t, T), r = m(e, Ir);
    if (n !== r) throw new RangeError(`cannot format PlainYearMonth with calendar ${n} in locale with calendar ${r}`);
    const o = ne(m(t, j), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: ze(m(e, ar), o, "compatible"), formatter: rr(e, ic) };
  }
  if (wt(t)) {
    const n = m(t, T), r = m(e, Ir);
    if (n !== r) throw new RangeError(`cannot format PlainMonthDay with calendar ${n} in locale with calendar ${r}`);
    const o = ne(m(t, j), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: ze(m(e, ar), o, "compatible"), formatter: rr(e, ac) };
  }
  if (ge(t)) {
    const n = m(t, T), r = m(e, Ir);
    if (n !== "iso8601" && n !== r) throw new RangeError(`cannot format PlainDate with calendar ${n} in locale with calendar ${r}`);
    const o = ne(m(t, j), { deltaDays: 0, hour: 12, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 });
    return { epochNs: ze(m(e, ar), o, "compatible"), formatter: rr(e, oc) };
  }
  if (he(t)) {
    const n = m(t, T), r = m(e, Ir);
    if (n !== "iso8601" && n !== r) throw new RangeError(`cannot format PlainDateTime with calendar ${n} in locale with calendar ${r}`);
    const o = m(t, me);
    return { epochNs: ze(m(e, ar), o, "compatible"), formatter: rr(e, cc) };
  }
  if (W(t)) throw new TypeError("Temporal.ZonedDateTime not supported in DateTimeFormat methods. Use toLocaleString() instead.");
  return Ne(t) ? { epochNs: m(t, A), formatter: rr(e, lc) } : {};
}
function tl(t) {
  const e = /* @__PURE__ */ Object.create(null);
  return e.years = m(t, Ve), e.months = m(t, Xe), e.weeks = m(t, ut), e.days = m(t, Qe), e.hours = m(t, Be), e.minutes = m(t, Je), e.seconds = m(t, et), e.milliseconds = m(t, tt), e.microseconds = m(t, nt), e.nanoseconds = m(t, ht), e;
}
ro.prototype.constructor = Nt, Object.defineProperty(Nt, "prototype", { value: ro.prototype, writable: !1, enumerable: !1, configurable: !1 }), Nt.supportedLocalesOf = no.supportedLocalesOf, pn(Nt, "Intl.DateTimeFormat");
var Vs;
const { format: tu, formatToParts: nu } = ((Vs = Intl.DurationFormat) == null ? void 0 : Vs.prototype) ?? /* @__PURE__ */ Object.create(null);
function nl(t) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const e = tl(Rt(t));
  return tu.call(this, e);
}
var Xs;
(Xs = Intl.DurationFormat) != null && Xs.prototype && (Intl.DurationFormat.prototype.format = nl, Intl.DurationFormat.prototype.formatToParts = function(t) {
  Intl.DurationFormat.prototype.resolvedOptions.call(this);
  const e = tl(Rt(t));
  return nu.call(this, e);
});
class pa {
  constructor(e) {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    Nc(this, qo(e));
  }
  get epochMilliseconds() {
    return D(this, Ne), Lt(m(this, A), "floor");
  }
  get epochNanoseconds() {
    return D(this, Ne), Zc(h.BigInt(m(this, A)));
  }
  add(e) {
    return D(this, Ne), ys("add", this, e);
  }
  subtract(e) {
    return D(this, Ne), ys("subtract", this, e);
  }
  until(e, n = void 0) {
    return D(this, Ne), ds("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, Ne), ds("since", this, e, n);
  }
  round(e) {
    if (D(this, Ne), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Zn("smallestUnit", e) : I(e), r = Er(n), o = zt(n, "halfExpand"), i = pt(n, "smallestUnit", "time", un);
    return kr(r, { hour: 24, minute: 1440, second: 86400, millisecond: 864e5, microsecond: 864e8, nanosecond: 864e11 }[i], !0), Ft(Hi(m(this, A), r, i, o));
  }
  equals(e) {
    D(this, Ne);
    const n = Pr(e), r = m(this, A), o = m(n, A);
    return h.equal(h.BigInt(r), h.BigInt(o));
  }
  toString(e = void 0) {
    D(this, Ne);
    const n = I(e), r = fo(n), o = zt(n, "trunc"), i = pt(n, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    let a = n.timeZone;
    a !== void 0 && (a = it(a));
    const { precision: s, unit: c, increment: l } = go(i, r);
    return ts(Ft(Hi(m(this, A), l, c, o)), a, s);
  }
  toJSON() {
    return D(this, Ne), ts(this, void 0, "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, Ne), new Nt(e, n).format(this);
  }
  valueOf() {
    In("Instant");
  }
  toZonedDateTimeISO(e) {
    D(this, Ne);
    const n = it(e);
    return Pe(m(this, A), n, "iso8601");
  }
  static fromEpochMilliseconds(e) {
    return Ft(Ht(ei(e)));
  }
  static fromEpochNanoseconds(e) {
    return Ft(qo(e));
  }
  static from(e) {
    return Pr(e);
  }
  static compare(e, n) {
    const r = Pr(e), o = Pr(n), i = m(r, A), a = m(o, A);
    return h.lessThan(i, a) ? -1 : h.greaterThan(i, a) ? 1 : 0;
  }
}
pn(pa, "Temporal.Instant");
class ya {
  constructor(e, n, r, o = "iso8601") {
    const i = q(e), a = q(n), s = q(r), c = ct(o === void 0 ? "iso8601" : ke(o));
    Fn(i, a, s), Ec(this, { year: i, month: a, day: s }, c);
  }
  get calendarId() {
    return D(this, ge), m(this, T);
  }
  get era() {
    return We(this, "era");
  }
  get eraYear() {
    return We(this, "eraYear");
  }
  get year() {
    return We(this, "year");
  }
  get month() {
    return We(this, "month");
  }
  get monthCode() {
    return We(this, "monthCode");
  }
  get day() {
    return We(this, "day");
  }
  get dayOfWeek() {
    return We(this, "dayOfWeek");
  }
  get dayOfYear() {
    return We(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = We(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = We(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get daysInWeek() {
    return We(this, "daysInWeek");
  }
  get daysInMonth() {
    return We(this, "daysInMonth");
  }
  get daysInYear() {
    return We(this, "daysInYear");
  }
  get monthsInYear() {
    return We(this, "monthsInYear");
  }
  get inLeapYear() {
    return We(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, ge), !ye(e)) throw new TypeError("invalid argument");
    Dr(e);
    const r = m(this, T);
    let o = at(r, m(this, j));
    return o = jn(r, o, Dt(r, e, ["year", "month", "monthCode", "day"], [], "partial")), ot(Nn(r, o, B(I(n))), r);
  }
  withCalendar(e) {
    D(this, ge);
    const n = wo(e);
    return ot(m(this, j), n);
  }
  add(e, n = void 0) {
    return D(this, ge), vs("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, ge), vs("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, ge), us("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, ge), us("since", this, e, n);
  }
  equals(e) {
    D(this, ge);
    const n = Lr(e);
    return Gt(m(this, j), m(n, j)) === 0 && Wt(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, ge), ns(this, mo(I(e)));
  }
  toJSON() {
    return D(this, ge), ns(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, ge), new Nt(e, n).format(this);
  }
  valueOf() {
    In("PlainDate");
  }
  toPlainDateTime(e = void 0) {
    D(this, ge);
    const n = Dc(e);
    return _t(ne(m(this, j), n), m(this, T));
  }
  toZonedDateTime(e) {
    let n, r;
    if (D(this, ge), ye(e)) {
      const a = e.timeZone;
      a === void 0 ? n = it(e) : (n = it(a), r = e.plainTime);
    } else n = it(e);
    const o = m(this, j);
    let i;
    return r === void 0 ? i = xn(n, o) : (r = En(r), i = ze(n, ne(o, m(r, pe)), "compatible")), Pe(i, n, m(this, T));
  }
  toPlainYearMonth() {
    D(this, ge);
    const e = m(this, T);
    return dr(Qr(e, at(e, m(this, j)), "constrain"), e);
  }
  toPlainMonthDay() {
    D(this, ge);
    const e = m(this, T);
    return lr(zo(e, at(e, m(this, j)), "constrain"), e);
  }
  static from(e, n = void 0) {
    return Lr(e, n);
  }
  static compare(e, n) {
    const r = Lr(e), o = Lr(n);
    return Gt(m(r, j), m(o, j));
  }
}
function We(t, e) {
  D(t, ge);
  const n = m(t, j);
  return po(t).isoToDate(n, { [e]: !0 })[e];
}
pn(ya, "Temporal.PlainDate");
class va {
  constructor(e, n, r, o = 0, i = 0, a = 0, s = 0, c = 0, l = 0, d = "iso8601") {
    const u = q(e), f = q(n), g = q(r), v = o === void 0 ? 0 : q(o), b = i === void 0 ? 0 : q(i), x = a === void 0 ? 0 : q(a), w = s === void 0 ? 0 : q(s), E = c === void 0 ? 0 : q(c), C = l === void 0 ? 0 : q(l), _ = ct(d === void 0 ? "iso8601" : ke(d));
    la(u, f, g, v, b, x, w, E, C), kc(this, { isoDate: { year: u, month: f, day: g }, time: { hour: v, minute: b, second: x, millisecond: w, microsecond: E, nanosecond: C } }, _);
  }
  get calendarId() {
    return D(this, he), m(this, T);
  }
  get year() {
    return Ke(this, "year");
  }
  get month() {
    return Ke(this, "month");
  }
  get monthCode() {
    return Ke(this, "monthCode");
  }
  get day() {
    return Ke(this, "day");
  }
  get hour() {
    return or(this, "hour");
  }
  get minute() {
    return or(this, "minute");
  }
  get second() {
    return or(this, "second");
  }
  get millisecond() {
    return or(this, "millisecond");
  }
  get microsecond() {
    return or(this, "microsecond");
  }
  get nanosecond() {
    return or(this, "nanosecond");
  }
  get era() {
    return Ke(this, "era");
  }
  get eraYear() {
    return Ke(this, "eraYear");
  }
  get dayOfWeek() {
    return Ke(this, "dayOfWeek");
  }
  get dayOfYear() {
    return Ke(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = Ke(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = Ke(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get daysInWeek() {
    return Ke(this, "daysInWeek");
  }
  get daysInYear() {
    return Ke(this, "daysInYear");
  }
  get daysInMonth() {
    return Ke(this, "daysInMonth");
  }
  get monthsInYear() {
    return Ke(this, "monthsInYear");
  }
  get inLeapYear() {
    return Ke(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, he), !ye(e)) throw new TypeError("invalid argument");
    Dr(e);
    const r = m(this, T), o = m(this, me);
    let i = { ...at(r, o.isoDate), ...o.time };
    return i = jn(r, i, Dt(r, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond"], "partial")), _t(yo(r, i, B(I(n))), r);
  }
  withPlainTime(e = void 0) {
    D(this, he);
    const n = Dc(e);
    return _t(ne(m(this, me).isoDate, n), m(this, T));
  }
  withCalendar(e) {
    D(this, he);
    const n = wo(e);
    return _t(m(this, me), n);
  }
  add(e, n = void 0) {
    return D(this, he), ws("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, he), ws("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, he), hs("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, he), hs("since", this, e, n);
  }
  round(e) {
    if (D(this, he), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Zn("smallestUnit", e) : I(e), r = Er(n), o = zt(n, "halfExpand"), i = pt(n, "smallestUnit", "time", un, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    kr(r, a, a === 1);
    const s = m(this, me);
    return _t(r === 1 && i === "nanosecond" ? s : Zi(s, r, i, o), m(this, T));
  }
  equals(e) {
    D(this, he);
    const n = Sr(e);
    return vr(m(this, me), m(n, me)) === 0 && Wt(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    D(this, he);
    const n = I(e), r = mo(n), o = fo(n), i = zt(n, "trunc"), a = pt(n, "smallestUnit", "time", void 0);
    if (a === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: s, unit: c, increment: l } = go(a, o), d = Zi(m(this, me), l, c, i);
    return qn(d), Jr(d, m(this, T), s, r);
  }
  toJSON() {
    return D(this, he), Jr(m(this, me), m(this, T), "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, he), new Nt(e, n).format(this);
  }
  valueOf() {
    In("PlainDateTime");
  }
  toZonedDateTime(e, n = void 0) {
    D(this, he);
    const r = it(e), o = Hr(I(n));
    return Pe(ze(r, m(this, me), o), r, m(this, T));
  }
  toPlainDate() {
    return D(this, he), ot(m(this, me).isoDate, m(this, T));
  }
  toPlainTime() {
    return D(this, he), nn(m(this, me).time);
  }
  static from(e, n = void 0) {
    return Sr(e, n);
  }
  static compare(e, n) {
    const r = Sr(e), o = Sr(n);
    return vr(m(r, me), m(o, me));
  }
}
function Ke(t, e) {
  D(t, he);
  const n = m(t, me).isoDate;
  return po(t).isoToDate(n, { [e]: !0 })[e];
}
function or(t, e) {
  return D(t, he), m(t, me).time[e];
}
pn(va, "Temporal.PlainDateTime");
class br {
  constructor(e = 0, n = 0, r = 0, o = 0, i = 0, a = 0, s = 0, c = 0, l = 0, d = 0) {
    const u = e === void 0 ? 0 : Pt(e), f = n === void 0 ? 0 : Pt(n), g = r === void 0 ? 0 : Pt(r), v = o === void 0 ? 0 : Pt(o), b = i === void 0 ? 0 : Pt(i), x = a === void 0 ? 0 : Pt(a), w = s === void 0 ? 0 : Pt(s), E = c === void 0 ? 0 : Pt(c), C = l === void 0 ? 0 : Pt(l), _ = d === void 0 ? 0 : Pt(d);
    si(u, f, g, v, b, x, w, E, C, _), gn(this), Z(this, Ve, u), Z(this, Xe, f), Z(this, ut, g), Z(this, Qe, v), Z(this, Be, b), Z(this, Je, x), Z(this, et, w), Z(this, tt, E), Z(this, nt, C), Z(this, ht, _);
  }
  get years() {
    return D(this, fe), m(this, Ve);
  }
  get months() {
    return D(this, fe), m(this, Xe);
  }
  get weeks() {
    return D(this, fe), m(this, ut);
  }
  get days() {
    return D(this, fe), m(this, Qe);
  }
  get hours() {
    return D(this, fe), m(this, Be);
  }
  get minutes() {
    return D(this, fe), m(this, Je);
  }
  get seconds() {
    return D(this, fe), m(this, et);
  }
  get milliseconds() {
    return D(this, fe), m(this, tt);
  }
  get microseconds() {
    return D(this, fe), m(this, nt);
  }
  get nanoseconds() {
    return D(this, fe), m(this, ht);
  }
  get sign() {
    return D(this, fe), jo(this);
  }
  get blank() {
    return D(this, fe), jo(this) === 0;
  }
  with(e) {
    D(this, fe);
    const n = Cc(e), { years: r = m(this, Ve), months: o = m(this, Xe), weeks: i = m(this, ut), days: a = m(this, Qe), hours: s = m(this, Be), minutes: c = m(this, Je), seconds: l = m(this, et), milliseconds: d = m(this, tt), microseconds: u = m(this, nt), nanoseconds: f = m(this, ht) } = n;
    return new br(r, o, i, a, s, c, l, d, u, f);
  }
  negated() {
    return D(this, fe), vt(this);
  }
  abs() {
    return D(this, fe), new br(Math.abs(m(this, Ve)), Math.abs(m(this, Xe)), Math.abs(m(this, ut)), Math.abs(m(this, Qe)), Math.abs(m(this, Be)), Math.abs(m(this, Je)), Math.abs(m(this, et)), Math.abs(m(this, tt)), Math.abs(m(this, nt)), Math.abs(m(this, ht)));
  }
  add(e) {
    return D(this, fe), ps("add", this, e);
  }
  subtract(e) {
    return D(this, fe), ps("subtract", this, e);
  }
  round(e) {
    if (D(this, fe), e === void 0) throw new TypeError("options parameter is required");
    const n = en(this), r = typeof e == "string" ? Zn("smallestUnit", e) : I(e);
    let o = pt(r, "largestUnit", "datetime", void 0, ["auto"]), { plainRelativeTo: i, zonedRelativeTo: a } = Di(r);
    const s = Er(r), c = zt(r, "halfExpand");
    let l = pt(r, "smallestUnit", "datetime", void 0), d = !0;
    l || (d = !1, l = "nanosecond");
    const u = on(n, l);
    let f = !0;
    if (o || (f = !1, o = u), o === "auto" && (o = u), !d && !f) throw new RangeError("at least one of smallestUnit or largestUnit is required");
    if (on(o, l) !== o) throw new RangeError(`largestUnit ${o} cannot be smaller than smallestUnit ${l}`);
    const g = { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[l];
    if (g !== void 0 && kr(s, g, !1), s > 1 && tn(l) === "date" && o !== l) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    if (a) {
      let b = sr(this);
      const x = m(a, re), w = m(a, T), E = m(a, A);
      return b = Hc(E, Ur(E, x, w, b), x, w, o, s, l, c), tn(o) === "date" && (o = "hour"), Mt(b, o);
    }
    if (i) {
      let b = qt(this);
      const x = yr({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, b.time), w = m(i, j), E = m(i, T), C = xt(E, w, Ye(b.date, x.deltaDays), "constrain");
      return b = qc(ne(w, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), ne(C, x), E, o, s, l, c), Mt(b, o);
    }
    if (At(n)) throw new RangeError(`a starting point is required for ${n}s balancing`);
    if (At(o)) throw new RangeError(`a starting point is required for ${o}s balancing`);
    let v = qt(this);
    if (l === "day") {
      const { quotient: b, remainder: x } = v.time.divmod(So);
      let w = v.date.days + b + Zr(x, "day");
      w = kn(w, s, c), v = an({ years: 0, months: 0, weeks: 0, days: w }, K.ZERO);
    } else v = an({ years: 0, months: 0, weeks: 0, days: 0 }, Fo(v.time, s, l, c));
    return Mt(v, o);
  }
  total(e) {
    if (D(this, fe), e === void 0) throw new TypeError("options argument is required");
    const n = typeof e == "string" ? Zn("unit", e) : I(e);
    let { plainRelativeTo: r, zonedRelativeTo: o } = Di(n);
    const i = pt(n, "unit", "datetime", un);
    if (o) {
      const s = sr(this), c = m(o, re), l = m(o, T), d = m(o, A);
      return (function(u, f, g, v, b) {
        return tn(b) === "time" ? Zr(K.fromEpochNsDiff(f, u), b) : ls(jc(u, f, g, v, b), f, It(g, u), g, v, b);
      })(d, Ur(d, c, l, s), c, l, i);
    }
    if (r) {
      const s = qt(this);
      let c = yr({ hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }, s.time);
      const l = m(r, j), d = m(r, T), u = xt(d, l, Ye(s.date, c.deltaDays), "constrain");
      return (function(f, g, v, b) {
        if (vr(f, g) == 0) return 0;
        qn(f), qn(g);
        const x = Ac(f, g, v, b);
        return b === "nanosecond" ? h.toNumber(x.time.totalNs) : ls(x, $e(g), f, null, v, b);
      })(ne(l, { deltaDays: 0, hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 }), ne(u, c), d, i);
    }
    const a = en(this);
    if (At(a)) throw new RangeError(`a starting point is required for ${a}s total`);
    if (At(i)) throw new RangeError(`a starting point is required for ${i}s total`);
    return Zr(qt(this).time, i);
  }
  toString(e = void 0) {
    D(this, fe);
    const n = I(e), r = fo(n), o = zt(n, "trunc"), i = pt(n, "smallestUnit", "time", void 0);
    if (i === "hour" || i === "minute") throw new RangeError('smallestUnit must be a time unit other than "hours" or "minutes"');
    const { precision: a, unit: s, increment: c } = go(i, r);
    if (s === "nanosecond" && c === 1) return _o(this, a);
    const l = en(this);
    let d = sr(this);
    const u = Fo(d.time, c, s, o);
    return d = an(d.date, u), _o(Mt(d, on(l, "second")), a);
  }
  toJSON() {
    return D(this, fe), _o(this, "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    if (D(this, fe), typeof Intl.DurationFormat == "function") {
      const r = new Intl.DurationFormat(e, n);
      return nl.call(r, this);
    }
    return console.warn("Temporal.Duration.prototype.toLocaleString() requires Intl.DurationFormat."), _o(this, "auto");
  }
  valueOf() {
    In("Duration");
  }
  static from(e) {
    return Rt(e);
  }
  static compare(e, n, r = void 0) {
    const o = Rt(e), i = Rt(n), a = I(r), { plainRelativeTo: s, zonedRelativeTo: c } = Di(a);
    if (m(o, Ve) === m(i, Ve) && m(o, Xe) === m(i, Xe) && m(o, ut) === m(i, ut) && m(o, Qe) === m(i, Qe) && m(o, Be) === m(i, Be) && m(o, Je) === m(i, Je) && m(o, et) === m(i, et) && m(o, tt) === m(i, tt) && m(o, nt) === m(i, nt) && m(o, ht) === m(i, ht)) return 0;
    const l = en(o), d = en(i), u = sr(o), f = sr(i);
    if (c && (tn(l) === "date" || tn(d) === "date")) {
      const w = m(c, re), E = m(c, T), C = m(c, A), _ = Ur(C, w, E, u), N = Ur(C, w, E, f);
      return mt(h.toNumber(h.subtract(_, N)));
    }
    let g = u.date.days, v = f.date.days;
    if (At(l) || At(d)) {
      if (!s) throw new RangeError("A starting point is required for years, months, or weeks comparison");
      g = cs(u.date, s), v = cs(f.date, s);
    }
    const b = u.time.add24HourDays(g), x = f.time.add24HourDays(v);
    return b.cmp(x);
  }
}
pn(br, "Temporal.Duration");
class wa {
  constructor(e, n, r = "iso8601", o = 1972) {
    const i = q(e), a = q(n), s = ct(r === void 0 ? "iso8601" : ke(r)), c = q(o);
    Fn(c, i, a), Tc(this, { year: c, month: i, day: a }, s);
  }
  get monthCode() {
    return Es(this, "monthCode");
  }
  get day() {
    return Es(this, "day");
  }
  get calendarId() {
    return D(this, wt), m(this, T);
  }
  with(e, n = void 0) {
    if (D(this, wt), !ye(e)) throw new TypeError("invalid argument");
    Dr(e);
    const r = m(this, T);
    let o = at(r, m(this, j), "month-day");
    return o = jn(r, o, Dt(r, e, ["year", "month", "monthCode", "day"], [], "partial")), lr(zo(r, o, B(I(n))), r);
  }
  equals(e) {
    D(this, wt);
    const n = Ja(e);
    return Gt(m(this, j), m(n, j)) === 0 && Wt(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, wt), os(this, mo(I(e)));
  }
  toJSON() {
    return D(this, wt), os(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, wt), new Nt(e, n).format(this);
  }
  valueOf() {
    In("PlainMonthDay");
  }
  toPlainDate(e) {
    if (D(this, wt), !ye(e)) throw new TypeError("argument should be an object");
    const n = m(this, T);
    return ot(Nn(n, jn(n, at(n, m(this, j), "month-day"), Dt(n, e, ["year"], [], [])), "constrain"), n);
  }
  static from(e, n = void 0) {
    return Ja(e, n);
  }
}
function Es(t, e) {
  D(t, wt);
  const n = m(t, j);
  return po(t).isoToDate(n, { [e]: !0 })[e];
}
function ki(t) {
  return It(t, Gi());
}
pn(wa, "Temporal.PlainMonthDay");
const rl = { instant: () => Ft(Gi()), plainDateTimeISO: (t = Or()) => _t(ki(it(t)), "iso8601"), plainDateISO: (t = Or()) => ot(ki(it(t)).isoDate, "iso8601"), plainTimeISO: (t = Or()) => nn(ki(it(t)).time), timeZoneId: () => Or(), zonedDateTimeISO: (t = Or()) => {
  const e = it(t);
  return Pe(Gi(), e, "iso8601");
}, [Symbol.toStringTag]: "Temporal.Now" };
Object.defineProperty(rl, Symbol.toStringTag, { value: "Temporal.Now", writable: !1, enumerable: !1, configurable: !0 });
class ko {
  constructor(e = 0, n = 0, r = 0, o = 0, i = 0, a = 0) {
    const s = e === void 0 ? 0 : q(e), c = n === void 0 ? 0 : q(n), l = r === void 0 ? 0 : q(r), d = o === void 0 ? 0 : q(o), u = i === void 0 ? 0 : q(i), f = a === void 0 ? 0 : q(a);
    ai(s, c, l, d, u, f), _c(this, { hour: s, minute: c, second: l, millisecond: d, microsecond: u, nanosecond: f });
  }
  get hour() {
    return D(this, be), m(this, pe).hour;
  }
  get minute() {
    return D(this, be), m(this, pe).minute;
  }
  get second() {
    return D(this, be), m(this, pe).second;
  }
  get millisecond() {
    return D(this, be), m(this, pe).millisecond;
  }
  get microsecond() {
    return D(this, be), m(this, pe).microsecond;
  }
  get nanosecond() {
    return D(this, be), m(this, pe).nanosecond;
  }
  with(e, n = void 0) {
    if (D(this, be), !ye(e)) throw new TypeError("invalid argument");
    Dr(e);
    const r = zi(e, "partial"), o = zi(this);
    let { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = Object.assign(o, r);
    const u = B(I(n));
    return { hour: i, minute: a, second: s, millisecond: c, microsecond: l, nanosecond: d } = ri(i, a, s, c, l, d, u), new ko(i, a, s, c, l, d);
  }
  add(e) {
    return D(this, be), bs("add", this, e);
  }
  subtract(e) {
    return D(this, be), bs("subtract", this, e);
  }
  until(e, n = void 0) {
    return D(this, be), ms("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, be), ms("since", this, e, n);
  }
  round(e) {
    if (D(this, be), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Zn("smallestUnit", e) : I(e), r = Er(n), o = zt(n, "halfExpand"), i = pt(n, "smallestUnit", "time", un);
    return kr(r, { hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i], !1), nn(Wi(m(this, pe), r, i, o));
  }
  equals(e) {
    D(this, be);
    const n = En(e);
    return Ki(m(this, pe), m(n, pe)) === 0;
  }
  toString(e = void 0) {
    D(this, be);
    const n = I(e), r = fo(n), o = zt(n, "trunc"), i = pt(n, "smallestUnit", "time", void 0);
    if (i === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const { precision: a, unit: s, increment: c } = go(i, r);
    return rs(Wi(m(this, pe), c, s, o), a);
  }
  toJSON() {
    return D(this, be), rs(m(this, pe), "auto");
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, be), new Nt(e, n).format(this);
  }
  valueOf() {
    In("PlainTime");
  }
  static from(e, n = void 0) {
    return En(e, n);
  }
  static compare(e, n) {
    const r = En(e), o = En(n);
    return Ki(m(r, pe), m(o, pe));
  }
}
pn(ko, "Temporal.PlainTime");
class ba {
  constructor(e, n, r = "iso8601", o = 1) {
    const i = q(e), a = q(n), s = ct(r === void 0 ? "iso8601" : ke(r)), c = q(o);
    Fn(i, a, c), Mc(this, { year: i, month: a, day: c }, s);
  }
  get year() {
    return Bt(this, "year");
  }
  get month() {
    return Bt(this, "month");
  }
  get monthCode() {
    return Bt(this, "monthCode");
  }
  get calendarId() {
    return D(this, Oe), m(this, T);
  }
  get era() {
    return Bt(this, "era");
  }
  get eraYear() {
    return Bt(this, "eraYear");
  }
  get daysInMonth() {
    return Bt(this, "daysInMonth");
  }
  get daysInYear() {
    return Bt(this, "daysInYear");
  }
  get monthsInYear() {
    return Bt(this, "monthsInYear");
  }
  get inLeapYear() {
    return Bt(this, "inLeapYear");
  }
  with(e, n = void 0) {
    if (D(this, Oe), !ye(e)) throw new TypeError("invalid argument");
    Dr(e);
    const r = m(this, T);
    let o = at(r, m(this, j), "year-month");
    return o = jn(r, o, Dt(r, e, ["year", "month", "monthCode"], [], "partial")), dr(Qr(r, o, B(I(n))), r);
  }
  add(e, n = void 0) {
    return D(this, Oe), xs("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, Oe), xs("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, Oe), fs("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, Oe), fs("since", this, e, n);
  }
  equals(e) {
    D(this, Oe);
    const n = Yr(e);
    return Gt(m(this, j), m(n, j)) === 0 && Wt(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    return D(this, Oe), is(this, mo(I(e)));
  }
  toJSON() {
    return D(this, Oe), is(this);
  }
  toLocaleString(e = void 0, n = void 0) {
    return D(this, Oe), new Nt(e, n).format(this);
  }
  valueOf() {
    In("PlainYearMonth");
  }
  toPlainDate(e) {
    if (D(this, Oe), !ye(e)) throw new TypeError("argument should be an object");
    const n = m(this, T);
    return ot(Nn(n, jn(n, at(n, m(this, j), "year-month"), Dt(n, e, ["day"], [], [])), "constrain"), n);
  }
  static from(e, n = void 0) {
    return Yr(e, n);
  }
  static compare(e, n) {
    const r = Yr(e), o = Yr(n);
    return Gt(m(r, j), m(o, j));
  }
}
function Bt(t, e) {
  D(t, Oe);
  const n = m(t, j);
  return po(t).isoToDate(n, { [e]: !0 })[e];
}
pn(ba, "Temporal.PlainYearMonth");
const ru = Nt.prototype.resolvedOptions;
class xa {
  constructor(e, n, r = "iso8601") {
    if (arguments.length < 1) throw new TypeError("missing argument: epochNanoseconds is required");
    const o = qo(e);
    let i = ke(n);
    const { tzName: a, offsetMinutes: s } = Tn(i);
    if (s === void 0) {
      const c = Uo(a);
      if (!c) throw new RangeError(`unknown time zone ${a}`);
      i = c.identifier;
    } else i = aa(s);
    Oc(this, o, i, ct(r === void 0 ? "iso8601" : ke(r)));
  }
  get calendarId() {
    return D(this, W), m(this, T);
  }
  get timeZoneId() {
    return D(this, W), m(this, re);
  }
  get year() {
    return Ge(this, "year");
  }
  get month() {
    return Ge(this, "month");
  }
  get monthCode() {
    return Ge(this, "monthCode");
  }
  get day() {
    return Ge(this, "day");
  }
  get hour() {
    return ir(this, "hour");
  }
  get minute() {
    return ir(this, "minute");
  }
  get second() {
    return ir(this, "second");
  }
  get millisecond() {
    return ir(this, "millisecond");
  }
  get microsecond() {
    return ir(this, "microsecond");
  }
  get nanosecond() {
    return ir(this, "nanosecond");
  }
  get era() {
    return Ge(this, "era");
  }
  get eraYear() {
    return Ge(this, "eraYear");
  }
  get epochMilliseconds() {
    return D(this, W), Lt(m(this, A), "floor");
  }
  get epochNanoseconds() {
    return D(this, W), Zc(m(this, A));
  }
  get dayOfWeek() {
    return Ge(this, "dayOfWeek");
  }
  get dayOfYear() {
    return Ge(this, "dayOfYear");
  }
  get weekOfYear() {
    var e;
    return (e = Ge(this, "weekOfYear")) == null ? void 0 : e.week;
  }
  get yearOfWeek() {
    var e;
    return (e = Ge(this, "weekOfYear")) == null ? void 0 : e.year;
  }
  get hoursInDay() {
    D(this, W);
    const e = m(this, re), n = Ut(this).isoDate, r = yt(n.year, n.month, n.day + 1), o = xn(e, n), i = xn(e, r);
    return Zr(K.fromEpochNsDiff(i, o), "hour");
  }
  get daysInWeek() {
    return Ge(this, "daysInWeek");
  }
  get daysInMonth() {
    return Ge(this, "daysInMonth");
  }
  get daysInYear() {
    return Ge(this, "daysInYear");
  }
  get monthsInYear() {
    return Ge(this, "monthsInYear");
  }
  get inLeapYear() {
    return Ge(this, "inLeapYear");
  }
  get offset() {
    return D(this, W), Ui(rn(m(this, re), m(this, A)));
  }
  get offsetNanoseconds() {
    return D(this, W), rn(m(this, re), m(this, A));
  }
  with(e, n = void 0) {
    if (D(this, W), !ye(e)) throw new TypeError("invalid zoned-date-time-like");
    Dr(e);
    const r = m(this, T), o = m(this, re), i = rn(o, m(this, A)), a = Ut(this);
    let s = { ...at(r, a.isoDate), ...a.time, offset: Ui(i) };
    s = jn(r, s, Dt(r, e, ["year", "month", "monthCode", "day"], ["hour", "minute", "second", "millisecond", "microsecond", "nanosecond", "offset"], "partial"));
    const c = I(n), l = Hr(c), d = Oo(c, "prefer"), u = yo(r, s, B(c)), f = Tr(s.offset);
    return Pe(Yo(u.isoDate, u.time, "option", f, o, l, d, !1), o, r);
  }
  withPlainTime(e = void 0) {
    D(this, W);
    const n = m(this, re), r = m(this, T), o = Ut(this).isoDate;
    let i;
    return i = e === void 0 ? xn(n, o) : ze(n, ne(o, m(En(e), pe)), "compatible"), Pe(i, n, r);
  }
  withTimeZone(e) {
    D(this, W);
    const n = it(e);
    return Pe(m(this, A), n, m(this, T));
  }
  withCalendar(e) {
    D(this, W);
    const n = wo(e);
    return Pe(m(this, A), m(this, re), n);
  }
  add(e, n = void 0) {
    return D(this, W), Cs("add", this, e, n);
  }
  subtract(e, n = void 0) {
    return D(this, W), Cs("subtract", this, e, n);
  }
  until(e, n = void 0) {
    return D(this, W), gs("until", this, e, n);
  }
  since(e, n = void 0) {
    return D(this, W), gs("since", this, e, n);
  }
  round(e) {
    if (D(this, W), e === void 0) throw new TypeError("options parameter is required");
    const n = typeof e == "string" ? Zn("smallestUnit", e) : I(e), r = Er(n), o = zt(n, "halfExpand"), i = pt(n, "smallestUnit", "time", un, ["day"]), a = { day: 1, hour: 24, minute: 60, second: 60, millisecond: 1e3, microsecond: 1e3, nanosecond: 1e3 }[i];
    if (kr(r, a, a === 1), i === "nanosecond" && r === 1) return Pe(m(this, A), m(this, re), m(this, T));
    const s = m(this, re), c = m(this, A), l = Ut(this);
    let d;
    if (i === "day") {
      const u = l.isoDate, f = yt(u.year, u.month, u.day + 1), g = xn(s, u), v = xn(s, f), b = h.subtract(v, g);
      d = K.fromEpochNsDiff(c, g).round(b, o).addToEpochNs(g);
    } else {
      const u = Zi(l, r, i, o), f = rn(s, c);
      d = Yo(u.isoDate, u.time, "option", f, s, "compatible", "prefer", !1);
    }
    return Pe(d, s, m(this, T));
  }
  equals(e) {
    D(this, W);
    const n = zr(e), r = m(this, A), o = m(n, A);
    return !!h.equal(h.BigInt(r), h.BigInt(o)) && !!Rc(m(this, re), m(n, re)) && Wt(m(this, T), m(n, T));
  }
  toString(e = void 0) {
    D(this, W);
    const n = I(e), r = mo(n), o = fo(n), i = (function(f) {
      return sn(f, "offset", ["auto", "never"], "auto");
    })(n), a = zt(n, "trunc"), s = pt(n, "smallestUnit", "time", void 0);
    if (s === "hour") throw new RangeError('smallestUnit must be a time unit other than "hour"');
    const c = (function(f) {
      return sn(f, "timeZoneName", ["auto", "never", "critical"], "auto");
    })(n), { precision: l, unit: d, increment: u } = go(s, o);
    return as(this, l, r, c, i, { unit: d, increment: u, roundingMode: a });
  }
  toLocaleString(e = void 0, n = void 0) {
    D(this, W);
    const r = I(n), o = /* @__PURE__ */ Object.create(null);
    if ((function(c, l, d, u) {
      if (l == null) return;
      const f = Reflect.ownKeys(l);
      for (let g = 0; g < f.length; g++) {
        const v = f[g];
        if (!d.some(((b) => Object.is(b, v))) && Object.prototype.propertyIsEnumerable.call(l, v)) {
          const b = l[v];
          c[v] = b;
        }
      }
    })(o, r, ["timeZone"]), r.timeZone !== void 0) throw new TypeError("ZonedDateTime toLocaleString does not accept a timeZone option");
    if (o.year === void 0 && o.month === void 0 && o.day === void 0 && o.era === void 0 && o.weekday === void 0 && o.dateStyle === void 0 && o.hour === void 0 && o.minute === void 0 && o.second === void 0 && o.fractionalSecondDigits === void 0 && o.timeStyle === void 0 && o.dayPeriod === void 0 && o.timeZoneName === void 0 && (o.timeZoneName = "short"), o.timeZone = m(this, re), ss(o.timeZone)) throw new RangeError("toLocaleString does not currently support offset time zones");
    const i = new Nt(e, o), a = ru.call(i).calendar, s = m(this, T);
    if (s !== "iso8601" && a !== "iso8601" && !Wt(a, s)) throw new RangeError(`cannot format ZonedDateTime with calendar ${s} in locale with calendar ${a}`);
    return i.format(Ft(m(this, A)));
  }
  toJSON() {
    return D(this, W), as(this, "auto");
  }
  valueOf() {
    In("ZonedDateTime");
  }
  startOfDay() {
    D(this, W);
    const e = m(this, re);
    return Pe(xn(e, Ut(this).isoDate), e, m(this, T));
  }
  getTimeZoneTransition(e) {
    D(this, W);
    const n = m(this, re);
    if (e === void 0) throw new TypeError("options parameter is required");
    const r = sn(typeof e == "string" ? Zn("direction", e) : I(e), "direction", ["next", "previous"], un);
    if (r === void 0) throw new TypeError("direction option is required");
    if (ss(n) || n === "UTC") return null;
    const o = m(this, A), i = r === "next" ? ca(n, o) : ji(n, o);
    return i === null ? null : Pe(i, n, m(this, T));
  }
  toInstant() {
    return D(this, W), Ft(m(this, A));
  }
  toPlainDate() {
    return D(this, W), ot(Ut(this).isoDate, m(this, T));
  }
  toPlainTime() {
    return D(this, W), nn(Ut(this).time);
  }
  toPlainDateTime() {
    return D(this, W), _t(Ut(this), m(this, T));
  }
  static from(e, n = void 0) {
    return zr(e, n);
  }
  static compare(e, n) {
    const r = zr(e), o = zr(n), i = m(r, A), a = m(o, A);
    return h.lessThan(h.BigInt(i), h.BigInt(a)) ? -1 : h.greaterThan(h.BigInt(i), h.BigInt(a)) ? 1 : 0;
  }
}
function Ut(t) {
  return It(m(t, re), m(t, A));
}
function Ge(t, e) {
  D(t, W);
  const n = Ut(t).isoDate;
  return po(t).isoToDate(n, { [e]: !0 })[e];
}
function ir(t, e) {
  return D(t, W), Ut(t).time[e];
}
pn(xa, "Temporal.ZonedDateTime");
var Et = Object.freeze({ __proto__: null, Duration: br, Instant: pa, Now: rl, PlainDate: ya, PlainDateTime: va, PlainMonthDay: wa, PlainTime: ko, PlainYearMonth: ba, ZonedDateTime: xa });
const ou = [pa, ya, va, br, wa, ko, ba, xa];
for (const t of ou) {
  const e = Object.getOwnPropertyDescriptor(t, "prototype");
  (e.configurable || e.enumerable || e.writable) && (e.configurable = !1, e.enumerable = !1, e.writable = !1, Object.defineProperty(t, "prototype", e));
}
const Kn = (t) => Et.PlainDate.from(t), Ca = (t) => t.subtract({ days: t.dayOfWeek - 1 }), xe = (t, e) => t.add({ days: e }), le = (t) => t.toString();
function hn(t) {
  const e = Date.parse(t);
  if (Number.isFinite(e)) return e;
  try {
    return Et.Instant.from(t).epochMilliseconds;
  } catch {
    return NaN;
  }
}
function ln(t, e) {
  try {
    return e.until(Kn(t), { largestUnit: "day" }).days;
  } catch {
    return NaN;
  }
}
const iu = (t) => /^ko(?:-|$)/i.test(t) ? "ko" : "en";
let Ro = () => typeof document > "u" ? "en" : document.documentElement.lang || navigator.language;
function au(t) {
  const e = Ro;
  return Ro = t, () => {
    Ro = e;
  };
}
const $t = () => iu(Ro()), ks = /* @__PURE__ */ new Map(), Ts = /* @__PURE__ */ new Map(), _s = /* @__PURE__ */ new Map(), Ms = /* @__PURE__ */ new Map();
function oo(t) {
  const e = JSON.stringify([$t(), t]);
  let n = ks.get(e);
  return n || (n = new Intl.DateTimeFormat($t(), t), ks.set(e, n)), n;
}
function su(t) {
  let e = Ts.get($t());
  return e || (e = new Intl.NumberFormat($t()), Ts.set($t(), e)), e.format(t);
}
function cu(t) {
  let e = _s.get($t());
  return e || (e = new Intl.PluralRules($t()), _s.set($t(), e)), e.select(t);
}
const ft = (t, e = { dateStyle: "medium" }) => oo({ ...e, timeZone: "UTC" }).format(
  /* @__PURE__ */ new Date(`${t.toString()}T12:00:00Z`)
), lu = (t, e) => oo({
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: e
}).format(hn(t));
function du(t, e) {
  const n = new Date(hn(t)), r = oo({ timeZone: e, second: "numeric" }).formatToParts(n).some(({ type: i, value: a }) => i === "second" && Number(a) !== 0);
  return { label: oo({
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: r ? "2-digit" : void 0,
    timeZone: e,
    timeZoneName: "shortOffset"
  }).format(n), dateTime: n.toISOString() };
}
function io() {
  let t = Ms.get($t());
  if (!t) {
    const e = oo({ weekday: "short", timeZone: "UTC" });
    t = Object.freeze(
      Array.from(
        { length: 7 },
        (n, r) => e.format(new Date(Date.UTC(2026, 9, 5 + r)))
      )
    ), Ms.set($t(), t);
  }
  return t;
}
const uu = {
  "timezone.loadError": "OS 시스템 시간대를 확인하지 못했습니다.",
  "common.loadingCalendar": "캘린더를 불러오고 있습니다.",
  "common.checkAgain": "다시 확인",
  "calendar.loadError": "일정을 불러오지 못했습니다. {error}",
  "calendar.connectionLoadError": "캘린더 연결 정보를 불러오지 못했습니다. 외부 일정이 이 화면에 표시되지 않을 수 있습니다. {error}",
  "settings.loadError": "기본 캘린더 설정을 불러오지 못했습니다. {error}",
  "calendar.lookupError": "일정 조회 실패. {error}",
  "editor.titleTooLong": "제목은 120자 이내로 입력하세요.",
  "editor.notesTooLong": "설명은 2,000자 이내로 입력하세요.",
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
  "calendar.savedOnDate": "{date}에 일정을 저장했습니다.",
  "calendar.savedOnDifferentDay": "일정을 저장했습니다. 시작일은 {date}이고, 달력 기준 날짜는 {displayDate}입니다.",
  "calendar.savedOutsideRange": "{date}에 일정을 저장했습니다. 현재 보고 있는 기간에 포함되지 않습니다.",
  "calendar.savedOutsideSearch": "일정을 저장했습니다. 현재 검색어와 일치하지 않습니다.",
  "calendar.savedCrewHidden": "일정을 저장했습니다. 설정에서 Crew Calendar 표시가 꺼져 있습니다.",
  "calendar.savedEventsHidden": "일정을 저장했습니다. 표시 메뉴에서 ‘일정·초안’이 꺼져 있습니다.",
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
  "calendar.clockChangeNotice": "날짜별 시간축을 확인하세요. 시각 아래의 + 또는 − 값은 UTC 오프셋입니다.",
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
  "time.invalid": "존재하지 않는 날짜 또는 시각입니다. 다른 날짜나 시각을 선택하세요.",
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
  "editor.eventTooLong": "일정은 최대 7일(168시간)까지 저장할 수 있습니다. 기간을 줄여 주세요.",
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
  "delivery.calendarHidden": "일정이 보이지 않으면 설정 → 외부 캘린더 연결에서 이 캘린더가 선택되어 있는지 확인하세요.",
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
function y(t, ...e) {
  const n = e[0] ?? {}, r = ($t() === "ko" ? uu : Bl)[t];
  return (typeof r == "string" ? r : r[cu(Number(n.count)) === "one" ? "one" : "other"]).replace(
    /\{([a-zA-Z][a-zA-Z0-9]*)\}/g,
    (i, a) => a === "count" && typeof n[a] == "number" ? su(n[a]) : String(n[a])
  );
}
function oe(t, ...e) {
  return {
    key: t,
    values: e[0] ?? {}
  };
}
function Ue(t) {
  if (!t) return "";
  if ("messages" in t) return t.messages.map(Ue).join(" ");
  const e = Object.fromEntries(
    Object.entries(t.values).map(([n, r]) => [
      n,
      typeof r == "object" ? Ue(r) : r
    ])
  );
  return y(
    t.key,
    e
  );
}
class dn extends Error {
  constructor(n) {
    super("Calendar operation failed");
    Ln(this, "notice");
    this.notice = n;
  }
}
function Vi(t) {
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function hr(t) {
  if (t.allDay) return y("common.allDay");
  const { start: e, end: n, offset: r, endOffset: o } = t.timeLabels ?? {
    start: Vi(t.start),
    end: t.end == null ? y("common.now") : Vi(t.end)
  };
  if (r && o) return `${e} UTC${r}–${n} UTC${o}`;
  const i = `${e}–${n}`;
  return r ? `${i} UTC${r}` : i;
}
function hu(t, e, n, r) {
  const o = (i) => i.storage === "local" && i.itemId === t;
  return n.some(o) || !e.some(o) ? null : oe(
    r ? "calendar.savedOutsideSearch" : "calendar.savedEventsHidden"
  );
}
function Xi(t) {
  switch (t) {
    case "awaiting_confirmation":
      return y("common.awaitingExternalSaveConfirmation");
    case "unknown":
      return y("common.externalSaveNeedsVerification");
    case "unavailable":
      return y("common.externalSaveRecordsNeedRecovery");
    case "failed":
      return y("common.externalSaveFailed");
    case "cancelled":
      return y("common.externalSaveCancelled");
    case "prepared":
    case "unsubmitted":
      return y("common.externalSavePending");
    default:
      return "";
  }
}
function Zo(t) {
  return t.calendarLocation || t.source;
}
function ao(t) {
  if (t.storage === "draft") return y("common.draft");
  switch (t.deliveryState) {
    case "prepared":
    case "unsubmitted":
      return y("calendar.statusPending");
    case "awaiting_confirmation":
      return y("calendar.statusAwaiting");
    case "unknown":
      return y("calendar.statusUnknown");
    case "unavailable":
      return y("calendar.statusUnavailable");
    case "failed":
      return y("calendar.statusFailed");
    case "cancelled":
      return y("calendar.statusCancelled");
    default:
      return "";
  }
}
const mu = Fa.default ?? Fa, {
  AlertCircle: Ns,
  ArrowUpRight: fu,
  CalendarDays: ui,
  ChevronDown: ol,
  ChevronLeft: gu,
  ChevronRight: il,
  Clock3: pu,
  Plus: al,
  RotateCcw: yu,
  Search: vu,
  Settings2: wu,
  SlidersHorizontal: bu,
  X: xu
} = mu;
function Wo({
  eventId: t,
  registerButton: e,
  selected: n,
  className: r,
  ...o
}) {
  const i = dt(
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
function so(t) {
  return {
    "--cc-calendar-color": t ?? "var(--accent)"
  };
}
function sl() {
  return /* @__PURE__ */ p(
    ui,
    {
      style: { color: "var(--cc-calendar-color)" },
      size: 13,
      "aria-hidden": "true"
    }
  );
}
function Cu(t, e) {
  const { startDate: n, endDate: r } = t.interval;
  if (t.allDay || t.start === 0 || n === e) return null;
  const o = Kn(n), i = ft(o, { month: "short", day: "numeric" });
  if (n === r) return i;
  const a = Kn(e), s = o.month === a.month ? void 0 : "short";
  return `${i}–${ft(a, { month: s, day: "numeric" })}`;
}
function Du({
  searchQuery: t,
  items: e,
  base: n,
  today: r,
  registerButton: o,
  selectedId: i,
  onSelect: a
}) {
  const s = de(null);
  Wr(() => {
    s.current && (s.current.scrollTop = 0);
  }, [t]);
  const c = [...new Set(e.map((u) => u.day))].sort((u, f) => u - f), l = (u) => {
    const f = xe(n, u);
    return `${f.year}-${f.month}`;
  }, d = new Set(c.map(l)).size > 1;
  return /* @__PURE__ */ p("div", { ref: s, className: "cc-agenda", children: c.map((u, f) => {
    const g = xe(n, u), v = le(g), b = d && (f === 0 || l(c[f - 1]) !== l(u)), x = e.filter((w) => w.day === u).sort((w, E) => w.start - E.start);
    return x.length ? /* @__PURE__ */ k(Fl, { children: [
      b && /* @__PURE__ */ p("h2", { className: "cc-agenda-month", children: ft(g, { year: "numeric", month: "long" }) }),
      /* @__PURE__ */ k("section", { children: [
        /* @__PURE__ */ k("h3", { children: [
          ft(g, {
            month: "short",
            day: "numeric",
            weekday: "short"
          }),
          v === le(r) && /* @__PURE__ */ p(na, { variant: "aim", children: y("common.today") })
        ] }),
        x.map((w) => {
          const E = Cu(w, v);
          return /* @__PURE__ */ k(
            Wo,
            {
              eventId: w.id,
              registerButton: o,
              selected: i === w.id,
              style: so(w.calendarColor),
              className: "cc-agenda-item cc-event",
              onClick: () => a(w),
              children: [
                /* @__PURE__ */ k("span", { className: "cc-agenda-time", children: [
                  E && /* @__PURE__ */ k(Yt, { children: [
                    E,
                    /* @__PURE__ */ p("br", {})
                  ] }),
                  hr(w)
                ] }),
                /* @__PURE__ */ k("span", { className: "cc-agenda-title", children: [
                  /* @__PURE__ */ p(sl, {}),
                  w.title
                ] }),
                /* @__PURE__ */ p("span", { className: "cc-agenda-source", children: Zo(w) }),
                ao(w) && /* @__PURE__ */ p("span", { className: "cc-agenda-delivery", children: ao(w) }),
                /* @__PURE__ */ p(il, { size: 14 })
              ]
            },
            w.id
          );
        })
      ] })
    ] }, u) : null;
  }) });
}
function hi(t) {
  return /* @__PURE__ */ p("select", { ...t, className: "cc-native-control focus-ring" });
}
function Eu(t) {
  return /* @__PURE__ */ p("textarea", { ...t, className: "cc-native-control focus-ring" });
}
function Da({
  children: t,
  ...e
}) {
  return /* @__PURE__ */ k("label", { className: "cc-checkbox", children: [
    /* @__PURE__ */ p("input", { ...e, type: "checkbox" }),
    t
  ] });
}
function cl({
  label: t,
  align: e = "start",
  trigger: n,
  children: r
}) {
  const [o, i] = Y(!1), a = de(null), s = Vo(), c = () => {
    var l, d;
    i(!1), (d = (l = a.current) == null ? void 0 : l.querySelector("button")) == null || d.focus();
  };
  return Me(() => {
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
  }, [o]), /* @__PURE__ */ k("div", { ref: a, className: "cc-popover", children: [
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
function ku({
  date: t,
  label: e,
  onChange: n
}) {
  const [r, o] = Y(le(t));
  return Me(() => o(le(t)), [t]), /* @__PURE__ */ p(
    cl,
    {
      label: y("calendar.chooseDate"),
      trigger: (i) => /* @__PURE__ */ k(
        "button",
        {
          type: "button",
          className: "cc-date-trigger",
          "aria-label": y("calendar.chooseDate"),
          ...i,
          children: [
            e,
            /* @__PURE__ */ p(ol, { size: 14, "aria-hidden": "true" })
          ]
        }
      ),
      children: (i) => /* @__PURE__ */ k(
        "form",
        {
          onSubmit: (a) => {
            a.preventDefault(), n(Kn(r)), i();
          },
          children: [
            /* @__PURE__ */ k("label", { className: "cc-field", children: [
              y("calendar.chooseDate"),
              /* @__PURE__ */ p(
                Xo,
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
            /* @__PURE__ */ p(F, { type: "submit", children: y("calendar.goToDate") })
          ]
        }
      )
    }
  );
}
function Tu({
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
  onSearch: v
}) {
  const b = Vo(), x = y(s === "day" ? "common.day" : s === "month" ? "common.periodMonth" : s === "year" ? "common.periodYear" : "common.week");
  return /* @__PURE__ */ k("div", { className: "cc-toolbar", children: [
    /* @__PURE__ */ k("div", { className: "cc-date-nav", children: [
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(F, { "aria-label": y("common.previous", { period: x }), onClick: r, children: /* @__PURE__ */ p(gu, { size: 16 }) }) }),
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(F, { "aria-label": y("common.next", { period: x }), onClick: o, children: /* @__PURE__ */ p(il, { size: 16 }) }) }),
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(F, { onClick: i, children: y("common.today") }) }),
      /* @__PURE__ */ p(ku, { date: e, label: t, onChange: n })
    ] }),
    /* @__PURE__ */ k("div", { className: "cc-toolbar-actions", children: [
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(
        F,
        {
          "aria-label": y("common.searchEvents"),
          "aria-expanded": g,
          onClick: v,
          children: /* @__PURE__ */ p(vu, { size: 15 })
        }
      ) }),
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ k(
        hi,
        {
          style: { width: "auto" },
          "aria-label": y("common.displayPeriod"),
          value: s,
          onChange: (w) => u(w.target.value),
          children: [
            /* @__PURE__ */ p("option", { value: "day", children: y("common.viewDay") }),
            /* @__PURE__ */ p("option", { value: "week", children: y("common.viewWeek") }),
            /* @__PURE__ */ p("option", { value: "month", children: y("common.viewMonth") }),
            /* @__PURE__ */ p("option", { value: "year", children: y("common.viewYear") })
          ]
        }
      ) }),
      /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(
        Qs,
        {
          ariaLabel: y("common.displayLayout"),
          layoutId: b,
          collapse: !1,
          value: c,
          onChange: l,
          segments: [
            {
              key: "calendar",
              label: y("common.calendarGrid"),
              disabled: d && s === "week"
            },
            { key: "list", label: y("common.list") }
          ]
        }
      ) }),
      /* @__PURE__ */ p(
        cl,
        {
          label: y("common.itemsToDisplay"),
          align: "end",
          trigger: (w) => /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ k(F, { ...w, children: [
            /* @__PURE__ */ p(bu, { size: 14 }),
            y("common.show"),
            /* @__PURE__ */ p(ol, { size: 13 })
          ] }) }),
          children: () => /* @__PURE__ */ k(Yt, { children: [
            /* @__PURE__ */ p("h3", { children: y("common.itemsToDisplay") }),
            /* @__PURE__ */ k(Da, { checked: a, onChange: f, children: [
              /* @__PURE__ */ p(ui, { size: 14 }),
              y("common.eventsAndDrafts")
            ] })
          ] })
        }
      )
    ] })
  ] });
}
function _u({ item: t, onClose: e, actions: n }) {
  const r = de(null), o = Kn(t.interval.startDate), i = Kn(t.interval.endDate), a = (s) => ft(s, {
    year: "numeric",
    month: "short",
    day: "numeric",
    weekday: "short"
  });
  return Me(() => {
    var s, c;
    (s = document.activeElement) != null && s.matches(".cc-search-row input") || (c = r.current) == null || c.focus();
  }, [t.id]), /* @__PURE__ */ k(
    "aside",
    {
      style: so(t.calendarColor),
      className: "cc-detail",
      "aria-label": y("common.selectedEventDetails"),
      children: [
        /* @__PURE__ */ k("div", { className: "cc-detail-top", children: [
          /* @__PURE__ */ k("span", { className: "cc-kind-label cc-event", children: [
            /* @__PURE__ */ p(sl, {}),
            y(t.storage === "draft" ? "common.draftForReview" : "common.event")
          ] }),
          /* @__PURE__ */ p(F, { "aria-label": y("common.closeDetails"), onClick: e, children: /* @__PURE__ */ p(xu, { size: 17 }) })
        ] }),
        /* @__PURE__ */ p("h2", { ref: r, tabIndex: -1, children: t.title }),
        t.description && /* @__PURE__ */ p("p", { className: "cc-description", children: t.description }),
        /* @__PURE__ */ k("dl", { children: [
          /* @__PURE__ */ k("dt", { children: [
            /* @__PURE__ */ p(ui, { size: 14 }),
            y("common.date")
          ] }),
          /* @__PURE__ */ k("dd", { children: [
            a(o),
            !o.equals(i) && ` – ${a(i)}`
          ] }),
          /* @__PURE__ */ k("dt", { children: [
            /* @__PURE__ */ p(pu, { size: 14 }),
            y("common.time")
          ] }),
          /* @__PURE__ */ p("dd", { children: hr({ ...t, timeLabels: t.interval.timeLabels }) }),
          Zo(t) && /* @__PURE__ */ k(Yt, { children: [
            /* @__PURE__ */ p("dt", { children: y(t.calendarLocation ? "common.calendar" : "common.source") }),
            /* @__PURE__ */ p("dd", { children: Zo(t) })
          ] }),
          Xi(t.deliveryState) && /* @__PURE__ */ k(Yt, { children: [
            /* @__PURE__ */ p("dt", { children: y("delivery.statusLabel") }),
            /* @__PURE__ */ p("dd", { children: Xi(t.deliveryState) })
          ] })
        ] }),
        n,
        t.storage === "external" && /* @__PURE__ */ p("p", { className: "cc-detail-bottom", children: y("details.externalEditHint") })
      ]
    }
  );
}
function Mu(t) {
  return new Set(t.map((e) => e.occurrenceKey)).size;
}
function Nu(t, e, n) {
  const r = /* @__PURE__ */ new Set(), o = Array.from({ length: 12 }, () => /* @__PURE__ */ new Set());
  for (const i of t) {
    const a = xe(e, i.day);
    a.year === n && (r.add(le(a)), o[a.month - 1].add(i.occurrenceKey));
  }
  return { occupied: r, monthlyCounts: o.map((i) => i.size) };
}
function Ea({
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
function ll(t) {
  return Ca(t.with({ day: 1 }));
}
function dl(t) {
  const e = ll(t);
  return Array.from({ length: 42 }, (n, r) => xe(e, r));
}
function Os(t, e, n) {
  return e === "day" ? xe(t, n) : e === "month" ? t.with({ day: 1 }).add({ months: n }) : e === "year" ? t.with({ day: 1 }).add({ years: n }) : xe(t, n * 7);
}
function ul(t, e, n, r = "calendar") {
  let o, i;
  return e === "day" ? (o = t, i = xe(t, 1)) : e === "year" ? (o = t.with({ month: 1, day: 1 }), i = o.add({ years: 1 })) : e === "month" ? (o = r === "list" ? t.with({ day: 1 }) : ll(t), i = r === "list" ? o.add({ months: 1 }) : xe(o, 42)) : (o = Ca(t), i = xe(o, 7)), {
    first: ln(le(o), n),
    end: ln(le(i), n)
  };
}
function Ou({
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
    const u = le(xe(e, d.day));
    l.set(u, [...l.get(u) ?? [], d]);
  }
  return /* @__PURE__ */ k("div", { className: "cc-month-view", children: [
    /* @__PURE__ */ p("div", { className: "cc-month-weekdays", children: io().map((d) => /* @__PURE__ */ p("span", { children: d }, d)) }),
    /* @__PURE__ */ p("div", { className: "cc-month-grid", children: dl(t).map((d) => {
      const u = le(d), f = (l.get(u) ?? []).sort(
        (g, v) => +!!v.allDay - +!!g.allDay || g.start - v.start
      );
      return /* @__PURE__ */ k(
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
                "aria-label": y("calendar.openDay", { date: u }),
                onClick: () => s(d),
                children: /* @__PURE__ */ p(Ea, { day: d.day, today: u === le(n) })
              }
            ),
            /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                className: "cc-month-add",
                "aria-label": y("calendar.addOnDate", { date: u }),
                onClick: () => c(d),
                children: /* @__PURE__ */ p(al, { size: 14 })
              }
            ),
            f.slice(0, 3).map((g) => {
              var E, C;
              const v = ao(g), b = hr(g), x = g.allDay ? b : ((E = g.timeLabels) == null ? void 0 : E.start) ?? Vi(g.start), w = (C = g.timeLabels) == null ? void 0 : C.offset;
              return /* @__PURE__ */ k(
                Wo,
                {
                  eventId: g.id,
                  registerButton: o,
                  selected: i === g.id,
                  style: so(g.calendarColor),
                  className: `cc-month-item cc-event${w ? " cc-month-item-offset" : ""}`,
                  "aria-label": [v, g.title, b].filter(Boolean).join(", "),
                  title: [v, g.title, b].filter(Boolean).join(" · "),
                  onClick: () => a(g),
                  children: [
                    v && /* @__PURE__ */ p("span", { className: "cc-event-status", children: v }),
                    /* @__PURE__ */ k("span", { className: "cc-month-item-time", children: [
                      x,
                      w && /* @__PURE__ */ k(Yt, { children: [
                        " ",
                        /* @__PURE__ */ k("span", { children: [
                          "UTC",
                          w
                        ] })
                      ] })
                    ] }),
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
                "aria-label": y("calendar.dayOverflow", {
                  date: u,
                  count: f.length - 3
                }),
                children: y("common.moreEvents", { count: f.length - 3 })
              }
            )
          ]
        },
        u
      );
    }) })
  ] });
}
const Ru = 120, $u = 2e3, ka = 3600 * 1e3;
function Ta(t) {
  return t.end || new Date(hn(t.start) + ka).toISOString();
}
function hl(t, e, n) {
  return e < n && hn(t.start) < n && hn(Ta(t)) > e;
}
function ml(t) {
  return t.split(/[\p{White_Space}\u001c-\u001f]+/u).filter(Boolean).join(" ");
}
function Iu(t) {
  const e = ml(t.title);
  return Array.from(e).length > Ru ? "editor.titleTooLong" : Array.from(t.notes).length > $u ? "editor.notesTooLong" : null;
}
const mi = 6e4, fl = 60 * mi;
function gl(t) {
  return t.toPlainDateTime().toString({
    smallestUnit: "second",
    roundingMode: "floor"
  }) + t.offset;
}
function On(t, e) {
  return Et.Instant.from(
    t instanceof Date ? t.toISOString() : t
  ).toZonedDateTimeISO(e);
}
function Gn(t, e) {
  return On(t, e).toPlainDateTime().toString({ smallestUnit: "minute" });
}
function Rs(t, e) {
  return On(t, e).toPlainDate();
}
function $s(t, e) {
  const n = On(t, e), r = n.toPlainDate(), o = r.add({ days: 1 }), i = n.epochMilliseconds >= Qi(o, e).epochMilliseconds ? o : r;
  return { localDate: r, displayDate: i };
}
function pl(t, e) {
  const n = t.offsetNanoseconds;
  let r = t.epochMilliseconds, o = e.epochMilliseconds;
  for (; o - r > 1; ) {
    const i = r + Math.floor((o - r) / 2);
    Et.Instant.fromEpochMilliseconds(i).toZonedDateTimeISO(t.timeZoneId).offsetNanoseconds === n ? r = i : o = i;
  }
  return o;
}
function Qi(t, e) {
  const n = t.toPlainDateTime(), r = n.toZonedDateTime(e, { disambiguation: "earlier" });
  if (r.toPlainDateTime().equals(n)) return r;
  const o = n.toZonedDateTime(e, { disambiguation: "later" }), i = pl(r, o);
  return Et.Instant.fromEpochMilliseconds(i).toZonedDateTimeISO(e);
}
function Lu(t, e) {
  const n = (t.offsetNanoseconds - e.offsetNanoseconds) / 1e6;
  if (n <= 0) return;
  const r = pl(t, e);
  if (r !== e.epochMilliseconds)
    return Object.freeze({
      startMs: r - n,
      endMs: r + n
    });
}
const Mo = /* @__PURE__ */ new Map();
function Rn(t, e) {
  const n = JSON.stringify([t, e]), r = Mo.get(n);
  if (r) return r;
  const o = Et.PlainDate.from(t), i = Qi(o, e), a = Qi(o.add({ days: 1 }), e), s = Object.freeze({
    date: t,
    zone: e,
    repeated: Lu(i, a),
    startMs: i.epochMilliseconds,
    endMs: a.epochMilliseconds,
    durationMinutes: (a.epochMilliseconds - i.epochMilliseconds) / mi,
    clockChanges: i.offset !== a.offset || i.hour !== 0 || i.minute !== 0 || a.epochMilliseconds - i.epochMilliseconds !== 24 * fl
  });
  return Mo.size >= 800 && Mo.clear(), Mo.set(n, s), s;
}
function Su(t, e, n) {
  if (Et.PlainDate.compare(t, e) >= 0)
    throw new dn(oe("common.checkTheDateRange"));
  return {
    start: new Date(Rn(t, n).startMs).toISOString(),
    end: new Date(Rn(e, n).startMs).toISOString()
  };
}
function Pu(t, e) {
  const n = typeof t == "number" ? t : Et.Instant.from(t).epochMilliseconds;
  return Math.max(0, Math.min(e.durationMinutes, (n - e.startMs) / mi));
}
function Yu(t, e) {
  const n = Rn(t, e), r = [];
  for (let i = n.startMs; i < n.endMs; i += fl) {
    const a = On(new Date(i), e);
    r.push({
      minute: (i - n.startMs) / mi,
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
function Is(t, e, n) {
  const { repeated: r } = Rn(e.slice(0, 10), n);
  return r !== void 0 && t >= r.startMs && t < r.endMs;
}
function Ls(t, e, n, r) {
  const o = On(new Date(t), n), i = On(new Date(e), n), a = o.toPlainDateTime().toString({ smallestUnit: "minute" }), s = i.toPlainDateTime().toString({ smallestUnit: "minute" }), c = a.slice(11), l = e === r, d = o.offset;
  let u = l ? "24:00" : s.slice(11), f = i.offset;
  if (l && d !== f) {
    const g = i.subtract({ milliseconds: 1 });
    g.toPlainTime().equals("23:59:59.999") ? f = g.offset : i.toPlainTime().equals("00:00") || (u = s.slice(11));
  }
  return d !== f ? { start: c, end: u, offset: d, endOffset: f } : Is(t, a, n) || !l && Is(e, s, n) ? { start: c, end: u, offset: d } : { start: c, end: u };
}
function Yn(t, e) {
  const n = Et.Instant.from(t).round({ smallestUnit: "second", roundingMode: "floor" }).toString();
  return { wall: Gn(n, e), instant: n };
}
function Ss(t, e) {
  return t.instant ? Yn(t.instant, e) : t;
}
function _a(t, e) {
  try {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return [];
    const n = Et.PlainDateTime.from(t, { overflow: "reject" }), r = ["earlier", "later"].map((o) => n.toZonedDateTime(e, { disambiguation: o })).filter((o) => o.toPlainDateTime().equals(n));
    return [
      ...new Map(
        r.map((o) => [
          o.epochMilliseconds,
          {
            instant: gl(o),
            offset: o.offset
          }
        ])
      ).values()
    ];
  } catch {
    return [];
  }
}
function Bi(t, e) {
  const n = _a(t, e);
  return { wall: t, instant: n.length === 1 ? n[0].instant : null };
}
function yl(t, e) {
  return t.instant ? On(t.instant, e).offset : "";
}
function Ps(t, e) {
  if (t.instant && Gn(t.instant, e) === t.wall)
    return gl(On(t.instant, e));
  const n = _a(t.wall, e);
  if (n.length === 1) return n[0].instant;
  throw new dn(
    oe(n.length > 1 ? "time.offsetRequired" : "time.invalid")
  );
}
function zu(t) {
  const e = t.toPlainDateTime({ hour: 10 }), n = e.add({ milliseconds: ka });
  return {
    start: e.toString({ smallestUnit: "minute" }),
    end: n.toString({ smallestUnit: "minute" })
  };
}
function Uu(t, e, n) {
  const r = Rn(le(t), e);
  if (r.durationMinutes === 0) return { date: t };
  const o = Math.max(
    0,
    Math.min(r.durationMinutes - 15, Math.floor(n / 15) * 15)
  ), i = r.startMs + o * 6e4;
  return {
    date: t,
    times: {
      start: new Date(i).toISOString(),
      end: new Date(i + ka).toISOString()
    }
  };
}
function vl(t) {
  return t.length > 6;
}
function Au(t) {
  return t.ticks.some(
    ({ label: n, offset: r }) => vl(r) && n.includes(" UTC")
  ) ? "72px" : "60px";
}
function ju({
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
  const u = de(null), f = le(i[0]), g = i.map(le).join("|"), v = No(
    () => g.split("|").map((w) => Yu(w, t)),
    [g, t]
  ), b = v.some((w) => w.clockChanges), x = Math.max(...v.map((w) => w.durationMinutes));
  return Me(() => {
    const w = u.current;
    if (!w) return;
    let E = !1;
    const C = () => {
      E || w.clientHeight <= 0 || w.scrollHeight <= w.clientHeight || (w.scrollTop = nr(540), E = !0, _.disconnect());
    }, _ = new ResizeObserver(C);
    _.observe(w);
    const N = requestAnimationFrame(C);
    return () => {
      cancelAnimationFrame(N), _.disconnect();
    };
  }, [f]), /* @__PURE__ */ p(Yt, { children: /* @__PURE__ */ k(
    "div",
    {
      className: "cc-time-scroll",
      ref: u,
      style: { "--cc-day-columns": i.length },
      children: [
        /* @__PURE__ */ k("div", { className: "cc-grid-head", children: [
          /* @__PURE__ */ p("div", { className: "cc-grid-corner", children: s && /* @__PURE__ */ k(Yt, { children: [
            y("common.now"),
            /* @__PURE__ */ p("br", {}),
            Gn(a.instant, t).slice(11)
          ] }) }),
          i.map((w, E) => /* @__PURE__ */ k(
            "button",
            {
              type: "button",
              className: "cc-day-heading",
              onClick: () => n(w),
              "aria-label": y("calendar.openDay", { date: ft(w) }),
              children: [
                /* @__PURE__ */ p("span", { children: io()[w.dayOfWeek - 1] }),
                /* @__PURE__ */ p(
                  Ea,
                  {
                    className: "cc-date-number",
                    day: w.day,
                    today: s && E === a.day
                  }
                )
              ]
            },
            le(w)
          ))
        ] }),
        /* @__PURE__ */ k("div", { className: "cc-all-day", children: [
          /* @__PURE__ */ p("span", { children: y("common.allDay") }),
          i.map((w, E) => /* @__PURE__ */ p("div", { children: o.filter((C) => C.day === E && C.allDay).map((C) => /* @__PURE__ */ p(
            Wo,
            {
              eventId: C.id,
              registerButton: c,
              selected: l === C.id,
              className: "cc-all-day-event",
              style: so(C.calendarColor),
              onClick: () => d(C),
              children: C.title
            },
            C.id
          )) }, E))
        ] }, e),
        b && /* @__PURE__ */ p("p", { className: "cc-time-axis-note", children: y("calendar.clockChangeNotice") }),
        /* @__PURE__ */ k(
          "div",
          {
            className: "cc-time-grid",
            style: {
              "--cc-hour-height": `${Kr.hourHeightPx}px`,
              "--cc-day-height": `${nr(x)}px`
            },
            children: [
              /* @__PURE__ */ p("div", { className: "cc-hour-labels", children: !b && v[0].ticks.map((w) => /* @__PURE__ */ p("span", { style: { top: nr(w.minute) }, children: w.label }, w.minute)) }),
              i.map((w, E) => /* @__PURE__ */ k(
                "div",
                {
                  className: `cc-day-column ${w.dayOfWeek >= 6 ? "cc-weekend" : ""}`,
                  style: {
                    height: nr(v[E].durationMinutes),
                    "--cc-clock-gutter": b ? Au(v[E]) : "0px"
                  },
                  tabIndex: 0,
                  role: "group",
                  onClick: (C) => {
                    if (C.target === C.currentTarget) {
                      const _ = C.clientY - C.currentTarget.getBoundingClientRect().top;
                      r(
                        Uu(w, t, _ / Kr.hourHeightPx * 60)
                      );
                    }
                  },
                  onKeyDown: (C) => {
                    C.target === C.currentTarget && C.key === "Enter" && (C.preventDefault(), r({ date: w }));
                  },
                  "aria-label": y("calendar.dayLabel", {
                    month: w.month,
                    day: w.day,
                    weekday: io()[w.dayOfWeek - 1]
                  }),
                  children: [
                    b && v[E].ticks.map((C) => /* @__PURE__ */ p(
                      "span",
                      {
                        className: "cc-day-clock",
                        style: { top: nr(C.minute) },
                        children: C.label.split(" UTC").map((_) => /* @__PURE__ */ p(
                          "span",
                          {
                            className: _ === C.offset && vl(_) ? "cc-long-offset" : void 0,
                            children: _
                          },
                          _
                        ))
                      },
                      C.minute
                    )),
                    Ql(o.filter((C) => C.day === E)).map(
                      ({ item: C, lane: _, lanes: N, geometry: $ }) => {
                        const O = ao(C), z = {
                          top: $.topPx,
                          "--cc-lane-width": `calc((100% - var(--cc-clock-gutter)) / ${N})`,
                          left: `calc(var(--cc-lane-width) * ${_} + var(--cc-lane-gap))`,
                          width: "calc(var(--cc-lane-width) - 2 * var(--cc-lane-gap))",
                          height: $.heightPx,
                          "--cc-span": `${$.durationMarkHeightPx}px`
                        };
                        return /* @__PURE__ */ k(
                          Wo,
                          {
                            eventId: C.id,
                            registerButton: c,
                            selected: l === C.id,
                            className: `cc-item cc-item-event ${$.compact ? "cc-item-event-short" : ""}`,
                            style: {
                              ...z,
                              ...so(C.calendarColor)
                            },
                            onClick: () => d(C),
                            "aria-label": `${O || y("common.event")} ${C.title}, ${hr(C)}`,
                            title: [O, C.title, hr(C)].filter(Boolean).join(" · "),
                            children: [
                              /* @__PURE__ */ p("span", { className: "cc-item-title", children: /* @__PURE__ */ p("span", { children: C.title }) }),
                              /* @__PURE__ */ k("span", { className: "cc-item-meta", children: [
                                O && /* @__PURE__ */ p("span", { className: "cc-event-status", children: O }),
                                /* @__PURE__ */ p("span", { className: "cc-item-time", children: hr(C) })
                              ] })
                            ]
                          },
                          C.id
                        );
                      }
                    ),
                    s && E === a.day && /* @__PURE__ */ p(
                      "div",
                      {
                        className: "cc-now-line",
                        style: {
                          top: nr(
                            Pu(a.instant, v[E])
                          )
                        }
                      }
                    )
                  ]
                },
                le(w)
              ))
            ]
          }
        )
      ]
    }
  ) });
}
function Fu({
  date: t,
  base: e,
  today: n,
  items: r,
  onMonth: o
}) {
  const { occupied: i, monthlyCounts: a } = Nu(r, e, t.year);
  return /* @__PURE__ */ k("div", { className: "cc-year-view", children: [
    /* @__PURE__ */ p("p", { className: "cc-year-note", children: y("calendar.yearLegend") }),
    /* @__PURE__ */ p("div", { className: "cc-year-grid", children: Array.from({ length: 12 }, (s, c) => {
      const l = t.with({ month: c + 1, day: 1 }), d = a[c];
      return /* @__PURE__ */ k(
        "button",
        {
          className: "cc-year-month",
          "aria-label": y("calendar.monthSummary", {
            year: t.year,
            month: c + 1,
            count: d
          }),
          onClick: () => o(l),
          children: [
            /* @__PURE__ */ k("span", { className: "cc-year-month-heading", children: [
              /* @__PURE__ */ p("strong", { children: ft(l, { month: "long" }) }),
              /* @__PURE__ */ p("small", { children: d ? y("calendar.eventCount", { count: d }) : "" })
            ] }),
            /* @__PURE__ */ k("span", { className: "cc-mini-grid", children: [
              io().map((u) => /* @__PURE__ */ p("span", { className: "cc-mini-weekday", children: u }, u)),
              dl(l).map((u) => /* @__PURE__ */ p(
                Ea,
                {
                  size: "mini",
                  day: u.month === c + 1 ? u.day : "",
                  today: u.month === c + 1 && le(u) === le(n),
                  className: u.month === c + 1 && i.has(le(u)) ? "cc-occupied-day" : ""
                },
                le(u)
              ))
            ] })
          ]
        },
        c
      );
    }) })
  ] });
}
function Ys(t) {
  return t.trim().toLowerCase();
}
function qu({
  timezone: t,
  items: e,
  savedId: n,
  onSaveChecked: r,
  onFiltersChange: o,
  weekStart: i,
  referenceTime: a,
  view: s,
  layout: c,
  onLayout: l,
  onView: d,
  loadError: u,
  onReload: f,
  eventActions: g,
  focusDate: v,
  onFocusDate: b,
  offset: x,
  jump: w,
  status: E,
  refreshing: C,
  onAdd: _
}) {
  const [N, $] = Y(""), [O, z] = Y(!1), { ref: U, width: J } = Vl(), ee = J > 0 && J < Ha.listBelowPx, [P, H] = Y(!0), [X, te] = Y(null), ce = de(/* @__PURE__ */ new Map()), G = dt((S, Se) => {
    Se ? ce.current.set(S, Se) : ce.current.delete(S);
  }, []), M = s === "day" ? [v] : io().map((S, Se) => xe(i, x * 7 + Se)), Q = ln(le(M[0]), i), ie = ee && s === "week" ? "list" : c, je = a.day >= Q && a.day < Q + M.length, De = ul(v, s, i, ie), Fe = e.filter(
    (S) => S.day >= De.first && S.day < De.end
  ), ve = Ys(N), Xt = (S) => P && (!ve || `${S.title} ${S.description} ${Zo(S)} ${Xi(S.deliveryState)} ${ao(S)}`.toLowerCase().includes(ve)), qe = Fe.filter(Xt), He = qe.map((S) => ({
    ...S,
    day: S.day - Q
  })), Le = qe.find((S) => S.id === X), St = E === "ready" && Fe.length > 0 && He.length === 0, yn = !He.length && (E === "loading" || E === "partial" && ie === "list"), vn = s === "day" ? ft(v, {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  }) : s === "year" ? ft(v, { year: "numeric" }) : s === "month" ? ft(v, { year: "numeric", month: "long" }) : `${ft(M[0])} – ${ft(M[6])}`;
  Me(o, [o, ve, P]), Me(() => {
    n && r(hu(n, Fe, qe, P));
  }, [n, qe, Fe, P, r]), Me(() => {
    w && (te(w.id), $(""), H(!0));
  }, [w]);
  const Ce = () => {
    var S;
    te(null), X && ((S = ce.current.get(X)) == null || S.focus());
  };
  function wn(S) {
    const Se = e.find((tr) => tr.id === S.id);
    Se && (Se.day < De.first || Se.day >= De.end) && b(xe(i, Se.day)), te(S.id);
  }
  function L(S) {
    b(S), te(null);
  }
  function V() {
    H((S) => !S), te(null);
  }
  function ae(S) {
    $(S), Ys(S) !== ve && te(null);
  }
  function Qt() {
    $(""), z(!1);
  }
  return Me(() => {
    if (!Le) return;
    const S = (Se) => {
      Se.key !== "Escape" || Se.defaultPrevented || Se.isComposing || document.querySelector("dialog[open]") || Ce();
    };
    return document.addEventListener("keydown", S), () => document.removeEventListener("keydown", S);
  }, [Le]), /* @__PURE__ */ p(Yt, { children: /* @__PURE__ */ k("div", { className: "cc-content", ref: U, children: [
    /* @__PURE__ */ p(
      Tu,
      {
        range: vn,
        date: v,
        onDate: L,
        onPrevious: () => L(Os(v, s, -1)),
        onNext: () => L(Os(v, s, 1)),
        onReset: () => L(xe(i, a.day)),
        view: s,
        layout: ie,
        onLayout: l,
        narrow: ee,
        onView: d,
        showEvents: P,
        onToggle: V,
        searchOpen: O,
        onSearch: () => O ? Qt() : z(!0)
      }
    ),
    O && /* @__PURE__ */ p("div", { className: "cc-search-row", children: /* @__PURE__ */ p(
      Bs,
      {
        fieldMaxWidth: 430,
        field: /* @__PURE__ */ p(
          Xo,
          {
            autoFocus: !0,
            "aria-label": y("common.search"),
            placeholder: y("calendar.searchPlaceholder", {
              period: y(s === "day" ? "common.thisDay" : s === "year" ? "common.thisYear" : s === "month" ? "common.theDisplayedCalendar" : "common.thisWeek")
            }),
            value: N,
            onChange: (S) => ae(S.target.value)
          }
        ),
        meta: E !== "ready" ? y("common.loading") : u && !qe.length ? null : y("calendar.eventCount", { count: Mu(qe) }),
        action: /* @__PURE__ */ p(F, { onClick: Qt, children: y("common.close") })
      }
    ) }),
    u,
    E === "partial" && ie === "calendar" && /* @__PURE__ */ p("div", { className: "cc-page-section-note", role: "status", children: y("common.loadingEvents") }),
    /* @__PURE__ */ k(
      "div",
      {
        className: `cc-workspace ${Le ? "cc-has-detail" : ""} ${J >= Ha.dockDetailAbovePx ? "cc-detail-docked" : "cc-detail-overlay"}`,
        children: [
          /* @__PURE__ */ p("section", { className: "cc-main", "aria-label": y("common.calendarGrid"), children: yn ? /* @__PURE__ */ k("div", { className: "cc-state-panel", role: "status", children: [
            /* @__PURE__ */ p("h3", { children: y("common.loadingEvents") }),
            /* @__PURE__ */ p("p", { children: y("calendar.loadingDescription") }),
            /* @__PURE__ */ p(F, { disabled: !0, children: y("common.loading") })
          ] }) : ie === "calendar" && s === "month" ? /* @__PURE__ */ p(
            Ou,
            {
              date: v,
              base: i,
              today: xe(i, a.day),
              items: qe,
              registerButton: G,
              selectedId: X ?? void 0,
              onSelect: wn,
              onAdd: (S) => _({ date: S }),
              onDay: (S) => {
                L(S), d("day");
              }
            }
          ) : ie === "calendar" && s === "year" ? /* @__PURE__ */ p(
            Fu,
            {
              date: v,
              base: i,
              today: xe(i, a.day),
              items: qe,
              onMonth: (S) => {
                L(S), d("month");
              }
            }
          ) : St || !u && !He.length && ie === "list" ? /* @__PURE__ */ k("div", { className: "cc-empty", children: [
            /* @__PURE__ */ p("div", { className: "cc-empty-icon", children: /* @__PURE__ */ p(ui, { size: 32 }) }),
            !u && /* @__PURE__ */ p("h3", { children: St ? y("calendar.noMatches") : e.length === 0 ? y("calendar.empty") : y("calendar.periodEmpty") }),
            /* @__PURE__ */ p("p", { children: St ? y("calendar.filtersHint") : e.length === 0 ? y("calendar.emptyDescription") : y("calendar.periodEmptyDescription") }),
            /* @__PURE__ */ k(
              F,
              {
                primary: !0,
                onClick: () => {
                  ae(""), H(!0), St || _({ date: v });
                },
                children: [
                  y(St ? "common.resetSearchAndFilters" : "common.addEvent"),
                  /* @__PURE__ */ p(fu, { size: 14 })
                ]
              }
            ),
            /* @__PURE__ */ p(F, { disabled: C, onClick: f, children: y("common.reload") })
          ] }) : ie === "calendar" ? /* @__PURE__ */ p(
            ju,
            {
              timezone: t,
              searchQuery: ve,
              items: He,
              dates: M,
              referenceTime: {
                ...a,
                day: a.day - Q
              },
              isCurrentPeriod: je,
              onAdd: _,
              onDay: (S) => {
                L(S), d("day");
              },
              registerButton: G,
              selectedId: Le == null ? void 0 : Le.id,
              onSelect: wn
            }
          ) : /* @__PURE__ */ p(
            Du,
            {
              searchQuery: ve,
              items: qe,
              base: i,
              today: xe(i, a.day),
              registerButton: G,
              selectedId: Le == null ? void 0 : Le.id,
              onSelect: wn
            }
          ) }),
          Le && /* @__PURE__ */ p(
            _u,
            {
              item: Le,
              actions: g(Le.id),
              onClose: Ce
            }
          )
        ]
      }
    )
  ] }) });
}
au(Hl);
function wl() {
  return ql(), $t();
}
function bl(t, e) {
  return (t == null ? void 0 : t.mode) === "provider" ? y(
    e === "apple" ? "delivery.confirmOnMac" : "delivery.confirmInProvider"
  ) : y("common.saveToThisCalendar");
}
const Hu = (t) => y(
  (t == null ? void 0 : t.mode) === "provider" ? "delivery.providerPending" : "common.checkingTheSaveResult"
);
function xl(t) {
  if (t === "helper_missing") return "errors.helperMissing";
  if (t === "helper_outdated") return "errors.helperOutdated";
}
function Zu(t, e) {
  switch (t) {
    case "ready":
      return "";
    case "needs_authorization":
      return y("connections.permissionRequired");
    case "denied":
      return y("connections.permissionDenied");
    case "unsupported":
      return y("connections.unsupported");
    case "unavailable":
      return y(xl(e) ?? "connections.unavailable");
  }
}
function Ji(t) {
  return (t == null ? void 0 : t.kind) === "custom" ? t.text : y(
    (t == null ? void 0 : t.kind) === "system" && t.key === "appleLocal" ? "connections.appleLocal" : "common.externalCalendar"
  );
}
const zs = {
  stale_event: "errors.staleEvent",
  request_conflict: "errors.requestConflict",
  timezone_changed: "editor.timezoneChanged",
  action_unavailable: "errors.actionUnavailable",
  operation_changed: "errors.operationChanged",
  storage_unavailable: "errors.storageUnavailable",
  delivery_unavailable: "errors.deliveryUnavailable",
  invalid_request: "editor.invalidFields",
  event_too_long: "editor.eventTooLong",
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
function ea(t) {
  return t !== null && typeof t == "object" ? t : void 0;
}
function Re(t) {
  if (t instanceof dn) return t.notice;
  let e = ea(t);
  const n = e == null ? void 0 : e.status;
  if (typeof (e == null ? void 0 : e.body) == "string")
    try {
      e = ea(JSON.parse(e.body));
    } catch {
      e = void 0;
    }
  if ((e == null ? void 0 : e.code) === "events_truncated")
    return typeof e.limit == "number" && Number.isSafeInteger(e.limit) && e.limit > 0 ? oe("errors.eventsTruncated", { count: e.limit }) : oe("errors.eventsIncomplete");
  const r = typeof (e == null ? void 0 : e.code) == "string" ? e.code : "", o = xl(r);
  return o ? oe(o) : Object.hasOwn(zs, r) ? oe(zs[r]) : oe(n === 401 || n === 403 ? "errors.ownerRequired" : n === 503 ? "errors.storageUnavailable" : "errors.requestFailed");
}
function Us(t) {
  return t.length ? {
    messages: t.map((e) => {
      const n = ea(e);
      return typeof (n == null ? void 0 : n.itemId) == "string" ? oe("errors.recordUnavailable", { id: n.itemId }) : Re(e);
    })
  } : null;
}
function Wu(...t) {
  const e = /* @__PURE__ */ new Set();
  return t.flatMap((r) => r ? "messages" in r ? r.messages : [r] : []).filter((r) => {
    if (!("key" in r) || r.key !== "errors.recordUnavailable")
      return !0;
    const o = r.values.id;
    return typeof o != "string" ? !0 : e.has(o) ? !1 : (e.add(o), !0);
  }).map(Ue).join(" ");
}
const ue = (t) => t !== null && typeof t == "object" && !Array.isArray(t), Ae = (t) => typeof t == "string", gt = (t) => t == null || Ae(t), xr = (t, ...e) => e.every((n) => Ae(t[n])), Vn = (t, e) => Array.isArray(t) && t.every(e), Cr = (t, e) => typeof t == "string" && e.includes(t), Cl = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
function Ko(t) {
  if (!Ae(t)) return !1;
  try {
    return Et.Instant.from(t), !0;
  } catch {
    return !1;
  }
}
function As(t) {
  if (!Ae(t)) return !1;
  try {
    return Et.PlainDate.from(t), !0;
  } catch {
    return !1;
  }
}
function Dl(t) {
  if (!Ae(t)) return !1;
  try {
    return Et.Instant.fromEpochMilliseconds(0).toZonedDateTimeISO(t), !0;
  } catch {
    return !1;
  }
}
const ta = (t) => ue(t) && xr(t, "connectionId", "calendarId"), Ma = (t) => ue(t) && (t.kind === "system" && Ae(t.key) || t.kind === "custom" && Ae(t.text)), El = (t) => t == null || ue(t) && Cr(t.mode, ["app", "provider"]);
function kl(t) {
  return ue(t) && Ae(t.id) && Cr(t.state, [
    "prepared",
    "awaiting_confirmation",
    "confirmed",
    "cancelled",
    "failed",
    "unknown"
  ]) && El(t.confirmation) && (t.connectionName == null || Ma(t.connectionName)) && gt(t.calendarTitle) && gt(t.sourceTitle) && gt(t.calendarColor) && gt(t.provider) && gt(t.verifiedAt) && (t.verification == null || ue(t.verification) && Ae(t.verification.state));
}
function Go(t) {
  return ue(t) && xr(t, "id", "title", "reason") && Cl(t.revision) && Ko(t.start) && (t.end == null || Ko(t.end)) && gt(t.notes) && gt(t.deletedAt) && Cr(t.status, ["proposed", "confirmed", "dismissed"]) && Cr(t.source, ["manual", "proactive", "direct"]) && ta(t.destination) && Vn(t.actions, Ae) && ue(t.origin) && Ae(t.origin.sessionKey) && (t.externalRef == null || ta(t.externalRef) && ue(t.externalRef) && Ae(t.externalRef.eventId)) && (t.delivery == null || kl(t.delivery) || ue(t.delivery) && t.delivery.state === "unavailable");
}
function Ku(t) {
  return ue(t) && xr(
    t,
    "eventId",
    "calendarId",
    "title",
    "calendarTitle",
    "sourceTitle",
    "notes"
  ) && Ko(t.start) && Ko(t.end) && typeof t.allDay == "boolean" && (!t.allDay || As(t.startDate) && As(t.endDate)) && gt(t.itemId) && (t.origin == null || ue(t.origin) && Ae(t.origin.sessionKey)) && gt(t.connectionId) && gt(t.calendarColor) && (t.connectionName == null || Ma(t.connectionName));
}
function Gu(t) {
  return ue(t) && xr(t, "id", "provider") && gt(t.code) && Ma(t.displayName) && Cr(t.state, [
    "ready",
    "needs_authorization",
    "denied",
    "unsupported",
    "unavailable"
  ]) && ue(t.capabilities) && typeof t.capabilities.read == "boolean" && typeof t.capabilities.create == "boolean" && El(t.confirmation) && Vn(t.selectedCalendarIds, Ae) && Vn(
    t.calendars,
    (e) => ue(e) && xr(e, "id", "title", "sourceTitle") && typeof e.writable == "boolean" && gt(e.color)
  );
}
function er(t, e) {
  if (!e) throw new dn(oe("errors.invalidResponse"));
  return t;
}
function Vu(t) {
  return er(t, ue(t) && Dl(t.timezone));
}
function js(t) {
  return er(
    t,
    ue(t) && ue(t.settings) && typeof t.settings.suggestionsEnabled == "boolean" && Dl(t.settings.timezone) && Vn(t.settings.sessionKeys, Ae) && ue(t.hook) && Cr(t.hook.status, ["ready", "unconfigured", "blocked", "unknown"]) && gt(t.hook.command) && gt(t.hook.executionStatus) && Vn(
      t.chats,
      (e) => ue(e) && xr(e, "sessionKey", "title")
    )
  );
}
function Xu(t) {
  if (!ue(t) || !Array.isArray(t.items) || !Array.isArray(t.errors))
    throw new dn(oe("errors.invalidResponse"));
  if (t.items.every(Go)) return t;
  const e = [], n = [...t.errors];
  for (const r of t.items) {
    if (Go(r)) {
      e.push(r);
      continue;
    }
    const o = ue(r) && Ae(r.id) ? r.id : void 0;
    n.push({ code: "item_unavailable", itemId: o });
  }
  return { items: e, errors: n };
}
function Qu(t) {
  return er(
    t,
    ue(t) && Vn(t.events, Ku) && Array.isArray(t.errors)
  );
}
function Bu(t) {
  return er(t, ue(t) && Vn(t.connections, Gu));
}
function Fs(t) {
  return er(
    t,
    ue(t) && ue(t.preferences) && (t.preferences.revision === void 0 || Cl(t.preferences.revision)) && typeof t.preferences.showCrew == "boolean" && ta(t.preferences.defaultDestination)
  );
}
function Xn(t) {
  return er(t, ue(t) && Go(t.item));
}
function Ti(t) {
  return er(
    t,
    ue(t) && Go(t.item) && kl(t.operation)
  );
}
function Ju(t, e, n) {
  return t ? e.revision === void 0 ? n || t.revision !== void 0 ? t : e : t.revision !== void 0 && t.revision > e.revision ? t : e : n ? null : e;
}
function qs(t, e, n) {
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
const Hs = [];
function eh(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { id: n, externalRef: r } of t) {
    if (!r) continue;
    const { connectionId: o, calendarId: i, eventId: a } = r;
    e.add(JSON.stringify([n, o, i, a]));
  }
  return e;
}
function th(t, e, n, r) {
  const o = de(mn()), { name: i } = fn(), a = `/api/apps/${i}`, [s, c] = Y([]), [l, d] = Y(null), [u, f] = Y(null), [g, v] = Y(null), [b, x] = Y(null), [w, E] = Y(!0), [C, _] = Y("idle"), [N, $] = Y(0), O = de(!1), z = de(/* @__PURE__ */ new Set()), [U, J] = Y(null), [ee, P] = Y(null), H = de(0), X = de(0), te = de(0), ce = de(0), G = de(null), M = dt((L) => {
    const V = G.current;
    V && (V.delete(L), !(V.size > 0) && (G.current = null, _("events")));
  }, []), Q = de(0), ie = dt(async () => {
    var V;
    const L = ++Q.current;
    (V = G.current) == null || V.add("timezone");
    try {
      return await n();
    } catch (ae) {
      throw L === Q.current && G.current && r(Re(ae), "error"), ae;
    } finally {
      L === Q.current && M("timezone");
    }
  }, [n, M, r]);
  Me(() => {
    const L = () => void ie().catch(() => {
    });
    return window.addEventListener("focus", L), () => window.removeEventListener("focus", L);
  }, [ie]);
  const je = t !== e && ((u == null ? void 0 : u.some((L) => L.selectedCalendarIds.length)) ?? !1), De = JSON.stringify([
    a,
    t,
    e,
    u == null ? void 0 : u.map((L) => [L.id, L.state, L.selectedCalendarIds])
  ]), Fe = je && (l == null ? void 0 : l.key) === De ? l : null, ve = dt(async () => {
    var V;
    const L = ++H.current;
    (V = G.current) == null || V.add("records");
    try {
      const ae = Xu(await o.current.get(`${a}/calendar/items`));
      if (L === H.current) {
        const Qt = z.current, S = eh(ae.items);
        z.current = S, !G.current && !O.current && (S.size !== Qt.size || [...S].some((tr) => !Qt.has(tr))) && (O.current = !0), c(ae.items), v(Us(ae.errors));
      }
    } catch (ae) {
      L === H.current && v(oe("calendar.loadError", { error: Re(ae) }));
    } finally {
      L === H.current && (E(!1), O.current && (O.current = !1, G.current || $((ae) => ae + 1)), M("records"));
    }
  }, [a, M]), Xt = dt(async () => {
    var V;
    const L = ++te.current;
    (V = G.current) == null || V.add("connection");
    try {
      const ae = Bu(
        await o.current.get(`${a}/calendar/connection`)
      );
      L === te.current && (f(ae.connections), x(null));
    } catch (ae) {
      L === te.current && (x(
        oe("calendar.connectionLoadError", { error: Re(ae) })
      ), f([]));
    } finally {
      L === te.current && M("connection");
    }
  }, [a, M]), qe = dt((L, V) => {
    const ae = V !== ce.current;
    J((Qt) => Ju(Qt, L, ae));
  }, []), He = dt(async () => {
    var V;
    const L = ++ce.current;
    (V = G.current) == null || V.add("preferences");
    try {
      const ae = Fs(
        await o.current.get(`${a}/calendar/preferences`)
      );
      qe(ae.preferences, L), L === ce.current && P(null);
    } catch (ae) {
      L === ce.current && P(oe("settings.loadError", { error: Re(ae) }));
    } finally {
      L === ce.current && M("preferences");
    }
  }, [a, M, qe]);
  async function Le(L) {
    const V = ce.current, ae = Fs(
      await o.current.put(`${a}/calendar/preferences`, L)
    );
    if (qe(ae.preferences, V), V !== ce.current) return He();
    P(null), ce.current++, M("preferences");
  }
  const St = dt(async () => {
    const L = ++X.current;
    try {
      if (!je) {
        d(null);
        return;
      }
      const V = Qu(
        await o.current.get(
          `${a}/calendar/events?start=${encodeURIComponent(t)}&end=${encodeURIComponent(e)}`
        )
      );
      L === X.current && d({
        key: De,
        events: V.events,
        error: Us(V.errors)
      });
    } catch (V) {
      L === X.current && d({
        key: De,
        events: Hs,
        error: oe("calendar.lookupError", { error: Re(V) })
      });
    } finally {
      L === X.current && _((V) => V === "events" ? "idle" : V);
    }
  }, [a, t, e, De, je]);
  Me(() => {
    ve(), Xt(), He();
  }, [ve, Xt, He]);
  function yn() {
    _((L) => L === "idle" ? "sources" : L);
  }
  Me(() => {
    C === "sources" && (G.current = /* @__PURE__ */ new Set([
      "timezone",
      "records",
      "connection",
      "preferences"
    ]), ie().catch(() => {
    }), ve(), Xt(), He());
  }, [C, ie, ve, Xt, He]);
  const vn = w || C === "sources";
  Me(() => {
    if (vn) {
      X.current++;
      return;
    }
    St();
  }, [St, N, vn]);
  const Ce = dt(
    (L, V) => (c((ae) => qs(ae, L, V)), O.current = !0, ve()),
    [ve]
  );
  function wn(L) {
    return L.externalRef ? Ce(L) : (c((V) => qs(V, L)), ve());
  }
  return {
    records: s,
    events: (Fe == null ? void 0 : Fe.events) ?? Hs,
    connections: u ?? [],
    connectionsLoading: u === null,
    externalLoading: u === null || je && Fe === null,
    recordError: g,
    eventError: (Fe == null ? void 0 : Fe.error) ?? null,
    connectionError: b,
    recordsLoading: w,
    refreshing: C !== "idle",
    preferences: U,
    preferenceError: ee,
    preferencesLoading: U === null && ee === null,
    loadRecords: ve,
    loadConnection: Xt,
    savePreferences: Le,
    recordChanged: wn,
    deliveryChanged: Ce,
    refreshTimezone: ie,
    refresh: yn
  };
}
function Ot({ children: t }) {
  return /* @__PURE__ */ p("p", { className: "cc-inline-error", role: "alert", children: t });
}
function Na(t, e) {
  return [t ? Ji(t) : "", e.sourceTitle, e.title].filter(Boolean).join(" · ");
}
function Tl(t, e) {
  var a;
  if (t.destination.connectionId === "crew") return "Crew Calendar";
  const n = e.find((s) => s.id === t.destination.connectionId), r = n == null ? void 0 : n.calendars.find(
    (s) => s.id === t.destination.calendarId
  ), o = ((a = t.delivery) == null ? void 0 : a.state) === "unavailable" ? void 0 : t.delivery, i = (n == null ? void 0 : n.displayName) ?? (o == null ? void 0 : o.connectionName);
  return Na(
    i,
    r ?? {
      title: (o == null ? void 0 : o.calendarTitle) || y("destination.unavailable"),
      sourceTitle: (o == null ? void 0 : o.sourceTitle) || ""
    }
  );
}
function nh(t, e) {
  const n = e.find((r) => r.id === t.connectionId);
  return (n == null ? void 0 : n.state) === "ready" && n.capabilities.read && n.calendars.some((r) => r.id === t.calendarId) && !n.selectedCalendarIds.includes(t.calendarId);
}
function Oa(t) {
  return t && /^#[0-9a-f]{6}$/i.test(t) ? t : void 0;
}
function rh(t, e) {
  var o, i;
  if (t.destination.connectionId === "crew") return;
  const n = (o = e.find((a) => a.id === t.destination.connectionId)) == null ? void 0 : o.calendars.find((a) => a.id === t.destination.calendarId), r = ((i = t.delivery) == null ? void 0 : i.state) === "unavailable" ? void 0 : t.delivery;
  return Oa((n == null ? void 0 : n.color) ?? (r == null ? void 0 : r.calendarColor));
}
function oh({
  loading: t,
  connections: e,
  error: n,
  onRefresh: r
}) {
  return /* @__PURE__ */ k(
    co,
    {
      title: y("common.externalCalendarConnections"),
      actions: /* @__PURE__ */ p(F, { disabled: t, onClick: () => void r(), children: y("common.refreshConnections") }),
      children: [
        t && /* @__PURE__ */ p("p", { role: "status", children: y("common.loading") }),
        n && /* @__PURE__ */ p(Ot, { children: Ue(n) }),
        e.map((o) => /* @__PURE__ */ p(
          ih,
          {
            connection: o,
            onRefresh: r
          },
          o.id
        )),
        !t && !e.length && !n && /* @__PURE__ */ p("p", { children: y("connections.empty") })
      ]
    }
  );
}
function ih({
  connection: t,
  onRefresh: e
}) {
  const n = mn(), { name: r } = fn(), o = `/api/apps/${r}/calendar`, [i, a] = Y(!1), [s, c] = Y(null);
  async function l(f) {
    a(!0), c(null);
    try {
      await f(), await e();
    } catch (g) {
      c(Re(g));
    } finally {
      a(!1);
    }
  }
  function d(f) {
    l(
      () => n.put(`${o}/connection`, {
        connectionId: t.id,
        selectedCalendarIds: f.filter(
          (g) => t.calendars.some((v) => v.id === g)
        )
      })
    );
  }
  const u = t.state === "ready";
  return /* @__PURE__ */ k("section", { className: "cc-connection-group", "aria-label": Ji(t.displayName), children: [
    /* @__PURE__ */ p("h4", { children: Ji(t.displayName) }),
    t.state !== "ready" && /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: Zu(t.state, t.code) }),
    s && /* @__PURE__ */ p(Ot, { children: Ue(s) }),
    ["needs_authorization", "denied"].includes(t.state) && /* @__PURE__ */ p(
      F,
      {
        disabled: i,
        onClick: () => void l(() => n.post(`${o}/authorize`, { connectionId: t.id })),
        children: y(i ? "common.checkThePermissionPrompt" : "connections.authorize")
      }
    ),
    u && t.capabilities.read && /* @__PURE__ */ k(Yt, { children: [
      /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("common.chooseTheCalendarsToDisplay") }),
      /* @__PURE__ */ p("div", { className: "cc-calendar-choices", children: t.calendars.map((f) => /* @__PURE__ */ p(
        Da,
        {
          disabled: i,
          checked: t.selectedCalendarIds.includes(f.id),
          onChange: (g) => d(
            g.target.checked ? [...t.selectedCalendarIds, f.id] : t.selectedCalendarIds.filter((v) => v !== f.id)
          ),
          children: /* @__PURE__ */ k("span", { children: [
            /* @__PURE__ */ p(
              "span",
              {
                className: "cc-calendar-dot",
                "aria-hidden": "true",
                style: { background: Oa(f.color) ?? "var(--accent)" }
              }
            ),
            f.sourceTitle,
            " · ",
            f.title,
            !f.writable && /* @__PURE__ */ p("small", { children: y("common.readOnly") })
          ] })
        },
        f.id
      )) })
    ] })
  ] });
}
const ah = {
  connectionId: "crew",
  calendarId: "default"
}, Ee = (t, e) => t.actions.includes(e), Tt = (t) => JSON.stringify([t.connectionId, t.calendarId]);
function fi({
  connections: t,
  value: e,
  onChange: n,
  disabled: r = !1,
  label: o = y("common.saveToCalendar")
}) {
  const i = [
    { target: ah, label: "Crew Calendar" },
    ...t.filter((s) => s.state === "ready" && s.capabilities.create).flatMap(
      (s) => s.calendars.filter((c) => c.writable).map((c) => ({
        target: { connectionId: s.id, calendarId: c.id },
        label: Na(s.displayName, c)
      }))
    )
  ], a = i.some(
    (s) => Tt(s.target) === Tt(e)
  );
  return /* @__PURE__ */ k("label", { className: "cc-field", children: [
    o,
    /* @__PURE__ */ k(
      hi,
      {
        disabled: r,
        value: Tt(e),
        onChange: (s) => {
          const [c, l] = JSON.parse(s.target.value);
          n({ connectionId: c, calendarId: l });
        },
        children: [
          !a && /* @__PURE__ */ p("option", { value: Tt(e), disabled: !0, children: y("editor.destinationUnavailable") }),
          i.map((s) => /* @__PURE__ */ p("option", { value: Tt(s.target), children: s.label }, Tt(s.target)))
        ]
      }
    )
  ] });
}
function sh({
  value: t,
  connections: e,
  onSave: n
}) {
  const [r, o] = Y(!1), [i, a] = Y(null);
  async function s(c) {
    o(!0), a(null);
    try {
      await n(c);
    } catch (l) {
      a(Re(l));
    } finally {
      o(!1);
    }
  }
  return /* @__PURE__ */ k(
    co,
    {
      title: y("common.defaultCalendar"),
      description: y("settings.localStorageDescription"),
      children: [
        /* @__PURE__ */ p(
          fi,
          {
            label: y("common.defaultSaveCalendar"),
            disabled: r,
            connections: e,
            value: t.defaultDestination,
            onChange: (c) => void s({ defaultDestination: c })
          }
        ),
        /* @__PURE__ */ p(
          Da,
          {
            disabled: r,
            checked: t.showCrew,
            onChange: (c) => void s({ showCrew: c.target.checked }),
            children: y("common.showCrewCalendar")
          }
        ),
        i && /* @__PURE__ */ p(Ot, { children: Ue(i) })
      ]
    }
  );
}
function ch({
  loading: t,
  drafts: e,
  timezone: n,
  error: r,
  onRefresh: o,
  onSelect: i,
  onDismiss: a,
  onOrigin: s
}) {
  return /* @__PURE__ */ k(
    co,
    {
      title: y("common.eventDrafts"),
      actions: /* @__PURE__ */ p(F, { disabled: t, onClick: o, children: y("common.refreshDrafts") }),
      children: [
        r && /* @__PURE__ */ p(Ot, { children: Ue(r) }),
        t && /* @__PURE__ */ p("p", { role: "status", children: y("common.loadingEvents") }),
        !t && !r && !e.length && /* @__PURE__ */ k(Yt, { children: [
          /* @__PURE__ */ p("p", { children: y("common.noDraftsToReview") }),
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("drafts.emptyHint") })
        ] }),
        e.length > 0 && /* @__PURE__ */ p("div", { children: e.map((c) => {
          var l, d, u;
          return /* @__PURE__ */ k("div", { className: "cc-list-row", children: [
            /* @__PURE__ */ k("div", { className: "cc-list-content", children: [
              /* @__PURE__ */ p("strong", { children: c.title }),
              /* @__PURE__ */ k("span", { children: [
                lu(c.start, n),
                " ·",
                " ",
                ((l = c.delivery) == null ? void 0 : l.state) === "confirmed" ? y("common.saveConfirmed") : ((d = c.delivery) == null ? void 0 : d.state) === "awaiting_confirmation" ? y("common.awaitingSaveConfirmation") : ((u = c.delivery) == null ? void 0 : u.state) === "unknown" ? y("common.saveNeedsVerification") : y("common.draftForReview")
              ] }),
              c.reason && /* @__PURE__ */ p("small", { children: c.reason })
            ] }),
            /* @__PURE__ */ k("div", { className: "cc-inline-actions", children: [
              /* @__PURE__ */ p(F, { primary: !0, onClick: () => i(c), children: Ee(c, "edit") ? y("common.reviewAndEdit") : y("common.checkSaveStatus") }),
              c.origin.sessionKey.startsWith("dashboard:") && /* @__PURE__ */ p(F, { onClick: () => s(c.origin.sessionKey), children: y("common.originalConversation") }),
              Ee(c, "dismiss") && /* @__PURE__ */ p(F, { onClick: () => a(c), children: y("common.dismiss") })
            ] })
          ] }, c.id);
        }) })
      ]
    }
  );
}
function Zs({
  label: t,
  value: e,
  zone: n,
  onChange: r
}) {
  const o = _a(e.wall, n);
  return /* @__PURE__ */ k("div", { className: "cc-time-field", children: [
    /* @__PURE__ */ k("label", { className: "cc-field", children: [
      t,
      /* @__PURE__ */ p(
        Xo,
        {
          type: "datetime-local",
          required: !0,
          value: e.wall,
          onChange: (i) => r(Bi(i.target.value, n))
        }
      )
    ] }),
    o.length > 1 && /* @__PURE__ */ k("label", { className: "cc-time-choice", children: [
      y("common.thisTimeOccursTwice"),
      /* @__PURE__ */ k(
        hi,
        {
          "aria-label": y("time.offsetLabel", { field: t }),
          required: !0,
          value: yl(e, n),
          onChange: (i) => {
            var a;
            return r({
              ...e,
              instant: ((a = o.find((s) => s.offset === i.target.value)) == null ? void 0 : a.instant) || null
            });
          },
          children: [
            /* @__PURE__ */ p("option", { value: "", children: y("common.chooseWhichOccurrence") }),
            o.map((i, a) => /* @__PURE__ */ p("option", { value: i.offset, children: y("time.occurrenceOffset", {
              occurrence: a + 1,
              offset: i.offset
            }) }, i.offset))
          ]
        }
      )
    ] })
  ] });
}
function Ra({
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
    const M = zu(n);
    return {
      title: (t == null ? void 0 : t.title) || "",
      start: t ? Yn(t.start, r) : e ? Yn(e.start, r) : Bi(M.start, r),
      end: t != null && t.end ? Yn(t.end, r) : t ? Yn(Ta(t), r) : e ? Yn(e.end, r) : Bi(M.end, r),
      notes: (t == null ? void 0 : t.notes) || ""
    };
  }, [v, b] = Y(() => {
    const M = g();
    return { zone: r, initial: M, values: M };
  }), x = (M) => ({
    ...M,
    start: Ss(M.start, r),
    end: Ss(M.end, r)
  }), w = v.zone === r ? v : {
    zone: r,
    initial: x(v.initial),
    values: x(v.values)
  };
  w !== v && b(w);
  const { initial: E, values: C } = w, _ = (M) => b((Q) => ({ ...Q, values: M(Q.values) })), [N, $] = Y(!1), [O, z] = Y(null), [U, J] = Y(!1), ee = de(null), P = de(null), H = de(!1), X = f || JSON.stringify(C) !== JSON.stringify(E);
  Wr(() => {
    const M = ee.current;
    if (M)
      return P.current && (P.current.autofocus = !0), M.showModal(), () => M.close();
  }, []), Wr(() => {
    if (!X && !N) return;
    const M = (Q) => {
      var je;
      if (Q.key !== "Escape" || Q.defaultPrevented || Q.isComposing) return;
      const ie = document.activeElement;
      ie !== document.body && !((je = ee.current) != null && je.contains(ie)) || (Q.preventDefault(), H.current || J(!0));
    };
    return document.addEventListener("keydown", M), () => document.removeEventListener("keydown", M);
  }, [X, N]);
  const te = (M = !1) => {
    H.current || (X && !M ? J(!0) : c());
  };
  function ce(M, Q) {
    _((ie) => ({ ...ie, [M]: Q }));
  }
  async function G(M) {
    if (!H.current) {
      H.current = !0, $(!0), J(!1), z(null);
      try {
        if (await o() !== r)
          throw new dn(oe("editor.timezoneChanged"));
        const ie = {
          ...C,
          timezone: r,
          start: Ps(C.start, r),
          end: Ps(C.end, r)
        }, je = hn(ie.start) < hn(ie.end);
        if (!ml(ie.title) || !je)
          throw new dn(oe("editor.invalidFields"));
        const De = Iu(ie);
        if (De) throw new dn(oe(De));
        await M(ie);
      } catch (Q) {
        z(Re(Q));
      } finally {
        H.current = !1, $(!1);
      }
    }
  }
  return /* @__PURE__ */ p(
    "dialog",
    {
      ref: ee,
      className: "cc-editor",
      "aria-labelledby": "cc-event-editor-title",
      onCancel: (M) => {
        M.preventDefault(), te();
      },
      children: /* @__PURE__ */ k(
        "form",
        {
          onSubmit: (M) => {
            M.preventDefault(), G(l);
          },
          children: [
            /* @__PURE__ */ k("header", { className: "cc-editor-header", children: [
              /* @__PURE__ */ k("div", { children: [
                /* @__PURE__ */ p(na, { variant: "muted", children: a }),
                /* @__PURE__ */ p("h2", { id: "cc-event-editor-title", children: i })
              ] }),
              /* @__PURE__ */ p(
                F,
                {
                  disabled: N,
                  type: "button",
                  "aria-label": y("common.closeEditor"),
                  onClick: () => te(),
                  children: "×"
                }
              )
            ] }),
            /* @__PURE__ */ p("div", { className: "cc-editor-body", children: /* @__PURE__ */ k("fieldset", { disabled: N, className: "cc-editor-fields", children: [
              /* @__PURE__ */ k("label", { className: "cc-field", children: [
                y("common.title"),
                /* @__PURE__ */ p(
                  Xo,
                  {
                    ref: P,
                    required: !0,
                    value: C.title,
                    onChange: (M) => ce("title", M.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ k("div", { className: "cc-field-pair", children: [
                /* @__PURE__ */ p(
                  Zs,
                  {
                    label: y("common.start"),
                    value: C.start,
                    zone: r,
                    onChange: (M) => _((Q) => ({ ...Q, start: M }))
                  }
                ),
                /* @__PURE__ */ p(
                  Zs,
                  {
                    label: y("common.end"),
                    value: C.end,
                    zone: r,
                    onChange: (M) => _((Q) => ({ ...Q, end: M }))
                  }
                )
              ] }),
              /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("editor.timezoneHint", { zone: r }) }),
              /* @__PURE__ */ k("label", { className: "cc-field", children: [
                y("common.description"),
                /* @__PURE__ */ p(
                  Eu,
                  {
                    rows: 3,
                    value: C.notes,
                    onChange: (M) => ce("notes", M.target.value)
                  }
                )
              ] }),
              d
            ] }) }),
            U && /* @__PURE__ */ k("div", { className: "cc-editor-confirm", role: "alert", children: [
              /* @__PURE__ */ p("p", { children: y("common.discardYourUnsavedChanges") }),
              /* @__PURE__ */ p(
                F,
                {
                  type: "button",
                  autoFocus: !0,
                  disabled: N,
                  onClick: () => {
                    var M;
                    J(!1), (M = P.current) == null || M.focus();
                  },
                  children: y("common.keepEditing")
                }
              ),
              /* @__PURE__ */ p(F, { type: "button", danger: !0, disabled: N, onClick: () => te(!0), children: y("common.discardAndClose") })
            ] }),
            !U && O && /* @__PURE__ */ p(Ot, { children: Ue(O) }),
            /* @__PURE__ */ k("footer", { className: "cc-editor-footer", children: [
              /* @__PURE__ */ p(F, { type: "button", disabled: N, onClick: () => te(), children: y("common.cancel") }),
              /* @__PURE__ */ k("div", { children: [
                u && /* @__PURE__ */ p(
                  F,
                  {
                    type: "button",
                    disabled: N,
                    onClick: () => void G(u.action),
                    children: u.label
                  }
                ),
                /* @__PURE__ */ p(F, { primary: !0, type: "submit", disabled: N, children: N ? y("common.saving") : s })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function lh({
  editor: t,
  ...e
}) {
  switch (t.kind) {
    case "new":
      return /* @__PURE__ */ p(
        dh,
        {
          ...e,
          date: t.seed.date,
          initialTimes: t.seed.times
        }
      );
    case "proposal":
      return /* @__PURE__ */ p(uh, { ...e, item: t.item });
    case "edit":
      return /* @__PURE__ */ p(hh, { ...e, item: t.item });
  }
}
function $a(t, e, n) {
  const r = e.find((o) => o.id === t.connectionId);
  return t.connectionId === "crew" ? n : bl(r == null ? void 0 : r.confirmation, r == null ? void 0 : r.provider);
}
function dh(t) {
  const e = mn(), { name: n } = fn(), [r, o] = Y(t.defaultDestination), [i] = Y(() => crypto.randomUUID());
  return /* @__PURE__ */ p(
    Ra,
    {
      ...t,
      heading: y("common.addEvent"),
      label: y("common.newEvent"),
      submitLabel: $a(r, t.connections, y("common.save")),
      targetChanged: Tt(r) !== Tt(t.defaultDestination),
      onSubmit: async (a) => {
        const s = Xn(
          await e.post(`/api/apps/${n}/calendar/items`, {
            ...a,
            destination: r,
            requestId: i
          })
        );
        await t.onSaved(s.item);
      },
      children: /* @__PURE__ */ p(
        fi,
        {
          connections: t.connections,
          value: r,
          onChange: o
        }
      )
    }
  );
}
function uh(t) {
  const e = mn(), { name: n } = fn(), r = `/api/apps/${n}/calendar/items/${t.item.id}`, [o, i] = Y(t.defaultDestination), [a] = Y(() => crypto.randomUUID()), s = Ee(t.item, "accept"), c = y("common.saveDraftChanges");
  async function l(u) {
    const f = Xn(
      await e.put(r, {
        ...u,
        revision: t.item.revision
      })
    );
    await t.onSaved(f.item);
  }
  async function d(u) {
    const f = Xn(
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
    Ra,
    {
      ...t,
      heading: y("common.reviewSuggestion"),
      label: y("common.draftForReview"),
      submitLabel: s ? $a(o, t.connections, y("common.saveAsEvent")) : c,
      targetChanged: s && Tt(o) !== Tt(t.defaultDestination),
      secondary: s ? { label: c, action: l } : void 0,
      onSubmit: s ? d : l,
      children: s && /* @__PURE__ */ p(
        fi,
        {
          connections: t.connections,
          value: o,
          onChange: i
        }
      )
    }
  );
}
function hh(t) {
  const e = mn(), { name: n } = fn(), [r, o] = Y(t.item.destination), i = Ee(t.item, "retarget");
  return /* @__PURE__ */ p(
    Ra,
    {
      ...t,
      heading: y("common.editEventDetails"),
      label: i ? y("common.editExternalSaveDetails") : "Crew Calendar",
      submitLabel: i ? $a(r, t.connections, y("common.saveChanges")) : y("common.saveChanges"),
      targetChanged: Tt(r) !== Tt(t.item.destination),
      onSubmit: async (a) => {
        const s = Xn(
          await e.put(`/api/apps/${n}/calendar/items/${t.item.id}`, {
            ...a,
            revision: t.item.revision,
            ...i ? { destination: r } : {}
          })
        );
        await t.onSaved(s.item);
      },
      children: i ? /* @__PURE__ */ p(
        fi,
        {
          connections: t.connections,
          value: r,
          onChange: o
        }
      ) : null
    }
  );
}
function _l({
  item: t,
  timezone: e,
  actionLabel: n,
  disabled: r,
  onAction: o
}) {
  const { label: i, dateTime: a } = du(t.start, e);
  return /* @__PURE__ */ k("div", { className: "cc-list-row", children: [
    /* @__PURE__ */ k("div", { className: "cc-list-content", children: [
      /* @__PURE__ */ p("strong", { children: t.title }),
      /* @__PURE__ */ p("time", { dateTime: a, children: i })
    ] }),
    /* @__PURE__ */ p(
      F,
      {
        "aria-label": [n, t.title, i].join(", "),
        disabled: r,
        onClick: () => o(t),
        children: n
      }
    )
  ] });
}
function mh({
  items: t,
  timezone: e,
  loadFailed: n,
  busy: r,
  onRestore: o
}) {
  if (n && !t.length) return null;
  const i = y("common.restore");
  return /* @__PURE__ */ p("section", { className: "cc-section", children: /* @__PURE__ */ k(_i, { title: y("trash.count", { count: t.length }), children: [
    t.length > 0 && /* @__PURE__ */ p("div", { children: t.map((a) => /* @__PURE__ */ p(
      _l,
      {
        item: a,
        timezone: e,
        actionLabel: i,
        disabled: r || !Ee(a, "restore"),
        onAction: o
      },
      a.id
    )) }),
    !t.length && /* @__PURE__ */ p("p", { children: y("common.noDeletedEvents") })
  ] }) });
}
function fh({
  loading: t,
  records: e,
  timezone: n,
  error: r,
  trashBusy: o,
  onOpenDelivery: i,
  onRestore: a
}) {
  if (t)
    return /* @__PURE__ */ p($o, { label: y("navigation.activity"), children: /* @__PURE__ */ p("p", { role: "status", children: y("common.loadingEvents") }) });
  const s = e.filter(
    (d) => d.status === "confirmed" && d.destination.connectionId !== "crew" && !d.deletedAt
  ), c = e.filter((d) => !!d.deletedAt), l = y("common.saveStatus");
  return /* @__PURE__ */ k($o, { label: y("navigation.activity"), children: [
    r && /* @__PURE__ */ p(Ot, { children: Ue(r) }),
    /* @__PURE__ */ p(co, { title: y("common.externalSaveHistory"), children: /* @__PURE__ */ p("div", { children: s.map((d) => /* @__PURE__ */ p(
      _l,
      {
        item: d,
        timezone: n,
        actionLabel: l,
        onAction: i
      },
      d.id
    )) }) }),
    /* @__PURE__ */ p(
      mh,
      {
        items: c,
        timezone: n,
        loadFailed: !!r,
        busy: o,
        onRestore: a
      }
    )
  ] });
}
const gh = (t) => ({
  item: t,
  busy: !1,
  checking: !1,
  unchangedVerification: !1,
  error: null
});
function Ws(t) {
  var e, n;
  return ((e = t.delivery) == null ? void 0 : e.state) === "unavailable" || (n = t.delivery) == null ? void 0 : n.id;
}
function Ks(t) {
  return !!t && "key" in t && (t.key === "errors.requestFailed" || t.key === "errors.invalidResponse" || t.key === "errors.storageUnavailable");
}
function Gs(t, e) {
  var n, r, o, i, a, s;
  return t.verifiedAt === e.verifiedAt && ((n = t.verification) == null ? void 0 : n.state) === ((r = e.verification) == null ? void 0 : r.state) && ((i = (o = t.verification) == null ? void 0 : o.error) == null ? void 0 : i.code) === ((s = (a = e.verification) == null ? void 0 : a.error) == null ? void 0 : s.code);
}
class ph {
  constructor(e, n, r) {
    Ln(this, "state");
    Ln(this, "commandError", null);
    Ln(this, "recovery", null);
    Ln(this, "ports");
    Ln(this, "publish");
    this.ports = n, this.publish = r, this.state = gh(e);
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
      this.update({ checking: !0, error: Re(f) });
      return;
    }
    const n = this.state.item, r = e.revision !== n.revision || Ws(e) !== Ws(n) || ((a = e.delivery) == null ? void 0 : a.state) !== ((s = n.delivery) == null ? void 0 : s.state), o = this.recovery === "conflict" || this.recovery === "prepare" && e.revision === n.revision && ((c = e.delivery) == null ? void 0 : c.state) === "prepared", i = Ks(this.commandError) && ((l = n.delivery) == null ? void 0 : l.state) === "confirmed" && ((d = e.delivery) == null ? void 0 : d.state) === "confirmed" && n.delivery.id === e.delivery.id && !!e.delivery.verification && !Gs(n.delivery, e.delivery);
    return this.recovery = null, (((u = e.delivery) == null ? void 0 : u.state) === "unavailable" || i || r && !o) && (this.commandError = null), this.update({ item: e, checking: !1, error: this.commandError }), e;
  }
  async recover(e, n) {
    const r = Re(e), o = "key" in r ? r.key : null;
    this.commandError = n === "prepare" && o === "errors.staleEvent" ? oe("delivery.changedBeforeSave") : r, o === "errors.staleEvent" || o === "errors.operationChanged" ? this.recovery = "conflict" : n === "prepare" && Ks(r) && (this.recovery = "prepare"), this.update({ checking: !0 }), await this.read();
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
        this.setCommandError(oe("delivery.changedBeforeSave"));
        return;
      }
      if (!Ee(r, "submit")) return;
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
        this.setCommandError(oe("errors.operationChanged"));
        return;
      }
      if (!Ee(r, "reconcile")) return;
      this.update({ checking: !0 });
      const o = await this.ports.reconcile(r.delivery.id), i = o.item.delivery, a = n.state === "confirmed" && (i == null ? void 0 : i.state) === "confirmed" && n.id === i.id && Gs(n, i);
      this.update({ item: o.item, checking: !1, unchangedVerification: a });
    });
  }
}
function yh({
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
  var te, ce, G;
  const d = de(mn()), { name: u } = fn(), f = `/api/apps/${u}/calendar/items/${t.id}/delivery`, g = de(null), v = de(!1), [b, x] = Y(), [w] = Y(
    () => new ph(
      t,
      {
        read: async () => Xn(
          await d.current.get(`/api/apps/${u}/calendar/items/${t.id}`)
        ).item,
        prepare: async (M) => (await r(), Ti(await d.current.post(f, { revision: M }))),
        execute: async (M) => Ti(await d.current.post(`${f}/${M}/execute`)),
        reconcile: async (M) => Ti(await d.current.post(`${f}/${M}/reconcile`))
      },
      x
    )
  ), {
    item: E,
    busy: C,
    checking: _,
    unchangedVerification: N,
    error: $
  } = b ?? w.state, O = ((te = E.delivery) == null ? void 0 : te.state) === "unavailable" ? null : E.delivery, z = (ce = E.delivery) == null ? void 0 : ce.state, U = O == null ? void 0 : O.verification, J = !!U && U.state !== "confirmed", ee = !C && !_ && !$ && !N, P = !!b && z === "confirmed" && ee && !J;
  Me(() => {
    var M;
    return (M = g.current) == null || M.showModal(), () => {
      var Q;
      return (Q = g.current) == null ? void 0 : Q.close();
    };
  }, []);
  async function H(M) {
    const Q = w.state.item;
    await M(), JSON.stringify(Q) !== JSON.stringify(w.state.item) && await a(w.state.item, Q);
  }
  Me(() => {
    v.current || (v.current = !0, H(() => o ? w.save() : w.refresh()));
  }, []), Me(() => {
    if (!_ && z !== "awaiting_confirmation" && z !== "unknown") return;
    const M = window.setInterval(() => {
      w.state.busy || H(() => w.refresh());
    }, 1500);
    return () => window.clearInterval(M);
  }, [_, z, w]);
  const X = (M) => `${Gn(M, e)} UTC${yl(Yn(M, e), e)}`;
  return /* @__PURE__ */ k(
    "dialog",
    {
      ref: g,
      className: "cc-editor",
      "aria-labelledby": "cc-external-title",
      onCancel: (M) => {
        M.preventDefault(), C || i();
      },
      children: [
        /* @__PURE__ */ k("header", { className: "cc-editor-header", children: [
          /* @__PURE__ */ k("div", { children: [
            /* @__PURE__ */ p(na, { variant: "muted", children: y("common.externalCalendar") }),
            /* @__PURE__ */ p("h2", { id: "cc-external-title", children: y("common.saveStatus") })
          ] }),
          /* @__PURE__ */ p(F, { disabled: C, "aria-label": y("common.closeSaveStatus"), onClick: i, children: "×" })
        ] }),
        /* @__PURE__ */ k("div", { className: "cc-editor-body", children: [
          /* @__PURE__ */ p("h3", { children: E.title }),
          /* @__PURE__ */ k("p", { children: [
            X(E.start),
            " – ",
            E.end ? X(E.end) : ""
          ] }),
          /* @__PURE__ */ p("p", { children: Tl(E, n) }),
          /* @__PURE__ */ k("div", { className: "cc-operation-state", role: "status", children: [
            !z && /* @__PURE__ */ p("p", { children: y("delivery.notSubmitted") }),
            z === "prepared" && /* @__PURE__ */ p("p", { children: y("delivery.reviewHint") }),
            z === "awaiting_confirmation" && /* @__PURE__ */ p("p", { children: Hu(O == null ? void 0 : O.confirmation) }),
            N && /* @__PURE__ */ p("p", { children: y("delivery.noUpdate") }),
            z === "confirmed" && !N && /* @__PURE__ */ p("p", { children: y(P ? "delivery.confirmed" : "delivery.savedPreviously") }),
            P && E.externalRef && nh(E.externalRef, n) && /* @__PURE__ */ p("p", { children: y("delivery.calendarHidden") }),
            z === "cancelled" && /* @__PURE__ */ p("p", { children: y("delivery.cancelled") }),
            z === "failed" && /* @__PURE__ */ p(Ot, { children: O != null && O.error ? Ue(Re(O.error)) : y("delivery.failed") }),
            z === "unknown" && /* @__PURE__ */ p("p", { children: y("delivery.unknown") }),
            ((G = E.delivery) == null ? void 0 : G.state) === "unavailable" && /* @__PURE__ */ p(Ot, { children: Ue(Re(E.delivery.error)) }),
            ee && J && U.state !== "awaiting_confirmation" && /* @__PURE__ */ p(Ot, { children: U.error ? Ue(Re(U.error)) : y("delivery.eventChanged") })
          ] }),
          _ && /* @__PURE__ */ p("p", { role: "status", children: y("delivery.checking") }),
          $ && /* @__PURE__ */ p(Ot, { children: Ue($) }),
          E.notes && /* @__PURE__ */ p("p", { children: E.notes }),
          !_ && (Ee(E, "edit") || Ee(E, "delete")) && /* @__PURE__ */ k("div", { className: "cc-inline-actions", children: [
            Ee(E, "edit") && /* @__PURE__ */ p(F, { disabled: C, onClick: () => s(E), children: y("common.editDetails") }),
            Ee(E, "delete") && /* @__PURE__ */ p(
              F,
              {
                danger: !0,
                disabled: C || c,
                onClick: () => void H(() => w.run(() => l(E))),
                children: y("common.deleteRequest")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ k("footer", { className: "cc-editor-footer", children: [
          /* @__PURE__ */ p(F, { disabled: C, onClick: i, children: y("common.close") }),
          /* @__PURE__ */ k("div", { children: [
            !_ && Ee(E, "submit") && /* @__PURE__ */ p(
              F,
              {
                primary: !0,
                disabled: C,
                onClick: () => void H(() => w.save()),
                children: (O == null ? void 0 : O.state) === "prepared" ? bl(O.confirmation, O.provider) : y("common.continueExternalSave")
              }
            ),
            (_ || Ee(E, "reconcile")) && /* @__PURE__ */ p(
              F,
              {
                disabled: C,
                onClick: () => void H(
                  () => _ ? w.refresh() : w.reconcile(E)
                ),
                children: y(_ ? "common.checkCurrentSaveStatus" : "common.verifySaveResult")
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Ml(t, e, n, r) {
  const o = new Date(hn(t.start)), i = new Date(hn(t.end));
  if (!Number.isFinite(+o) || !Number.isFinite(+i) || i <= o) return [];
  const a = Gn(o, r), s = {
    startDate: t.allDay ? t.startDate : a.slice(0, 10),
    endDate: t.allDay ? le(xe(Kn(t.endDate), -1)) : Gn(i, r).slice(0, 10),
    timeLabels: t.allDay ? void 0 : Ls(+o, +i, r)
  }, c = t.allDay ? ln(t.startDate, e) : ln(a.slice(0, 10), e), l = t.allDay ? Math.min(n.end, ln(t.endDate, e)) : n.end, d = JSON.stringify([
    "event",
    t.connectionId ?? null,
    t.calendarId,
    t.eventId,
    o.getTime()
  ]), u = [];
  for (let f = Math.max(c, n.first); f < l; f++) {
    const g = Rn(le(xe(e, f)), r);
    if (!t.allDay && +i <= g.startMs) break;
    if (g.durationMinutes === 0) continue;
    const v = Math.max(+o, g.startMs), b = Math.min(+i, g.endMs);
    if (!t.allDay && b <= v) continue;
    let x = s.timeLabels;
    if (x && (+o < g.startMs || +i >= g.endMs) && (x = g.clockChanges ? Ls(v, b, r, g.endMs) : {
      start: v === g.startMs ? "00:00" : x.start,
      end: b === g.endMs ? "24:00" : x.end
    }), u.push({
      id: `event:${JSON.stringify([t.connectionId ?? null, t.calendarId, t.eventId, t.start, f])}`,
      occurrenceKey: d,
      day: f,
      title: t.title,
      start: t.allDay ? 0 : (v - g.startMs) / 6e4,
      end: t.allDay ? void 0 : (b - g.startMs) / 6e4,
      timeLabels: x,
      interval: s,
      allDay: t.allDay,
      source: "",
      calendarColor: Oa(t.calendarColor),
      calendarLocation: Na(t.connectionName, {
        title: t.calendarTitle,
        sourceTitle: t.sourceTitle
      }),
      description: t.notes,
      storage: "external",
      itemId: t.itemId,
      providerEvent: t
    }), !t.allDay && +i <= g.endMs) break;
  }
  return u;
}
function vh(t, e, n, r, o, i = []) {
  const a = Rn(le(xe(e, n.first)), r).startMs, s = Rn(le(xe(e, n.end)), r).startMs;
  return t.filter((c) => !c.deletedAt && c.status !== "dismissed").flatMap((c) => {
    var u;
    const l = c.status === "proposed", d = c.destination.connectionId === "crew";
    return (l ? ((u = c.delivery) == null ? void 0 : u.state) === "confirmed" : c.externalRef || d && !o) ? [] : hl(c, a, s) ? Ml(
      {
        eventId: c.id,
        calendarId: l ? "drafts" : "default",
        title: c.title,
        start: c.start,
        end: Ta(c),
        allDay: !1,
        startDate: "",
        endDate: "",
        timezone: c.timezone,
        calendarTitle: l ? y("common.draft") : "Crew Calendar",
        sourceTitle: "Crew",
        notes: c.notes || (l ? c.reason : ""),
        recurring: !1
      },
      e,
      n,
      r
    ).map((f) => {
      var g;
      return {
        ...f,
        id: `draft:${c.id}@${f.day}`,
        occurrenceKey: JSON.stringify(["draft", c.id]),
        storage: l ? "draft" : d ? "local" : "pending",
        itemId: c.id,
        providerEvent: void 0,
        source: l && c.source === "proactive" ? y("common.crewSuggestion") : "",
        calendarLocation: l ? void 0 : Tl(c, i),
        calendarColor: l ? f.calendarColor : rh(c, i),
        deliveryState: l || d ? void 0 : ((g = c.delivery) == null ? void 0 : g.state) ?? "unsubmitted"
      };
    }) : [];
  });
}
function wh(t, e) {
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
function bh(t) {
  switch (t) {
    case "ok":
      return null;
    case "not_run":
      return { text: y("suggestions.registered"), failure: !1 };
    case "timeout":
      return { text: y("suggestions.runTimeout"), failure: !0 };
    case "blocked":
      return { text: y("suggestions.runBlocked"), failure: !0 };
    case "error":
      return { text: y("suggestions.runFailed"), failure: !0 };
    default:
      return { text: y("suggestions.runUnknown"), failure: !1 };
  }
}
function xh() {
  const t = mn(), e = de(t);
  e.current = t;
  const { name: n } = fn(), [r, o] = Y(), [i, a] = Y(!1), [s, c] = Y(null), [l, d] = Y(""), [u, f] = Y(!1), g = de(!0), v = `/api/apps/${n}/settings`, b = dt(async () => {
    a(!0), c(null);
    try {
      const $ = js(await e.current.get(v));
      g.current && o($);
    } catch {
      g.current && c(oe("suggestions.loadError"));
    } finally {
      g.current && a(!1);
    }
  }, [v]);
  Me(() => (g.current = !0, b(), () => {
    g.current = !1;
  }), [b]);
  async function x($) {
    a(!0), c(null);
    try {
      const O = js(await e.current.put(v, $));
      g.current && (o(O), d(""));
    } catch {
      g.current && c(oe("suggestions.saveError"));
    } finally {
      g.current && a(!1);
    }
  }
  const w = r == null ? void 0 : r.settings.suggestionsEnabled, E = (r == null ? void 0 : r.hook.status) === "ready", C = (r == null ? void 0 : r.settings.sessionKeys) ?? [], _ = E && C.length > 0, N = bh(r == null ? void 0 : r.hook.executionStatus);
  return /* @__PURE__ */ k(
    co,
    {
      title: y("common.eventSuggestionsInConversations"),
      actions: /* @__PURE__ */ p(F, { disabled: i, onClick: () => void b(), children: y("common.refreshSettings") }),
      children: [
        /* @__PURE__ */ p(
          qa,
          {
            action: /* @__PURE__ */ k("div", { className: "cc-proposal-toggle", children: [
              /* @__PURE__ */ p("span", { children: r ? i ? y("common.savingStatus") : w ? "ON" : "OFF" : y("common.checking") }),
              /* @__PURE__ */ p(
                Wl,
                {
                  checked: w ?? !1,
                  label: y("common.eventSuggestionsInConversations"),
                  disabled: i || !r || !w && !_,
                  onChange: ($) => void x({ suggestionsEnabled: $ })
                }
              )
            ] }),
            children: /* @__PURE__ */ k("p", { className: "cc-page-section-note", children: [
              y("suggestions.description"),
              /* @__PURE__ */ p("br", {}),
              y("suggestions.reviewHint")
            ] })
          }
        ),
        /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("suggestions.activationHint") }),
        s && /* @__PURE__ */ p(Ot, { children: Ue(s) }),
        r && !E && /* @__PURE__ */ p("p", { role: "status", className: "cc-page-section-note", children: r.hook.status === "blocked" ? y("suggestions.policyBlocked") : y("suggestions.setupRequired") }),
        E && N && (N.failure ? /* @__PURE__ */ p(Ot, { children: N.text }) : /* @__PURE__ */ p("p", { className: "cc-page-section-note", role: "status", children: N.text })),
        /* @__PURE__ */ k(_i, { title: y("suggestions.conversationCount", { count: C.length }), children: [
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("suggestions.scopeHint") }),
          C.map(($) => {
            var O;
            return /* @__PURE__ */ p(
              qa,
              {
                action: /* @__PURE__ */ p(
                  F,
                  {
                    disabled: i,
                    onClick: () => void x({
                      sessionKeys: C.filter((z) => z !== $),
                      ...C.length === 1 ? { suggestionsEnabled: !1 } : {}
                    }),
                    children: y("common.remove")
                  }
                ),
                children: /* @__PURE__ */ p("span", { children: ((O = r == null ? void 0 : r.chats.find((z) => z.sessionKey === $)) == null ? void 0 : O.title) ?? y("common.closedConversation") })
              },
              $
            );
          }),
          /* @__PURE__ */ p(
            Bs,
            {
              field: /* @__PURE__ */ k(
                hi,
                {
                  "aria-label": y("common.conversationForSuggestions"),
                  value: l,
                  disabled: i || !r,
                  onChange: ($) => d($.target.value),
                  children: [
                    /* @__PURE__ */ p("option", { value: "", children: y("common.chooseAConversation") }),
                    r == null ? void 0 : r.chats.filter(($) => !C.includes($.sessionKey)).map(($) => /* @__PURE__ */ p("option", { value: $.sessionKey, children: $.title }, $.sessionKey))
                  ]
                }
              ),
              action: /* @__PURE__ */ p(
                F,
                {
                  disabled: i || !l,
                  onClick: () => void x({ sessionKeys: [...C, l] }),
                  children: y("common.add")
                }
              )
            }
          )
        ] }),
        (r == null ? void 0 : r.hook.command) && !E && /* @__PURE__ */ k(_i, { title: y("common.connectSuggestions"), children: [
          /* @__PURE__ */ p("p", { className: "cc-page-section-note", children: y("suggestions.setupInstructions") }),
          /* @__PURE__ */ p("pre", { className: "cc-hook-command", children: r.hook.command })
        ] }),
        /* @__PURE__ */ p(F, { "aria-expanded": u, onClick: () => f(($) => !$), children: y(u ? "suggestions.hideExample" : "suggestions.showExample") }),
        u && /* @__PURE__ */ p("div", { className: "cc-proposal-example", children: /* @__PURE__ */ k("blockquote", { children: [
          y("suggestions.exampleUser"),
          /* @__PURE__ */ p("br", {}),
          y("suggestions.exampleAssistant")
        ] }) })
      ]
    }
  );
}
const Nl = '.cc-calendar{--spacing: 4px;--cc-detail-width: 340px;--cc-space-page: calc(var(--spacing) * 4);--cc-space-field: calc(var(--spacing) * 4)}@media(min-width:48rem){.cc-calendar{--cc-space-page: calc(var(--spacing) * 6)}}.cc-calendar{display:flex;flex:1;flex-direction:column;min-height:0;color:var(--text);font-family:var(--font-body);font-size:var(--text-sm);container-type:inline-size;container-name:calendar}.cc-calendar *{box-sizing:border-box}.cc-calendar svg{flex-shrink:0}.cc-calendar [hidden]{display:none}.cc-inline-actions{display:flex;gap:8px;flex-wrap:wrap}.cc-field{display:flex;flex-direction:column;gap:8px;font-size:var(--text-xs);font-weight:500;min-width:0;margin:0}.cc-field small{color:var(--muted);font-size:var(--text-xs);font-weight:400;line-height:1.7}.cc-field-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:var(--cc-space-field)}.cc-field>input{width:100%;flex:none}.cc-native-control{box-sizing:border-box;min-width:0;width:100%;padding:calc(var(--spacing) * 2) calc(var(--spacing) * 3);border:1px solid var(--border);border-radius:var(--radius-md);background:var(--bg-elevated);color:var(--text);font-family:var(--font-body);font-size:var(--text-sm);line-height:var(--leading-normal)}.cc-native-control:disabled{opacity:.4;cursor:not-allowed}textarea.cc-native-control{resize:vertical}.cc-checkbox{display:flex;align-items:center;gap:calc(var(--spacing) * 2);padding:calc(var(--spacing) * 1.5) 0;margin:0;cursor:pointer;font-size:var(--text-sm)}.cc-checkbox input{accent-color:var(--accent)}.cc-route-panel{display:flex;flex:1;min-height:0;overflow:hidden auto}.cc-feedback{--cc-feedback-color: var(--accent);--cc-feedback-background: var(--accent-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px var(--cc-space-page);background:var(--cc-feedback-background);color:var(--cc-feedback-color);font-size:var(--text-xs);flex-wrap:wrap}.cc-feedback>div{display:flex;gap:6px}@container calendar (max-width: 600px){.cc-feedback{padding-block:10px}}.cc-feedback--error{--cc-feedback-color: var(--danger);--cc-feedback-background: var(--danger-subtle);border-inline-start:3px solid var(--danger)}.cc-work-nav{display:flex;gap:4px;padding:0 var(--cc-space-page) 12px;flex-wrap:wrap}.cc-calendar-dot{display:inline-block;width:9px;height:9px;margin-right:7px;border-radius:50%;background:var(--accent)}.cc-app-header{position:relative;z-index:20;flex-shrink:0}.cc-app-title{font:inherit;margin:0}.cc-workspace-page{flex:1;min-width:0;min-height:0;width:100%;overflow-y:auto;padding:calc(var(--spacing) * 4) var(--cc-space-page) calc(var(--spacing) * 6)}.cc-workspace-page>.cc-inline-error{margin-block-end:calc(var(--spacing) * 3)}.cc-page-heading{margin:0 0 calc(var(--spacing) * 4)}.cc-page-heading h2{font-size:var(--text-lg);font-weight:600;letter-spacing:var(--tracking-tight);margin:0}.cc-page-section-note{font-size:var(--text-xs);color:var(--muted);line-height:1.7;margin:0}@container calendar (max-width: 760px){.cc-workspace-page{padding-bottom:calc(var(--spacing) * 4)}}.cc-list-row{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:14px 0;border-top:1px solid var(--border)}.cc-list-content{display:grid;gap:4px;min-width:0;font-size:var(--text-xs)}.cc-list-row strong{min-width:0;overflow-wrap:anywhere;font-size:var(--text-sm);font-weight:500}.cc-list-row small{color:var(--muted);font-size:var(--text-xs);overflow-wrap:anywhere}.cc-section+.cc-section{margin-block-start:calc(var(--spacing) * 6);padding-block-start:calc(var(--spacing) * 6);border-block-start:1px solid var(--border)}.cc-section{container:section / inline-size}.cc-section-header{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--spacing) * 4);min-block-size:calc(var(--spacing) * 8);margin-block-end:calc(var(--spacing) * 3)}.cc-section-header h3{min-inline-size:0;margin:0;font-size:var(--text-base);font-weight:600}.cc-section-actions{display:flex;flex-wrap:wrap;gap:calc(var(--spacing) * 2)}.cc-section-body,.cc-disclosure-body{display:grid;gap:calc(var(--spacing) * 3)}.cc-section-body>p,.cc-disclosure-body>p{margin:0}.cc-section-body>button{justify-self:start}.cc-disclosure{min-inline-size:0}.cc-disclosure>summary{cursor:pointer;font-size:var(--text-sm);font-weight:600;padding-block:calc(var(--spacing) * 1.5)}.cc-disclosure-body{padding-block-start:calc(var(--spacing) * 3)}@container section (max-width: 540px){.cc-section-header{align-items:flex-start;flex-direction:column;gap:calc(var(--spacing) * 2)}}.cc-control-cell{display:grid;grid-template-rows:minmax(0,1fr);align-items:stretch;block-size:calc(var(--spacing) * 10);min-inline-size:0;flex-shrink:0}.cc-control-row{display:flex;align-items:center;gap:calc(var(--spacing) * 2);min-inline-size:0}.cc-control-field{flex:1;min-inline-size:0}.cc-control-meta{flex-shrink:0;white-space:nowrap;color:var(--muted);font-size:var(--text-xs)}.cc-inline-error{margin:0;color:var(--danger);font-size:var(--text-xs);line-height:1.7}.cc-popover{position:relative}.cc-popover-panel{position:absolute;top:calc(100% + var(--spacing) * 2);z-index:25;inline-size:min(300px,calc(100vw - var(--spacing) * 8));padding:calc(var(--spacing) * 4);background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg)}.cc-popover-start{inset-inline-start:0}.cc-popover-end{inset-inline-end:0}.cc-popover-panel h3{margin:0 0 calc(var(--spacing) * 3);font-size:var(--text-sm);font-weight:600}.cc-popover-panel form{display:grid;gap:calc(var(--spacing) * 3)}.cc-content{padding:0 var(--cc-space-page) 12px;min-height:0;flex:1;display:flex;flex-direction:column;overflow:visible}.cc-workspace{position:relative;display:flex;min-height:160px;flex:1;align-items:stretch;gap:16px}.cc-main{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0}.cc-empty{display:flex;align-items:center;justify-content:safe center;flex-direction:column;text-align:center;min-height:0;overflow-y:auto;padding:35px;flex:1;border-top:1px solid var(--border)}.cc-empty-icon{color:var(--accent);background:var(--accent-subtle);padding:17px;border-radius:var(--radius-xl)}.cc-empty h3{margin:24px 0 12px;font-size:var(--text-xl);font-weight:600;letter-spacing:-.025em}.cc-empty p{max-width:340px;color:var(--muted);font-size:var(--text-sm);line-height:1.8;margin:0 0 24px}.cc-search-row{margin-bottom:10px}.cc-state-panel{display:flex;align-items:center;justify-content:safe center;flex-direction:column;text-align:center;min-height:0;overflow-y:auto;padding:28px;flex:1}.cc-state-panel h3{font-size:var(--text-xl);font-weight:500;margin:10px 0}.cc-state-panel p{font-size:var(--text-sm);color:var(--muted);line-height:1.8;margin:8px 0 20px}.cc-empty>button+button{margin-top:10px}@container calendar (max-width: 760px){.cc-content{padding-bottom:10px;overflow:visible}.cc-empty{padding:30px 15px}.cc-empty h3{font-size:var(--text-lg)}}.cc-toolbar{display:flex;flex-shrink:0;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;min-height:44px;margin-bottom:8px;padding:2px 0;position:relative;z-index:10}.cc-date-nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.cc-toolbar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}@container calendar (max-width: 760px){.cc-toolbar .cc-popover{position:static}.cc-toolbar{gap:9px}.cc-toolbar-actions{margin-left:auto}}.cc-date-trigger{display:inline-flex;align-items:center;gap:calc(var(--spacing) * 2);border:0;background:transparent;color:inherit;font:inherit;font-size:var(--text-lg);font-weight:600;letter-spacing:var(--tracking-tight);cursor:pointer;padding:calc(var(--spacing) * 1.5);border-radius:var(--radius-md)}@container calendar (max-width: 760px){.cc-date-trigger{font-size:var(--text-sm)}}.cc-event-button:hover{background:var(--accent-subtle)}.cc-event-button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--accent)}.cc-event-status{flex-shrink:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:var(--radius-sm);padding:0 3px;background:var(--bg-elevated);color:var(--text);font-size:var(--text-xs);font-weight:500}.cc-grid-head{position:sticky;top:0;z-index:6;height:60px;background:var(--bg);display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding-right:0}.cc-all-day{position:sticky;top:60px;z-index:6;background:var(--bg);display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));grid-template-rows:minmax(0,1fr);border-bottom:1px solid var(--border);min-height:29px;max-height:35%;padding-right:0}.cc-grid-corner{align-self:center;text-align:center;font-size:var(--text-xs);font-variant-numeric:tabular-nums;color:var(--accent)}.cc-day-heading{border:0;background:transparent;cursor:pointer;font:inherit;display:flex;gap:2px;flex-direction:column;align-items:center;padding:6px 3px;color:var(--muted);font-size:var(--text-xs);height:58px}.cc-date-number{font-size:var(--text-lg);font-weight:500;color:var(--text)}.cc-all-day>span{align-self:center;padding-left:8px;font-size:var(--text-xs);color:var(--muted)}.cc-all-day>div{overflow-y:auto;padding:3px 4px;border-left:1px solid var(--border)}.cc-all-day-event{font-size:var(--text-xs);display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 6px;background:color-mix(in srgb,var(--cc-calendar-color) 9%,var(--bg));border:0;text-align:left}.cc-time-scroll{overflow-y:scroll;scrollbar-width:thin;scrollbar-color:var(--border) transparent;max-height:none;flex:1;scrollbar-gutter:stable}.cc-time-grid{display:grid;grid-template-columns:54px repeat(var(--cc-day-columns),minmax(0,1fr));height:var(--cc-day-height)}.cc-hour-labels{position:relative}.cc-hour-labels>span{position:absolute;right:10px;transform:translateY(-50%);font-size:var(--text-xs);font-variant-numeric:tabular-nums;color:var(--muted)}.cc-hour-labels>span:first-child{transform:none}.cc-day-column{position:relative;border-left:1px solid var(--border);background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--cc-hour-height) - 1px),var(--border) calc(var(--cc-hour-height) - 1px),var(--border) var(--cc-hour-height))}.cc-weekend{background-color:color-mix(in srgb,var(--muted) 3%,var(--bg))}.cc-item{position:absolute;display:flex;flex-direction:column;justify-content:flex-start;text-align:left;white-space:normal;align-items:stretch;border-radius:5px;font-size:var(--text-sm);line-height:1.35;padding:6px 7px;color:var(--text);min-width:0;z-index:2;-webkit-appearance:none;-moz-appearance:none;appearance:none;font-family:inherit;font-weight:400;cursor:pointer}.cc-item-title{display:flex;gap:4px;align-items:flex-start;font-weight:600}.cc-item-title svg{flex-shrink:0;margin-top:1px}.cc-item-title>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cc-item-meta{display:flex;gap:4px;align-items:center;margin-top:3px}.cc-item-time{display:block;font-size:var(--text-xs);color:var(--muted);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cc-item-meta .cc-event-status{flex-shrink:1;min-width:0}.cc-item-meta .cc-event-status+.cc-item-time{min-width:min(5ch,100%);text-overflow:clip}.cc-item-event{--cc-lane-gap: min(4px, calc(var(--cc-lane-width) / 8));padding-left:min(10px,calc(var(--cc-lane-width) / 4));padding-right:min(7px,calc(var(--cc-lane-width) / 8));border:0;background:color-mix(in srgb,var(--cc-calendar-color) 9%,var(--bg));overflow:hidden}.cc-item-event-short{padding-block:4px;padding-left:min(7px,calc(var(--cc-lane-width) / 8));background:var(--bg)}.cc-item-event:before{content:"";position:absolute;top:0;left:0;width:3px;height:100%;border-radius:var(--radius-sm);background:var(--cc-calendar-color)}.cc-item-event-short:before{height:var(--cc-span)}.cc-now-line{position:absolute;left:0;right:0;height:1px;background:var(--accent);z-index:1;pointer-events:none}.cc-now-line:before{content:"";position:absolute;left:-3px;top:-3px;width:7px;height:7px;background:var(--accent);border-radius:50%}.cc-time-axis-note{margin:6px 0;color:var(--muted);font-size:var(--text-xs)}.cc-day-clock{position:absolute;width:max-content;text-align:right;right:3px;transform:translateY(-100%);font-size:var(--text-xs);line-height:12px;color:var(--muted);pointer-events:none}.cc-day-clock:first-child{transform:none}.cc-day-clock>span{display:block;white-space:nowrap}.cc-day-clock>.cc-long-offset{font-size:min(1em,15px)}.cc-month-view{height:100%;overflow:auto}.cc-month-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));position:sticky;top:0;z-index:1;background:var(--bg);text-align:center;font-size:var(--text-xs);color:var(--muted);padding:10px 0;border-bottom:1px solid var(--border)}.cc-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));min-height:calc(100% - 38px);grid-template-rows:repeat(6,minmax(100px,1fr))}.cc-month-cell{position:relative;min-width:0;padding:5px;border-right:1px solid var(--border);border-bottom:1px solid var(--border)}.cc-month-cell:nth-child(7n){border-right:0}.cc-month-day{display:block;width:27px;height:27px;border:0;background:transparent;color:inherit;border-radius:50%;font-size:var(--text-xs);cursor:pointer;margin-bottom:3px;padding:0}.cc-outside-month .cc-month-day{color:var(--muted)}.cc-outside-month{background:color-mix(in srgb,var(--border) 15%,transparent)}.cc-month-item{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 4px;align-items:center;text-align:left;padding:4px;margin-bottom:3px;border:0;border-left:2px solid var(--cc-calendar-color);border-radius:var(--radius-sm);color:inherit;background:color-mix(in srgb,var(--cc-calendar-color) 7%,transparent);font:inherit;font-size:var(--text-xs);cursor:pointer}.cc-month-item-offset{grid-template-columns:minmax(0,1fr)}.cc-month-item .cc-event-status{grid-column:1 / -1;justify-self:start}.cc-month-item>span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cc-month-item-time{flex-shrink:0;color:var(--muted);font-size:var(--text-xs)}.cc-month-item-time>span{white-space:nowrap}.cc-month-more{border:0;background:transparent;color:var(--muted);font-size:var(--text-xs);padding:3px;cursor:pointer}@container calendar (max-width: 760px){.cc-month-cell{padding:3px}.cc-month-item-time{display:none}.cc-month-item>span:last-child{grid-column:1 / -1}}.cc-month-add{position:absolute;top:6px;right:6px;border:0;padding:4px;border-radius:var(--radius-sm);color:var(--muted);background:transparent;cursor:pointer}.cc-month-add:hover{background:var(--accent-subtle);color:var(--text)}.cc-year-view{height:100%;overflow:auto;padding:18px}.cc-year-note{font-size:var(--text-xs);color:var(--muted);margin:0 0 18px}.cc-year-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.cc-year-month{border:1px solid transparent;border-radius:var(--radius-lg);background:transparent;color:inherit;text-align:left;padding:10px;cursor:pointer;font:inherit}.cc-year-month:hover{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 4%,transparent)}.cc-year-month:focus-visible{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 4%,transparent)}.cc-year-month-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.cc-year-month-heading strong{font-size:var(--text-sm)}.cc-year-month-heading small{color:var(--muted);font-size:var(--text-xs)}.cc-mini-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center;gap:1px 0}.cc-mini-grid>span{min-height:18px;line-height:18px;position:relative;font-size:var(--text-xs)}.cc-mini-weekday{color:var(--muted)}.cc-occupied-day:after{content:"";position:absolute;bottom:0;left:calc(50% - 1.5px);width:3px;height:3px;border-radius:50%;background:var(--accent)}@container calendar (max-width: 900px){.cc-year-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}}@container calendar (max-width: 760px){.cc-year-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cc-year-view{padding:10px}}.cc-agenda{width:100%;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent;scrollbar-gutter:stable;max-height:none;flex:1}.cc-agenda section{margin-bottom:25px}.cc-agenda h3{display:flex;align-items:center;gap:8px;font-size:var(--text-sm);font-weight:600;padding:14px 2px 11px;margin:0;border-bottom:1px solid var(--border)}.cc-agenda h3>span{font-size:var(--text-xs);color:var(--muted);font-weight:400}.cc-agenda-item{display:grid;grid-template-columns:112px minmax(0,1fr) auto;align-items:center;background:transparent;color:var(--text);font:inherit;cursor:pointer;width:100%;text-align:left;border:0;border-bottom:1px solid var(--border);border-radius:0;padding:12px 8px;gap:4px 16px}.cc-agenda-time{width:auto;flex-shrink:0;font-size:var(--text-xs);color:var(--muted);font-variant-numeric:tabular-nums}.cc-agenda-title{display:flex;align-items:center;gap:8px;flex:1;min-width:0;font-size:var(--text-sm);overflow-wrap:anywhere}.cc-agenda-source,.cc-agenda-delivery{grid-column:2;font-size:var(--text-xs)}.cc-agenda-month{font-size:var(--text-sm);font-weight:600;margin:18px 0 4px;color:var(--muted)}.cc-agenda-month:first-child{margin-top:0}.cc-agenda-source{grid-row:2;color:var(--muted)}.cc-agenda-delivery{color:var(--accent)}.cc-agenda-item>svg{grid-column:3;grid-row:1}@container calendar (max-width: 760px){.cc-agenda-item{grid-template-columns:1fr auto;gap:6px}.cc-agenda-time,.cc-agenda-title{grid-column:1}.cc-agenda-source,.cc-agenda-delivery{grid-column:1;grid-row:auto}.cc-agenda-item>svg{grid-column:2}}.cc-detail{width:var(--cc-detail-width);flex:0 0 var(--cc-detail-width);background:var(--card);border-left:1px solid var(--border);padding:18px 20px;overflow-y:auto;max-height:none}.cc-detail-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.cc-kind-label{display:flex;align-items:center;gap:6px;font-size:var(--text-xs);color:var(--accent)}.cc-detail h2{font-size:var(--text-xl);letter-spacing:-.03em;line-height:1.4;font-weight:600;margin:12px 0 18px;overflow-wrap:anywhere}.cc-detail h2:focus{outline:none}.cc-description{font-size:var(--text-sm);color:var(--muted);line-height:1.8;margin:17px 0 22px}.cc-detail dl{display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px 12px;font-size:var(--text-sm);padding:16px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);margin:0}.cc-detail dt{color:var(--muted);display:flex;gap:6px;align-items:center}.cc-detail dd{margin:0;overflow-wrap:anywhere}.cc-detail-bottom{padding-top:16px;margin:24px 0 0;border-top:1px solid var(--border);font-size:var(--text-xs);color:var(--muted)}.cc-detail-overlay .cc-detail{position:absolute;z-index:8;right:0;top:0;bottom:0;width:min(var(--cc-detail-width),100%);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg)}@container calendar (max-width: 760px){.cc-detail-overlay .cc-detail{width:100%}}.cc-detail .cc-inline-actions{margin-top:18px}.cc-date-badge{display:inline-grid;place-items:center;justify-self:center;flex-shrink:0;position:relative;width:27px;height:27px;border-radius:50%}.cc-date-badge-mini{width:18px;height:18px}.cc-date-badge.cc-date-badge-today{background:var(--accent);color:var(--accent-fg)}.cc-editor{container:editor / inline-size;padding:0;position:fixed;inset:0 0 0 auto;margin:0;width:min(460px,100vw);height:100dvh;max-height:100dvh;max-width:100vw;border:0;border-left:1px solid var(--border);background:var(--card);color:var(--text);box-shadow:var(--shadow-lg);overflow:hidden}.cc-editor[open]{display:flex;flex-direction:column}.cc-editor::backdrop{background:color-mix(in srgb,var(--bg) 60%,transparent);-webkit-backdrop-filter:blur(var(--blur-md));backdrop-filter:blur(var(--blur-md))}.cc-editor form{display:flex;flex-direction:column;min-height:0;margin:0;height:100%}.cc-editor-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(var(--spacing) * 6);border-bottom:1px solid var(--border);flex-shrink:0}.cc-editor-header h2{display:flex;gap:8px;align-items:center;font-size:var(--text-xl);font-weight:600;margin:12px 0 0}.cc-editor-body{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:var(--cc-space-field);padding:calc(var(--spacing) * 6);flex:1;overflow-y:auto;min-height:0}.cc-editor-body>h3{font-size:var(--text-base);font-weight:600;margin:0}.cc-editor-body>p{margin:0;overflow-wrap:anywhere}.cc-editor form>:is(.cc-editor-confirm,.cc-inline-error){margin:0 calc(var(--spacing) * 6) calc(var(--spacing) * 2)}.cc-editor-footer{position:static;bottom:0;padding:calc(var(--spacing) * 4) calc(var(--spacing) * 6);border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--card);flex-shrink:0}.cc-editor-footer>div{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}.cc-editor-confirm{border:1px solid var(--border);padding:15px;background:var(--accent-subtle);border-radius:var(--radius-md);font-size:var(--text-sm)}.cc-editor-confirm p{color:var(--muted);font-size:var(--text-xs);line-height:1.7}.cc-operation-state{display:grid;gap:calc(var(--spacing) * 2);padding:12px;border:1px solid var(--border);border-radius:var(--radius-md);font-size:var(--text-sm);line-height:1.6}.cc-operation-state>p{margin:0}@container editor (max-width: 400px){.cc-editor-header,.cc-editor-body{padding:calc(var(--spacing) * 4)}.cc-editor form>:is(.cc-editor-confirm,.cc-inline-error){margin-inline:calc(var(--spacing) * 4)}.cc-editor-footer{padding:calc(var(--spacing) * 4)}}@media(max-height:400px){.cc-editor form>:is(.cc-editor-header,.cc-editor-body,.cc-editor-footer){padding-block:8px}}.cc-editor-fields{border:0;padding:0;margin:0;min-width:0;display:grid;gap:var(--cc-space-field)}.cc-time-field{display:grid;gap:calc(var(--spacing) * 1.5);min-width:0}.cc-time-choice{display:grid;gap:var(--spacing);margin:0;font-size:var(--text-xs);color:var(--muted)}.cc-calendar-choices{display:grid;gap:var(--spacing)}.cc-connection-group{display:grid;gap:calc(var(--spacing) * 2)}.cc-connection-group>button{justify-self:start}.cc-connection-group+.cc-connection-group{padding-block-start:calc(var(--spacing) * 3);border-block-start:1px solid var(--border)}.cc-connection-group h4{font-size:var(--text-sm);font-weight:500;margin:0}.cc-settings-content{max-inline-size:800px}.cc-settings-row{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--spacing) * 4)}.cc-settings-row-content{min-inline-size:0;overflow-wrap:anywhere}.cc-settings-row-action{flex-shrink:0}.cc-proposal-toggle{display:flex;gap:calc(var(--spacing) * 3);align-items:center;color:var(--muted);font-size:var(--text-xs)}.cc-proposal-example{max-width:560px}.cc-proposal-example blockquote{margin:0;padding-left:12px;border-left:2px solid var(--border);font-size:var(--text-sm);line-height:1.7}.cc-hook-command{font-size:var(--text-xs);white-space:pre-wrap;overflow-wrap:anywhere;padding:12px;background:var(--accent-subtle);border-radius:var(--radius-md)}', Ch = 4e3, Dh = 4;
function Oh() {
  wl();
  const t = de(mn()), { name: e } = fn(), [n, r] = Y(""), [o, i] = Y(null), a = de(0), s = dt(
    async (c) => {
      const l = ++a.current;
      try {
        const { timezone: d } = Vu(
          await t.current.get(`/api/apps/${e}/calendar/timezone`)
        );
        return l === a.current && (r(d), i(null)), d;
      } catch (d) {
        const u = oe("timezone.loadError"), f = d instanceof Error && "status" in d && d.status === 404;
        throw l === a.current && (c && f ? c() : i(u)), new dn(u);
      }
    },
    [e]
  );
  return Me(() => {
    if (n) return;
    let c = 0, l;
    const d = () => {
      l = window.setTimeout(u, Ch);
    }, u = () => {
      window.clearTimeout(l);
      const f = !o && c < Dh;
      c++, s(f ? d : void 0).catch(() => {
      });
    };
    return o ? window.addEventListener("focus", u) : u(), () => {
      a.current++, window.clearTimeout(l), window.removeEventListener("focus", u);
    };
  }, [s, n, o]), n ? /* @__PURE__ */ p(Eh, { timezone: n, refreshTimezone: s }) : /* @__PURE__ */ k("div", { className: "cc-calendar", children: [
    /* @__PURE__ */ p("style", { children: Nl }),
    /* @__PURE__ */ p("p", { role: "status", children: Ue(o) || y("common.loadingCalendar") }),
    o && /* @__PURE__ */ p(F, { onClick: () => void s().catch(() => {
    }), children: y("common.checkAgain") })
  ] });
}
function Eh({
  timezone: t,
  refreshTimezone: e
}) {
  const n = wl(), r = Vo(), o = de(mn()), { name: i } = fn(), { openChat: a } = Zl(), s = `/api/apps/${i}`, [c, l] = Y(() => /* @__PURE__ */ new Date()), [d] = Y(() => Ca(Rs(/* @__PURE__ */ new Date(), t))), [u, f] = Y(() => Rs(/* @__PURE__ */ new Date(), t)), [g, v] = Y("week"), [b, x] = Y("calendar"), [w, E] = Y(
    () => new URLSearchParams(window.location.search).get("view") === "drafts" ? "proposals" : "calendar"
  ), [C, _] = Y(null), [N, $] = Y(), [O, z] = Y(null), [U, J] = Y(null), ee = U == null ? void 0 : U.undo, P = dt(
    (R, se = "info") => {
      J(R ? { notice: R, kind: se } : null);
    },
    []
  ), H = dt(() => {
    J((R) => (R == null ? void 0 : R.kind) === "saved" ? null : R);
  }, []), X = de(!1), [te, ce] = Y(!1), G = ul(u, g, d, b), M = xe(d, G.first), Q = xe(d, G.end), { start: ie, end: je } = Su(
    le(M),
    le(Q),
    t
  ), {
    records: De,
    events: Fe,
    connections: ve,
    connectionsLoading: Xt,
    externalLoading: qe,
    recordError: He,
    eventError: Le,
    connectionError: St,
    recordsLoading: yn,
    refreshing: vn,
    preferences: Ce,
    preferenceError: wn,
    preferencesLoading: L,
    loadRecords: V,
    loadConnection: ae,
    savePreferences: Qt,
    recordChanged: S,
    deliveryChanged: Se,
    refreshTimezone: tr,
    refresh: gi
  } = th(ie, je, e, P);
  Me(() => {
    const R = window.setInterval(() => l(/* @__PURE__ */ new Date()), 6e4);
    return () => window.clearInterval(R);
  }, []);
  const pi = (Ce == null ? void 0 : Ce.showCrew) ?? !1;
  Wr(H, [
    H,
    w,
    g,
    b,
    ie,
    je,
    pi,
    n,
    t
  ]);
  const Ia = No(
    () => vh(De, d, G, t, pi, ve),
    [
      De,
      d,
      G.first,
      G.end,
      t,
      pi,
      ve,
      n
    ]
  ), La = No(
    () => Fe.flatMap((R) => Ml(R, d, G, t)),
    [Fe, d, G.first, G.end, t, n]
  ), Sa = No(
    () => wh(Ia, La),
    [Ia, La]
  ), Ol = Math.floor(ln(le(u), d) / 7), Rl = Gn(c, t), $l = {
    day: ln(Rl.slice(0, 10), d),
    instant: c.toISOString()
  };
  function Pa(R = { date: u }) {
    Ce && (H(), _({ key: crypto.randomUUID(), kind: "new", seed: R }));
  }
  function yi(R) {
    if (!Ee(R, "edit")) {
      To(R);
      return;
    }
    Ee(R, "accept") && !Ce || (H(), _({
      key: crypto.randomUUID(),
      kind: R.status === "proposed" ? "proposal" : "edit",
      item: R
    }));
  }
  function To(R, se = !1) {
    H(), _({
      key: crypto.randomUUID(),
      item: R,
      kind: "delivery",
      startImmediately: se
    });
  }
  function Il(R) {
    const { displayDate: se } = $s(R.start, t);
    f(se), E("calendar"), $({
      id: `draft:${R.id}@${ln(le(se), d)}`,
      serial: Date.now()
    }), yi(R);
  }
  async function Ll(R) {
    R.status === "confirmed" && R.destination.connectionId !== "crew" ? To(R, !0) : (_(null), R.status === "confirmed" && !R.deletedAt && !R.externalRef && z({ id: R.id, revision: R.revision })), await S(R);
  }
  function Sl(R) {
    if (!O) return;
    z(null);
    const se = De.find((lt) => lt.id === O.id);
    if (!se || se.revision !== O.revision) return;
    const we = (lt) => {
      const { localDate: Nr, displayDate: bn } = $s(se.start, t), ja = ft(Nr, { dateStyle: "long" });
      return Nr.equals(bn) ? oe(lt, { date: ja }) : oe("calendar.savedOnDifferentDay", {
        date: ja,
        displayDate: ft(bn, { dateStyle: "long" })
      });
    };
    let Ze = R;
    w !== "calendar" ? Ze = we("calendar.savedOnDate") : (Ce == null ? void 0 : Ce.showCrew) === !1 ? Ze = oe("calendar.savedCrewHidden") : hl(se, Date.parse(ie), Date.parse(je)) || (Ze = we("calendar.savedOutsideRange")), Ze && J(
      (lt) => lt != null && lt.undo || (lt == null ? void 0 : lt.kind) === "error" ? lt : { notice: Ze, kind: "saved" }
    );
  }
  async function vi(R, se) {
    if (!X.current) {
      X.current = !0, ce(!0);
      try {
        const we = Xn(
          await o.current.post(`${s}/calendar/items/${R.id}/${se}`, {
            revision: R.revision
          })
        );
        se === "delete" ? (J({
          notice: oe("common.eventDeleted"),
          kind: "info",
          undo: we.item
        }), _((Ze) => (Ze == null ? void 0 : Ze.key) === (C == null ? void 0 : C.key) ? null : Ze)) : P(oe("common.eventRestored")), await S(we.item);
      } finally {
        X.current = !1, ce(!1);
      }
    }
  }
  function Ya(R) {
    vi(R, "restore").catch(
      (se) => P(Re(se), "error")
    );
  }
  function za(R) {
    R != null && R.startsWith("dashboard:") && a({ slotKey: R.slice(10) });
  }
  async function Pl(R) {
    try {
      const se = Xn(
        await o.current.post(`${s}/calendar/items/${R.id}/dismiss`, {
          revision: R.revision
        })
      );
      await S(se.item);
    } catch (se) {
      P(Re(se), "error");
    }
  }
  function Yl(R) {
    var lt, Nr;
    const se = Sa.find((bn) => bn.id === R);
    if (!se) return null;
    const we = De.find((bn) => bn.id === se.itemId), Ze = (we == null ? void 0 : we.origin.sessionKey) || ((Nr = (lt = se.providerEvent) == null ? void 0 : lt.origin) == null ? void 0 : Nr.sessionKey);
    return /* @__PURE__ */ k("div", { className: "cc-inline-actions", children: [
      (Ze == null ? void 0 : Ze.startsWith("dashboard:")) && /* @__PURE__ */ p(F, { onClick: () => za(Ze), children: y("common.returnToConversation") }),
      se.storage !== "external" && we && Ee(we, "edit") && /* @__PURE__ */ p(
        F,
        {
          disabled: Ee(we, "accept") && !Ce,
          onClick: () => yi(we),
          children: Ee(we, "accept") ? y("common.reviewAndSave") : y("common.edit")
        }
      ),
      (we == null ? void 0 : we.status) === "confirmed" && we.destination.connectionId !== "crew" && /* @__PURE__ */ p(F, { onClick: () => To(we), children: y("common.externalSaveStatus") }),
      se.storage !== "external" && we && Ee(we, "delete") && /* @__PURE__ */ p(
        F,
        {
          danger: !0,
          disabled: te,
          onClick: () => void vi(we, "delete").catch(
            (bn) => P(Re(bn), "error")
          ),
          children: y("common.delete")
        }
      )
    ] });
  }
  function Ua(...R) {
    const se = Wu(...R);
    return se ? /* @__PURE__ */ k("div", { className: "cc-feedback cc-feedback--error", role: "alert", children: [
      /* @__PURE__ */ p(Ns, { size: 16, "aria-hidden": "true" }),
      se,
      /* @__PURE__ */ p(F, { disabled: vn, onClick: gi, children: y("common.checkAgain") })
    ] }) : null;
  }
  const Aa = (Ce == null ? void 0 : Ce.defaultDestination) ?? (C && C.kind !== "new" ? C.item.destination : null), wi = De.filter((R) => R.status === "proposed" && !R.deletedAt), zl = yn || He && !wi.length ? void 0 : wi.length, Ul = yn ? "loading" : L || qe ? "partial" : "ready";
  return /* @__PURE__ */ k("div", { className: "cc-calendar", children: [
    /* @__PURE__ */ p("style", { children: Nl }),
    /* @__PURE__ */ p("header", { className: "cc-app-header", children: /* @__PURE__ */ p(
      Kl,
      {
        title: /* @__PURE__ */ p("h1", { className: "cc-app-title", children: "Calendar" }),
        subtitle: t,
        actions: /* @__PURE__ */ k(Yt, { children: [
          /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(
            F,
            {
              "aria-label": y("common.refreshEvents"),
              disabled: vn,
              onClick: gi,
              children: /* @__PURE__ */ p(yu, { size: 14 })
            }
          ) }),
          /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ k(F, { disabled: !Ce, onClick: () => Pa(), children: [
            /* @__PURE__ */ p(al, { size: 15 }),
            y("common.addEvent")
          ] }) }),
          /* @__PURE__ */ p(kt, { children: /* @__PURE__ */ p(
            F,
            {
              "aria-label": y("common.calendarSettings"),
              "aria-pressed": w === "settings",
              onClick: () => E(w === "settings" ? "calendar" : "settings"),
              children: /* @__PURE__ */ p(wu, { size: 16 })
            }
          ) })
        ] })
      }
    ) }),
    /* @__PURE__ */ p("nav", { className: "cc-work-nav", "aria-label": y("navigation.label"), children: /* @__PURE__ */ p(
      Qs,
      {
        ariaLabel: y("navigation.label"),
        layoutId: r,
        collapse: !1,
        value: w,
        onChange: E,
        segments: [
          { key: "calendar", label: y("common.calendar") },
          {
            key: "proposals",
            label: y("navigation.proposals"),
            count: zl
          },
          { key: "activity", label: y("navigation.activity") }
        ]
      }
    ) }),
    U && /* @__PURE__ */ k(
      "div",
      {
        className: `cc-feedback ${U.kind === "error" ? "cc-feedback--error" : ""}`,
        role: U.kind === "error" ? "alert" : "status",
        children: [
          U.kind === "error" && /* @__PURE__ */ p(Ns, { size: 16, "aria-hidden": "true" }),
          Ue(U.notice),
          ee && /* @__PURE__ */ p(F, { disabled: te, onClick: () => Ya(ee), children: y("common.undo") }),
          /* @__PURE__ */ p(
            F,
            {
              "aria-label": y("common.dismissMessage"),
              onClick: () => P(null),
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
        hidden: w !== "calendar",
        role: "region",
        "aria-label": y("common.calendar"),
        children: /* @__PURE__ */ p(
          qu,
          {
            timezone: t,
            items: Sa,
            savedId: O == null ? void 0 : O.id,
            onSaveChecked: Sl,
            onFiltersChange: H,
            weekStart: d,
            referenceTime: $l,
            view: g,
            layout: b,
            onView: v,
            onLayout: x,
            focusDate: u,
            onFocusDate: f,
            offset: Ol,
            jump: N,
            status: Ul,
            refreshing: vn,
            onReload: gi,
            onAdd: Pa,
            eventActions: Yl,
            loadError: Ua(
              He,
              Le,
              St,
              wn
            )
          }
        )
      }
    ),
    /* @__PURE__ */ k(Gl, { title: y("common.settings"), hidden: w !== "settings", children: [
      w === "settings" && /* @__PURE__ */ p(xh, {}),
      Ua(wn),
      Ce && /* @__PURE__ */ p(
        sh,
        {
          value: Ce,
          connections: ve,
          onSave: Qt
        }
      ),
      /* @__PURE__ */ p(
        oh,
        {
          loading: Xt,
          connections: ve,
          error: St,
          onRefresh: ae
        }
      )
    ] }),
    w === "proposals" && /* @__PURE__ */ p($o, { label: y("navigation.proposals"), children: /* @__PURE__ */ p(
      ch,
      {
        loading: yn,
        drafts: wi,
        timezone: t,
        error: He,
        onRefresh: () => void V(),
        onSelect: Il,
        onDismiss: (R) => void Pl(R),
        onOrigin: za
      }
    ) }),
    w === "activity" && /* @__PURE__ */ p(
      fh,
      {
        loading: yn,
        records: De,
        timezone: t,
        error: He,
        trashBusy: te,
        onOpenDelivery: To,
        onRestore: Ya
      }
    ),
    C && (C.kind === "delivery" ? /* @__PURE__ */ p(
      yh,
      {
        connections: ve,
        refreshTimezone: tr,
        item: C.item,
        timezone: t,
        startImmediately: C.startImmediately,
        onClose: () => _(null),
        onChanged: Se,
        onEdit: yi,
        deleteDisabled: te,
        onDelete: (R) => vi(R, "delete")
      },
      C.key
    ) : Aa && /* @__PURE__ */ p(
      lh,
      {
        editor: C,
        refreshTimezone: tr,
        date: u,
        timezone: t,
        connections: ve,
        defaultDestination: Aa,
        onClose: () => _(null),
        onSaved: Ll
      },
      C.key
    ))
  ] });
}
export {
  Oh as default
};
