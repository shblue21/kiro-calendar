import { Temporal } from "@js-temporal/polyfill";
import { notice, NoticeError } from "../i18n/notice.ts";
import type { TimeLabels } from "./types.ts";
const MINUTE_MS = 60000;
const HOUR_MS = 60 * MINUTE_MS;

/** ZonedDateTime.toString rounds the offset to minutes. Keep the exact offset. */
function zonedTimestamp(value: Temporal.ZonedDateTime): string {
  const local = value.toPlainDateTime().toString({
    smallestUnit: "second",
    roundingMode: "floor",
  });
  return local + value.offset;
}

/** Human-entered local time: ambiguity must never silently pick an occurrence. */
export function zonedISO(value: string, zone: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value))
    throw new NoticeError(notice("common.checkTheDateAndTime"));
  try {
    const local = Temporal.PlainDateTime.from(value, { overflow: "reject" });
    return zonedTimestamp(local.toZonedDateTime(zone, { disambiguation: "reject" }));
  } catch {
    throw new NoticeError(notice("time.ambiguousOrMissing"));
  }
}
function zoned(value: string | Date, zone: string) {
  return Temporal.Instant.from(
    value instanceof Date ? value.toISOString() : value,
  ).toZonedDateTimeISO(zone);
}
export function zonedInput(value: string | Date, zone: string): string {
  return zoned(value, zone).toPlainDateTime().toString({ smallestUnit: "minute" });
}
export function zonedDay(value: string | Date, zone: string): Temporal.PlainDate {
  return zoned(value, zone).toPlainDate();
}
export function eventStartDates(value: string, zone: string) {
  const start = zoned(value, zone);
  const localDate = start.toPlainDate();
  const next = localDate.add({ days: 1 });
  // A clock rollback can move the local date back after midnight.
  const displayDate =
    start.epochMilliseconds >= startOfDay(next, zone).epochMilliseconds
      ? next
      : localDate;
  return { localDate, displayDate };
}
export type DayBounds = Readonly<{
  date: string;
  zone: string;
  startMs: number;
  endMs: number;
  durationMinutes: number;
  clockChanges: boolean;
  repeated?: Readonly<{ startMs: number; endMs: number }>;
}>;
// The endpoints must bracket a single offset change.
// The polyfill can miss or stall on nearby transitions.
function offsetChangeMs(start: Temporal.ZonedDateTime, end: Temporal.ZonedDateTime) {
  const startOffset = start.offsetNanoseconds;
  let left = start.epochMilliseconds;
  let right = end.epochMilliseconds;
  while (right - left > 1) {
    const mid = left + Math.floor((right - left) / 2);
    const instant = Temporal.Instant.fromEpochMilliseconds(mid);
    const midOffset = instant.toZonedDateTimeISO(start.timeZoneId).offsetNanoseconds;
    if (midOffset === startOffset) left = mid;
    else right = mid;
  }
  return right;
}

function startOfDay(date: Temporal.PlainDate, zone: string) {
  const midnight = date.toPlainDateTime();
  const earlier = midnight.toZonedDateTime(zone, { disambiguation: "earlier" });
  if (earlier.toPlainDateTime().equals(midnight)) return earlier;

  // A gap can begin before midnight, so the later candidate may overshoot the boundary.
  const later = midnight.toZonedDateTime(zone, { disambiguation: "later" });
  const transition = offsetChangeMs(earlier, later);
  return Temporal.Instant.fromEpochMilliseconds(transition).toZonedDateTimeISO(zone);
}

function repeatedRange(start: Temporal.ZonedDateTime, end: Temporal.ZonedDateTime) {
  const rollbackMs = (start.offsetNanoseconds - end.offsetNanoseconds) / 1_000_000;
  if (rollbackMs <= 0) return;

  const transition = offsetChangeMs(start, end);
  if (transition === end.epochMilliseconds) return;

  // The same wall times occur once on each side of the rollback.
  return Object.freeze({
    startMs: transition - rollbackMs,
    endMs: transition + rollbackMs,
  });
}

const dayCache = new Map<string, DayBounds>();
/** Half-open local date interval. Repeated midnight starts at its first occurrence;
 * a missing midnight starts at the first actual time, and a skipped date is empty. */
export function dayBounds(date: string, zone: string): DayBounds {
  const key = JSON.stringify([date, zone]);
  const cached = dayCache.get(key);
  if (cached) return cached;
  const civil = Temporal.PlainDate.from(date);
  const start = startOfDay(civil, zone),
    end = startOfDay(civil.add({ days: 1 }), zone);
  const result = Object.freeze({
    date,
    zone,
    repeated: repeatedRange(start, end),
    startMs: start.epochMilliseconds,
    endMs: end.epochMilliseconds,
    durationMinutes: (end.epochMilliseconds - start.epochMilliseconds) / MINUTE_MS,
    clockChanges:
      start.offset !== end.offset ||
      start.hour !== 0 ||
      start.minute !== 0 ||
      end.epochMilliseconds - start.epochMilliseconds !== 24 * HOUR_MS,
  });
  if (dayCache.size >= 800) dayCache.clear();
  dayCache.set(key, result);
  return result;
}
export function dateRangeInstants(
  firstDate: string,
  exclusiveEndDate: string,
  zone: string,
) {
  if (Temporal.PlainDate.compare(firstDate, exclusiveEndDate) >= 0)
    throw new NoticeError(notice("common.checkTheDateRange"));
  return {
    start: new Date(dayBounds(firstDate, zone).startMs).toISOString(),
    end: new Date(dayBounds(exclusiveEndDate, zone).startMs).toISOString(),
  };
}
export function elapsedMinute(instant: string | number, day: DayBounds): number {
  const ms =
    typeof instant === "number"
      ? instant
      : Temporal.Instant.from(instant).epochMilliseconds;
  return Math.max(0, Math.min(day.durationMinutes, (ms - day.startMs) / MINUTE_MS));
}
export function dayTimeline(date: string, zone: string) {
  const day = dayBounds(date, zone);
  const ticks = [];
  for (let ms = day.startMs; ms < day.endMs; ms += HOUR_MS) {
    const local = zoned(new Date(ms), zone);
    ticks.push({
      minute: (ms - day.startMs) / MINUTE_MS,
      label: local.toPlainTime().toString({ smallestUnit: "minute" }),
      offset: local.offset,
    });
  }
  const counts = new Map<string, number>();
  for (const t of ticks) counts.set(t.label, (counts.get(t.label) || 0) + 1);
  return {
    ...day,
    ticks: ticks.map((t) => ({
      ...t,
      label: counts.get(t.label)! > 1 ? `${t.label} UTC${t.offset}` : t.label,
    })),
  };
}
function isRepeated(ms: number, wall: string, zone: string) {
  const { repeated } = dayBounds(wall.slice(0, 10), zone);
  return repeated !== undefined && ms >= repeated.startMs && ms < repeated.endMs;
}

/** Labels retain wall-clock meaning; geometry uses elapsed time independently. */
export function intervalLabels(
  startMs: number,
  endMs: number,
  zone: string,
  dayEndMs?: number,
): TimeLabels {
  const start = zoned(new Date(startMs), zone),
    end = zoned(new Date(endMs), zone);
  const startWall = start.toPlainDateTime().toString({ smallestUnit: "minute" });
  const endWall = end.toPlainDateTime().toString({ smallestUnit: "minute" });
  const from = startWall.slice(11);
  const atDayEnd = endMs === dayEndMs;
  const startOffset = start.offset;
  let to = atDayEnd ? "24:00" : endWall.slice(11);
  let endOffset = end.offset;
  if (atDayEnd && startOffset !== endOffset) {
    // A clock jump can start at midnight, land on it, or skip past it.
    const previous = end.subtract({ milliseconds: 1 });
    if (previous.toPlainTime().equals("23:59:59.999")) {
      endOffset = previous.offset;
    } else if (!end.toPlainTime().equals("00:00")) {
      to = endWall.slice(11);
    }
  }
  if (startOffset !== endOffset) {
    return { start: from, end: to, offset: startOffset, endOffset };
  }
  if (
    isRepeated(startMs, startWall, zone) ||
    (!atDayEnd && isRepeated(endMs, endWall, zone))
  ) {
    return { start: from, end: to, offset: startOffset };
  }
  return { start: from, end: to };
}
/** Editor state retains a known instant, including offset/seconds, independently of its wall label. */
export type TimeSelection = {
  wall: string;
  instant: string | null;
};
export function timeSelection(instant: string, zone: string): TimeSelection {
  const canonical = Temporal.Instant.from(instant)
    .round({ smallestUnit: "second", roundingMode: "floor" })
    .toString();
  return { wall: zonedInput(canonical, zone), instant: canonical };
}
/** Known instants move with the display zone; unresolved input remains a user choice. */
export function rezoneTime(value: TimeSelection, zone: string): TimeSelection {
  return value.instant ? timeSelection(value.instant, zone) : value;
}
export function timeChoices(
  wall: string,
  zone: string,
): {
  instant: string;
  offset: string;
}[] {
  try {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(wall)) return [];
    const local = Temporal.PlainDateTime.from(wall, { overflow: "reject" });
    const candidates = (["earlier", "later"] as const)
      .map((disambiguation) => local.toZonedDateTime(zone, { disambiguation }))
      .filter((candidate) => candidate.toPlainDateTime().equals(local));
    return [
      ...new Map(
        candidates.map((candidate) => [
          candidate.epochMilliseconds,
          {
            instant: zonedTimestamp(candidate),
            offset: candidate.offset,
          },
        ]),
      ).values(),
    ];
  } catch {
    return [];
  }
}
export function editTime(wall: string, zone: string): TimeSelection {
  const choices = timeChoices(wall, zone);
  return { wall, instant: choices.length === 1 ? choices[0].instant : null };
}
export function selectedOffset(value: TimeSelection, zone: string): string {
  return value.instant ? zoned(value.instant, zone).offset : "";
}
export function resolveTime(value: TimeSelection, zone: string): string {
  if (value.instant && zonedInput(value.instant, zone) === value.wall)
    return zonedTimestamp(zoned(value.instant, zone));
  const choices = timeChoices(value.wall, zone);
  if (choices.length === 1) return choices[0].instant;
  throw new NoticeError(
    notice(choices.length > 1 ? "time.offsetRequired" : "time.invalid"),
  );
}
