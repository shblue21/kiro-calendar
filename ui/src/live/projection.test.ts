import { bindLanguageSource } from "../i18n/locale.ts";
import {
  deliveryLabel,
  savedFilterNotice,
  sourceLabel,
  statusLabel,
  timeLabel,
} from "../calendar/format.ts";
import type { Connection } from "./types.ts";
import { notice } from "../i18n/notice.ts";
import assert from "node:assert/strict";
import { test } from "node:test";
import { civilDate } from "../calendar/dates.ts";
import { isCalendarHidden } from "./location.ts";
import { calendarItems, eventItems, mergeCalendarItems } from "./projection.ts";
import type { CalendarEvent, CalendarItem } from "./types.ts";
const base = civilDate("2030-01-07");
const event: CalendarEvent = {
  eventId: "opaque",
  calendarId: "one",
  title: "跨日",
  start: "2030-01-07T23:00:00+09:00",
  end: "2030-01-08T01:00:00+09:00",
  allDay: false,
  startDate: "2030-01-07",
  endDate: "2030-01-08",
  timezone: "Asia/Seoul",
  calendarTitle: "Calendar",
  sourceTitle: "A",
  notes: "",
  recurring: false,
};
test("exclusive all-day end does not add the following day", () => {
  const items = eventItems(
    {
      ...event,
      allDay: true,
      startDate: "2030-01-07",
      endDate: "2030-01-09",
      end: "2030-01-09T00:00:00+09:00",
    },
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
  );
  assert.deepEqual(
    items.map((i) => i.day),
    [0, 1],
  );
  assert.ok(items.every((i) => i.allDay && i.timeLabels === undefined));
  assert.deepEqual(items[0].interval, {
    startDate: "2030-01-07",
    endDate: "2030-01-08",
    timeLabels: undefined,
  });
});
test("details retain the whole occurrence when the view clips days or ends at midnight", () => {
  const [clipped] = eventItems(event, base, { first: 1, end: 2 }, "Asia/Seoul");
  assert.deepEqual(clipped.timeLabels, { start: "00:00", end: "01:00" });
  assert.deepEqual(clipped.interval, {
    startDate: "2030-01-07",
    endDate: "2030-01-08",
    timeLabels: { start: "23:00", end: "01:00" },
  });
  const [fullDay] = eventItems(
    { ...event, end: "2030-01-09T01:00:00+09:00" },
    base,
    { first: 1, end: 2 },
    "Asia/Seoul",
  );
  assert.equal(timeLabel(fullDay), "00:00–24:00");
  const [midnight] = eventItems(
    { ...event, end: "2030-01-08T00:00:00+09:00" },
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
  );
  assert.equal(midnight.timeLabels?.end, "24:00");
  assert.deepEqual(midnight.interval, {
    startDate: "2030-01-07",
    endDate: "2030-01-08",
    timeLabels: { start: "23:00", end: "00:00" },
  });
});
test("a skipped midnight keeps the previous day's offset at 24:00", () => {
  const items = eventItems(
    {
      ...event,
      start: "2026-09-05T23:59:00-04:00",
      end: "2026-09-06T01:00:00-03:00",
    },
    civilDate("2026-09-05"),
    { first: 0, end: 2 },
    "America/Santiago",
  );
  assert.deepEqual(items.map(timeLabel), ["23:59–24:00"]);
  assert.deepEqual(items[0].interval.timeLabels, {
    start: "23:59",
    end: "01:00",
    offset: "-04:00",
    endOffset: "-03:00",
  });
});
test("a jump from 22:59 to midnight uses the new offset at 24:00", () => {
  const items = eventItems(
    {
      ...event,
      start: "2026-03-28T22:59:00-02:00",
      end: "2026-03-29T00:01:00-01:00",
    },
    civilDate("2026-03-28"),
    { first: 0, end: 2 },
    "America/Nuuk",
  );
  assert.deepEqual(items.map(timeLabel), [
    "22:59 UTC-02:00–24:00 UTC-01:00",
    "00:00–00:01",
  ]);
});
test("events within either occurrence of a repeated hour show their offset once", () => {
  for (const [offset, minute] of [
    ["-04:00", 75],
    ["-05:00", 135],
  ] as const) {
    const [item] = eventItems(
      {
        ...event,
        start: `2026-11-01T01:15:00${offset}`,
        end: `2026-11-01T01:45:00${offset}`,
      },
      civilDate("2026-11-01"),
      { first: 0, end: 1 },
      "America/New_York",
    );
    assert.equal(item.start, minute);
    assert.equal(item.end, minute + 30);
    assert.equal(timeLabel(item), `01:15–01:45 UTC${offset}`);
    assert.equal(item.timeLabels?.start, "01:15");
    assert.equal(item.timeLabels?.offset, offset);
    assert.deepEqual(item.interval.timeLabels, item.timeLabels);
  }
});
test("DST fall-back interval retains actual duration and offset-qualified display labels", () => {
  const source = {
    ...event,
    start: "2026-11-01T01:30:00-04:00",
    end: "2026-11-01T01:15:00-05:00",
  };
  const [item] = eventItems(
    source,
    civilDate("2026-11-01"),
    { first: 0, end: 1 },
    "America/New_York",
  );
  assert.equal(item.start, 90);
  assert.equal(item.end, 135);
  assert.deepEqual(item.timeLabels, {
    start: "01:30",
    end: "01:15",
    offset: "-04:00",
    endOffset: "-05:00",
  });
  assert.equal(timeLabel(item), "01:30 UTC-04:00–01:15 UTC-05:00");
  assert.deepEqual(item.interval?.timeLabels, item.timeLabels);
});
test("spring-forward and 25-hour cross-day intervals preserve elapsed time without duplicated segments", () => {
  const spring = eventItems(
    {
      ...event,
      start: "2026-03-08T01:30:00-05:00",
      end: "2026-03-08T03:15:00-04:00",
    },
    civilDate("2026-03-08"),
    { first: 0, end: 1 },
    "America/New_York",
  );
  assert.equal(spring[0].end! - spring[0].start, 45);
  const source = {
    ...event,
    start: "2026-10-31T23:30:00-04:00",
    end: "2026-11-02T00:30:00-05:00",
  };
  const items = eventItems(
    source,
    civilDate("2026-10-31"),
    { first: 0, end: 3 },
    "America/New_York",
  );
  assert.deepEqual(
    items.map((i) => i.end! - i.start),
    [30, 1500, 30],
  );
  assert.deepEqual(items.map(timeLabel), [
    "23:30–24:00",
    "00:00 UTC-04:00–24:00 UTC-05:00",
    "00:00–00:30",
  ]);
  assert.equal(
    items.reduce((n, i) => n + i.end! - i.start, 0),
    (Date.parse(source.end) - Date.parse(source.start)) / 60000,
  );
  assert.equal(new Set(items.map((i) => i.occurrenceKey)).size, 1);
  const clipped = eventItems(
    source,
    civilDate("2026-10-31"),
    { first: 1, end: 2 },
    "America/New_York",
  );
  assert.equal(clipped[0].end, 1500);
  assert.equal(timeLabel(clipped[0]), "00:00 UTC-04:00–24:00 UTC-05:00");
});

test("timed events keep every segment when clocks roll back into the previous date", () => {
  const zone = "America/St_Johns";
  const segments = (start: string, end: string) =>
    eventItems(
      { ...event, start, end, timezone: zone },
      civilDate("2010-11-06"),
      { first: 0, end: 2 },
      zone,
    ).map((item) => [item.day, item.start, item.end]);

  // At 00:01 on November 7 the clock returned to 23:01 on November 6.
  const midnight = "2010-11-07T00:00:00-02:30";
  const repeated = "2010-11-06T23:02:00-03:30";
  assert.deepEqual(segments(midnight, repeated), [[1, 0, 2]]);
  assert.deepEqual(segments(repeated, "2010-11-06T23:11:00-03:30"), [[1, 2, 11]]);
  assert.deepEqual(segments("2010-11-06T23:59:00-02:30", repeated), [
    [0, 1439, 1440],
    [1, 0, 2],
  ]);
});

const draft: CalendarItem = {
  id: "stable",
  revision: 1,
  title: "Local",
  start: event.start,
  end: event.end,
  timezone: "Asia/Seoul",
  status: "proposed",
  reason: "",
  source: "proactive",
  destination: { connectionId: "crew", calendarId: "default" },
  actions: ["edit", "accept", "dismiss"],
  origin: { sessionKey: "dashboard:test", identitySource: "test" },
};

test("historical offsets and UTC project to the same day and time", () => {
  const local = {
    ...draft,
    id: "local",
    status: "confirmed" as const,
    start: "1900-01-15T14:00:00+08:27:52",
    end: "1900-01-15T15:00:00+08:27:52",
  };
  const rows = calendarItems(
    [
      local,
      {
        ...local,
        id: "utc",
        start: "1900-01-15T05:32:08Z",
        end: "1900-01-15T06:32:08Z",
      },
      { ...draft, start: local.start, end: null },
      { ...draft, id: "invalid", start: "invalid", end: null },
    ],
    civilDate("1900-01-15"),
    { first: 0, end: 1 },
    local.timezone,
    true,
  );
  assert.deepEqual(
    rows.map((row) => row.itemId),
    [local.id, "utc", draft.id],
  );
  for (const row of rows) {
    assert.equal(row.start, 14 * 60);
    assert.equal(row.end, 15 * 60);
    assert.deepEqual(row.timeLabels, { start: "14:00", end: "15:00" });
  }
});

test("local records overlap a 25-hour day using exclusive end times", () => {
  const rows = calendarItems(
    [
      { ...draft, start: "2026-11-01T03:00Z", end: "2026-11-01T04:00Z" },
      { ...draft, start: "2026-11-01T03:30Z", end: null },
      { ...draft, start: "2026-11-02T04:30Z", end: "2026-11-02T05:30Z" },
      { ...draft, start: "2026-11-02T05:00Z", end: null },
    ],
    civilDate("2026-11-01"),
    { first: 0, end: 1 },
    "America/New_York",
    true,
  );
  assert.deepEqual(
    rows.map(({ start, end }) => [start, end]),
    [
      [0, 30],
      [1470, 1500],
    ],
  );
});

test("proposal acceptance keeps display identity, local visibility never changes status", () => {
  const range = { first: 0, end: 7 };
  const proposed = calendarItems([draft], base, range, "Asia/Seoul", true);
  const accepted = {
    ...draft,
    status: "confirmed" as const,
    destination: { connectionId: "crew", calendarId: "default" },
  };
  const local = calendarItems([accepted], base, range, "Asia/Seoul", true);
  assert.deepEqual(
    local.map((i) => i.id),
    proposed.map((i) => i.id),
  );
  assert.deepEqual(
    local.map((i) => i.occurrenceKey),
    proposed.map((i) => i.occurrenceKey),
  );
  for (const item of [...proposed, ...local]) {
    assert.deepEqual(item.interval, {
      startDate: "2030-01-07",
      endDate: "2030-01-08",
      timeLabels: { start: "23:00", end: "01:00" },
    });
  }
  assert.ok(
    local.every(
      (i) => i.calendarLocation === "Crew Calendar" && i.deliveryState === undefined,
    ),
  );
  assert.ok(local.every((i) => i.storage === "local"));
  assert.ok(local.every((i) => statusLabel(i) === ""));
  assert.ok(proposed.every((i) => statusLabel(i) === "Draft"));
  assert.equal(calendarItems([accepted], base, range, "Asia/Seoul", false).length, 0);
  assert.equal(
    calendarItems([{ ...accepted, deletedAt: "now" }], base, range, "Asia/Seoul", true)
      .length,
    0,
  );
  assert.equal(calendarItems([draft], base, range, "Asia/Seoul", false).length, 2);
  assert.equal(
    calendarItems([{ ...draft, status: "dismissed" }], base, range, "Asia/Seoul", true)
      .length,
    0,
  );
});
test("a saved Crew event is filtered only if none of its day fragments are visible", () => {
  const rows = calendarItems(
    [{ ...draft, status: "confirmed" }],
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
    true,
  );
  assert.equal(savedFilterNotice(draft.id, rows, [rows[1]], true), null);
  assert.equal(savedFilterNotice("outside", rows, [], true), null);
  assert.deepEqual(
    savedFilterNotice(draft.id, rows, [], true),
    notice("calendar.savedOutsideSearch"),
  );
  assert.deepEqual(
    savedFilterNotice(draft.id, rows, [], false),
    notice("calendar.savedEventsHidden"),
  );
});

test("only an accessible, unselected calendar on the saved connection is hidden", () => {
  const target = { connectionId: "apple-local", calendarId: "work" };
  const calendar = {
    id: "work",
    title: "Work",
    sourceId: "one",
    sourceTitle: "iCloud",
    writable: false,
  };
  const connection: Connection = {
    id: target.connectionId,
    provider: "apple",
    displayName: { kind: "system", key: "appleLocal" },
    state: "ready",
    capabilities: { read: true, create: false, reconcile: false },
    calendars: [calendar, { ...calendar, id: "other", sourceId: "two" }],
    selectedCalendarIds: ["other"],
  };
  assert.equal(isCalendarHidden(target, []), false);
  assert.equal(
    isCalendarHidden(target, [{ ...connection, selectedCalendarIds: [] }]),
    true,
  );
  assert.equal(isCalendarHidden(target, [connection]), true);
  assert.equal(
    isCalendarHidden(target, [{ ...connection, selectedCalendarIds: ["work"] }]),
    false,
  );
  assert.equal(isCalendarHidden(target, [{ ...connection, id: "elsewhere" }]), false);
  assert.equal(isCalendarHidden(target, [{ ...connection, calendars: [] }]), false);
  assert.equal(isCalendarHidden(target, [{ ...connection, state: "denied" }]), false);
  assert.equal(
    isCalendarHidden(target, [
      { ...connection, capabilities: { ...connection.capabilities, read: false } },
    ]),
    false,
  );
});

test("external delivery placeholders are not local events and disappear after provider confirmation", () => {
  const d: CalendarItem = {
    id: "pending",
    revision: 1,
    title: "External",
    start: event.start,
    end: event.end,
    timezone: "Asia/Seoul",
    status: "confirmed",
    reason: "",
    source: "direct",
    actions: ["submit"],
    origin: { sessionKey: "calendar:manual", identitySource: "dashboard" },
    destination: { connectionId: "apple-local", calendarId: "one" },
  };
  assert.ok(
    calendarItems([d], base, { first: 0, end: 7 }, "Asia/Seoul", true).every(
      (i) => i.storage === "pending",
    ),
  );
  const connections = [
    {
      id: "apple-local",
      provider: "apple",
      displayName: { kind: "system", key: "appleLocal" },
      calendars: [{ id: "one", title: "Work", sourceTitle: "Account" }],
    },
  ] as Connection[];
  for (const language of ["en", "ko"]) {
    const restore = bindLanguageSource(() => language);
    try {
      for (const [state, english, korean] of [
        ["unsubmitted", "Pending", "저장 대기"],
        ["prepared", "Pending", "저장 대기"],
        ["awaiting_confirmation", "Confirming", "확인 대기"],
        ["cancelled", "Save cancelled", "저장 취소"],
        ["failed", "Save failed", "저장 실패"],
        ["unknown", "Unverified", "확인 필요"],
        ["unavailable", "Save record unavailable", "기록 확인 필요"],
      ] as const) {
        const value = {
          ...d,
          delivery:
            state === "unsubmitted"
              ? undefined
              : ({ state } as CalendarItem["delivery"]),
        };
        const [row] = calendarItems(
          [value],
          base,
          { first: 0, end: 7 },
          "Asia/Seoul",
          false,
          connections,
        );
        assert.equal(
          row.calendarLocation,
          language === "en"
            ? "Apple Calendar · This Mac · Account · Work"
            : "Apple Calendar · 이 Mac · Account · Work",
        );
        assert.equal(row.deliveryState, state);
        assert.equal(statusLabel(row), language === "en" ? english : korean);
        assert.notEqual(row.calendarLocation, deliveryLabel(row.deliveryState));
        assert.equal(sourceLabel(row), row.calendarLocation);
      }
    } finally {
      restore();
    }
  }
  const confirmed = {
    ...d,
    externalRef: { ...d.destination, eventId: "opaque" },
    delivery: { state: "confirmed" } as CalendarItem["delivery"],
  };
  assert.equal(
    calendarItems([confirmed], base, { first: 0, end: 7 }, "Asia/Seoul", true).length,
    0,
  );
  const remote = eventItems(
    { ...event, itemId: d.id },
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
  );
  assert.deepEqual(
    remote.map((i) => i.day),
    [0, 1],
  );
  assert.ok(remote.every((i) => i.itemId === d.id));
});

test("linked external events replace only their stale pending rows across days", () => {
  const pending: CalendarItem = {
    ...draft,
    status: "confirmed",
    destination: { connectionId: "apple-local", calendarId: "one" },
  };
  const range = { first: 0, end: 7 };
  const records = calendarItems(
    [pending, { ...pending, id: "other" }],
    base,
    range,
    "Asia/Seoul",
    true,
  );
  const external = eventItems(
    { ...event, itemId: pending.id },
    base,
    range,
    "Asia/Seoul",
  );
  assert.deepEqual(
    mergeCalendarItems(records, external).map((i) => [i.storage, i.itemId, i.day]),
    [
      ["pending", "other", 0],
      ["pending", "other", 1],
      ["external", pending.id, 0],
      ["external", pending.id, 1],
    ],
  );
});

test("calendar color follows the calendar while occurrence identity stays stable", () => {
  const first = eventItems(
    { ...event, calendarColor: "#12AB34" },
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
  );
  const changed = eventItems(
    { ...event, calendarColor: "#654321" },
    base,
    { first: 0, end: 7 },
    "Asia/Seoul",
  );
  assert.ok(first.every((row) => row.calendarColor === "#12AB34"));
  assert.deepEqual(
    first.map((row) => row.id),
    changed.map((row) => row.id),
  );
  assert.equal(
    eventItems(
      { ...event, calendarColor: "not-a-color" },
      base,
      { first: 0, end: 7 },
      "Asia/Seoul",
    )[0].calendarColor,
    undefined,
  );
});
