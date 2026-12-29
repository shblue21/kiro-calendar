import { Temporal } from "@js-temporal/polyfill";
export type CivilDate = Temporal.PlainDate;
export const civilDate = (value: string): CivilDate => Temporal.PlainDate.from(value);
export const monday = (date: CivilDate) => date.subtract({ days: date.dayOfWeek - 1 });
export const shift = (date: CivilDate, days: number) => date.add({ days });
export const dateKey = (date: CivilDate) => date.toString();

/** Date.parse doesn't support historical offsets with seconds, such as +08:27:52. */
export function instantMs(value: string): number {
  const ms = Date.parse(value);
  if (Number.isFinite(ms)) return ms;
  try {
    return Temporal.Instant.from(value).epochMilliseconds;
  } catch {
    return NaN;
  }
}

export function dayOffset(date: string, base: CivilDate) {
  try {
    return base.until(civilDate(date), { largestUnit: "day" }).days;
  } catch {
    return NaN;
  }
}
