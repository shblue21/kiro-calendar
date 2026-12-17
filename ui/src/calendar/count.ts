import type { CivilDate } from "./dates.ts";
import { dateKey, shift } from "./dates.ts";
import type { CalendarViewItem } from "./types.ts";

export function countItems(items: readonly CalendarViewItem[]): number {
  return new Set(items.map((item) => item.occurrenceKey)).size;
}

/** An occurrence spanning months counts once in each month it touches. */
export function summarizeYear(
  items: readonly CalendarViewItem[],
  base: CivilDate,
  year: number,
) {
  const occupied = new Set<string>();
  const months = Array.from({ length: 12 }, () => new Set<string>());
  for (const item of items) {
    const day = shift(base, item.day);
    if (day.year !== year) continue;
    occupied.add(dateKey(day));
    months[day.month - 1].add(item.occurrenceKey);
  }
  return { occupied, monthlyCounts: months.map((month) => month.size) };
}
