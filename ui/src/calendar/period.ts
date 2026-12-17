import type { CivilDate } from "./dates.ts";
import { dateKey, dayOffset, monday, shift } from "./dates.ts";
import type { CalendarView } from "./types.ts";

function monthGridStart(date: CivilDate) {
  return monday(date.with({ day: 1 }));
}

export function monthDates(date: CivilDate) {
  const start = monthGridStart(date);
  return Array.from({ length: 42 }, (_, day) => shift(start, day));
}
export function movePeriod(date: CivilDate, view: CalendarView, direction: number) {
  if (view === "day") return shift(date, direction);
  if (view === "month") return date.with({ day: 1 }).add({ months: direction });
  if (view === "year") return date.with({ day: 1 }).add({ years: direction });
  return shift(date, direction * 7);
}
export function calendarRange(
  date: CivilDate,
  view: CalendarView,
  base: CivilDate,
  layout: "calendar" | "list" = "calendar",
) {
  let first: CivilDate;
  let end: CivilDate;
  if (view === "day") {
    first = date;
    end = shift(date, 1);
  } else if (view === "year") {
    first = date.with({ month: 1, day: 1 });
    end = first.add({ years: 1 });
  } else if (view === "month") {
    first = layout === "list" ? date.with({ day: 1 }) : monthGridStart(date);
    end = layout === "list" ? first.add({ months: 1 }) : shift(first, 42);
  } else {
    first = monday(date);
    end = shift(first, 7);
  }
  return {
    first: dayOffset(dateKey(first), base),
    end: dayOffset(dateKey(end), base),
  };
}
