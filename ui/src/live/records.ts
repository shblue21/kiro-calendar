import type { CalendarItem, CalendarPreferences } from "./types.ts";

export function selectPreferences(
  current: CalendarPreferences | null,
  incoming: CalendarPreferences,
  superseded: boolean,
): CalendarPreferences | null {
  // Only the current request can establish initial visibility.
  if (!current) return superseded ? null : incoming;
  if (incoming.revision === undefined) {
    return superseded || current.revision !== undefined ? current : incoming;
  }
  return current.revision !== undefined && current.revision > incoming.revision
    ? current
    : incoming;
}

export function applySavedItem(
  records: CalendarItem[],
  item: CalendarItem,
  before?: CalendarItem,
): CalendarItem[] {
  const index = records.findIndex((record) => record.id === item.id);
  if (index < 0) return [item, ...records];

  const previous = records[index];
  if (item.revision < previous.revision) return records;
  if (item.revision === previous.revision) {
    // Delivery can start and finish without changing the item revision.
    if (previous.externalRef) return records;
    const hasNewDelivery = !!item.delivery && !previous.delivery;
    // A refresh may have advanced the list while the panel request was in flight.
    const matchesBefore =
      before?.revision === previous.revision &&
      JSON.stringify(before.delivery) === JSON.stringify(previous.delivery);
    const endedWithoutSaving =
      (previous.delivery?.state === "awaiting_confirmation" ||
        previous.delivery?.state === "unknown") &&
      (item.delivery?.state === "cancelled" || item.delivery?.state === "failed") &&
      previous.delivery.id === item.delivery.id;
    const shouldApply =
      hasNewDelivery || !!item.externalRef || matchesBefore || endedWithoutSaving;
    if (!shouldApply) return records;
  }

  const next = records.slice();
  next[index] = item;
  return next;
}
