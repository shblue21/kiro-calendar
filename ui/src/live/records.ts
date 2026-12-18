import type { CalendarItem } from "./types.ts";

export function applySavedItem(
  records: CalendarItem[],
  item: CalendarItem,
): CalendarItem[] {
  const index = records.findIndex((record) => record.id === item.id);
  if (index < 0) return [item, ...records];

  const previous = records[index];
  if (item.revision < previous.revision) return records;
  if (item.revision === previous.revision) {
    // Delivery can start and finish without changing the item revision.
    if (previous.externalRef) return records;
    const hasNewDelivery = !!item.delivery && !previous.delivery;
    if (!hasNewDelivery && !item.externalRef) return records;
  }

  const next = records.slice();
  next[index] = item;
  return next;
}
