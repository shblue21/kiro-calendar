import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dateRangeInstants,
  dayBounds,
  dayTimeline,
  editTime,
  elapsedMinute,
  eventStartDates,
  intervalLabels,
  resolveTime,
  rezoneTime,
  timeChoices,
  timeSelection,
  zonedISO,
} from "./time.ts";

test("query date boundaries accept repeated midnight without weakening user input validation", () => {
  const range = dateRangeInstants("2026-11-01", "2026-12-01", "America/Havana");
  assert.equal(range.start, "2026-11-01T04:00:00.000Z");
  assert.equal(range.end, "2026-12-01T05:00:00.000Z");
  assert.throws(() => zonedISO("2026-11-01T00:00", "America/Havana"));
  assert.throws(() => zonedISO("2030-02-31T10:30", "Asia/Seoul"));
  assert.equal(zonedISO("2030-01-07T10:30", "Asia/Seoul"), "2030-01-07T10:30:00+09:00");
});

test("a missing midnight stays on the correct day when clocks change again a week later", () => {
  for (const [zone, boundary] of [
    ["America/Recife", "2000-10-08T03:00Z"],
    ["America/Noronha", "2000-10-08T02:00Z"],
    ["America/Boa_Vista", "2000-10-08T04:00Z"],
  ]) {
    const previous = dayBounds("2000-10-07", zone);
    const day = dayBounds("2000-10-08", zone);
    assert.equal(previous.durationMinutes, 1440, zone);
    assert.equal(previous.endMs, day.startMs, zone);
    assert.equal(day.startMs, Date.parse(boundary), zone);
    assert.equal(day.durationMinutes, 1380, zone);
  }
});

test("a gap starting before midnight ends at Toronto's first valid time of 00:30", () => {
  const day = dayBounds("1919-03-31", "America/Toronto");
  assert.equal(day.startMs, Date.parse("1919-03-31T00:30:00-04:00"));
  assert.equal(day.durationMinutes, 1410);
});

test("a missing midnight preserves second-precision offset changes", () => {
  const day = dayBounds("1908-04-01", "Asia/Seoul");
  assert.equal(day.startMs, Date.parse("1908-03-31T15:32:08Z"));
});

test("a skipped date in Apia has an empty interval", () => {
  const day = dayBounds("2011-12-30", "Pacific/Apia");
  assert.equal(day.startMs, Date.parse("2011-12-31T00:00:00+14:00"));
  assert.equal(day.endMs, day.startMs);
});

test("an event just before a missing midnight keeps its calendar date", () => {
  const dates = eventStartDates("2000-10-07T23:59:59-04:00", "America/Boa_Vista");
  assert.equal(dates.localDate.toString(), "2000-10-07");
  assert.equal(dates.displayDate.toString(), "2000-10-07");
});

test("only the second occurrence of a time repeated across midnight moves to the next calendar day", () => {
  const zone = "America/St_Johns";
  const first = eventStartDates("2010-11-06T23:02:00-02:30", zone);
  const second = eventStartDates("2010-11-06T23:02:00-03:30", zone);
  assert.equal(first.displayDate.toString(), "2010-11-06");
  assert.equal(second.localDate.toString(), "2010-11-06");
  assert.equal(second.displayDate.toString(), "2010-11-07");
});

test("creating and editing events preserves second-precision offsets", () => {
  const zone = "Asia/Seoul";
  const wall = "1900-01-15T14:00";
  const start = "1900-01-15T14:00:00+08:27:52";
  assert.equal(zonedISO(wall, zone), start);
  assert.equal(resolveTime(editTime(wall, zone), zone), start);
  const known = timeSelection("1900-01-15T05:32:23Z", zone);
  assert.equal(resolveTime(known, zone), "1900-01-15T14:00:15+08:27:52");
});

test("editing preserves a negative offset of less than an hour with seconds", () => {
  const zone = "Africa/Monrovia";
  const known = timeSelection("1900-01-15T05:32:08Z", zone);
  assert.equal(resolveTime(known, zone), "1900-01-15T04:49:00-00:43:08");
});

test("repeated hour ticks and instants remain distinct", () => {
  const day = dayTimeline("2026-11-01", "America/New_York");
  assert.deepEqual(
    day.ticks.slice(1, 3).map((t) => [t.minute, t.label]),
    [
      [60, "01:00 UTC-04:00"],
      [120, "01:00 UTC-05:00"],
    ],
  );
  assert.equal(elapsedMinute("2026-11-01T01:30:00-04:00", day), 90);
  assert.equal(elapsedMinute("2026-11-01T01:30:00-05:00", day), 150);
  const spring = dayTimeline("2026-03-08", "America/New_York");
  assert.equal(spring.ticks[2].label, "03:00");
  assert.equal(day.durationMinutes, 1500);
  assert.equal(spring.durationMinutes, 1380);
  const known = timeSelection("2026-11-01T01:30:15.123456-04:00", "America/New_York");
  assert.equal(resolveTime(known, "America/New_York"), "2026-11-01T01:30:15-04:00");
  assert.equal(
    resolveTime(rezoneTime(known, "UTC"), "UTC"),
    "2026-11-01T05:30:15+00:00",
  );
  const edited = editTime("2026-11-01T01:30", "America/New_York");
  assert.throws(() => resolveTime(edited, "America/New_York"));
  assert.deepEqual(rezoneTime(edited, "UTC"), edited);
  const choices = timeChoices(edited.wall, "America/New_York");
  assert.equal(choices.length, 2);
  assert.equal(
    resolveTime({ ...edited, instant: choices[1].instant }, "America/New_York"),
    "2026-11-01T01:30:00-05:00",
  );
  assert.equal(timeChoices("2026-03-08T02:30", "America/New_York").length, 0);
});

test("Riga's rollback is resolved within the day despite another change eleven days later", () => {
  const zone = "Europe/Riga";
  const day = dayTimeline("1944-10-02", zone);
  assert.equal(day.durationMinutes, 1500);
  assert.deepEqual(
    day.ticks.slice(2, 4).map((tick) => tick.label),
    ["02:00 UTC+02:00", "02:00 UTC+01:00"],
  );
  const labels = (start: string, end: string) =>
    intervalLabels(Date.parse(start), Date.parse(end), zone);
  assert.equal(labels("1944-10-02T00:00Z", "1944-10-02T00:30Z").offset, "+02:00");
  assert.equal(labels("1944-10-02T01:59Z", "1944-10-02T02:00Z").offset, "+01:00");
  assert.equal(labels("1944-10-02T02:00Z", "1944-10-02T02:30Z").offset, undefined);
});

test("Tunis retains both offsets even when the clock changes back within two weeks", () => {
  const labels = (start: string, end: string) =>
    intervalLabels(Date.parse(start), Date.parse(end), "Africa/Tunis");
  assert.deepEqual(labels("1943-04-16T23:15Z", "1943-04-16T23:45Z"), {
    start: "01:15",
    end: "01:45",
    offset: "+02:00",
  });
  assert.deepEqual(labels("1943-04-17T00:15Z", "1943-04-17T00:45Z"), {
    start: "01:15",
    end: "01:45",
    offset: "+01:00",
  });
});

test("historical rollbacks preserve the last repeated millisecond", () => {
  assert.deepEqual(
    intervalLabels(
      Date.parse("1911-03-10T23:59:59.999Z"),
      Date.parse("1911-03-11T00:01:00Z"),
      "Europe/Paris",
    ),
    {
      start: "23:59",
      end: "00:01",
      offset: "+00:00",
    },
  );
});

test("only repeated endpoints need a shared offset, including half-hour rollbacks", () => {
  const labels = (start: string, end: string) =>
    intervalLabels(Date.parse(start), Date.parse(end), "Australia/Lord_Howe");
  assert.deepEqual(labels("2026-04-04T14:00Z", "2026-04-04T14:29Z"), {
    start: "01:00",
    end: "01:29",
  });
  assert.deepEqual(labels("2026-04-04T14:15Z", "2026-04-04T14:30Z"), {
    start: "01:15",
    end: "01:30",
    offset: "+11:00",
  });
  assert.deepEqual(labels("2026-04-04T15:00Z", "2026-04-04T15:30Z"), {
    start: "01:30",
    end: "02:00",
    offset: "+10:30",
  });
  assert.deepEqual(labels("2026-04-04T15:30Z", "2026-04-04T15:45Z"), {
    start: "02:00",
    end: "02:15",
  });
});

test("repeated midnight keeps its offset in details and 24:00 on the previous day", () => {
  const start = Date.parse("2026-11-01T03:15Z");
  const midnight = Date.parse("2026-11-01T04:00Z");
  const zone = "America/Havana";
  assert.deepEqual(intervalLabels(start, midnight, zone), {
    start: "23:15",
    end: "00:00",
    offset: "-04:00",
  });
  assert.deepEqual(intervalLabels(start, midnight, zone, midnight), {
    start: "23:15",
    end: "24:00",
  });
});

test("a jump across midnight shows the actual day boundary instead of 24:00", () => {
  const start = Date.parse("1919-03-30T23:29:00-05:00");
  const dayEnd = Date.parse("1919-03-31T00:30:00-04:00");
  assert.deepEqual(intervalLabels(start, dayEnd, "America/Toronto", dayEnd), {
    start: "23:29",
    end: "00:30",
    offset: "-05:00",
    endOffset: "-04:00",
  });
});

test("blank-grid creation preserves the clicked occurrence across DST and midnight", async () => {
  const { seedAtMinute } = await import("./creation.ts");
  const { civilDate } = await import("./dates.ts");
  const fall = seedAtMinute(civilDate("2026-11-01"), "America/New_York", 150).times!;
  assert.equal(fall.start, "2026-11-01T06:30:00.000Z");
  const spring = seedAtMinute(civilDate("2026-03-08"), "America/New_York", 120).times!;
  assert.equal(spring.start, "2026-03-08T07:00:00.000Z");
  const late = seedAtMinute(civilDate("2026-10-14"), "Asia/Seoul", 1439).times!;
  assert.equal(late.start, "2026-10-14T14:45:00.000Z");
  assert.equal(late.end, "2026-10-14T15:45:00.000Z");
  const skipped = civilDate("2011-12-30");
  const seed = seedAtMinute(skipped, "Pacific/Apia", 0);
  assert.equal(seed.date.toString(), "2011-12-30");
  assert.equal(seed.times, undefined);
});
