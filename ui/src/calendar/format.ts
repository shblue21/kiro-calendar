import { t } from "../i18n/index.ts";
import type { CalendarViewItem as Item } from "./types";
import { notice } from "../i18n/notice.ts";
export function clock(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}
export function timeLabel(item: Item) {
  if (item.allDay) return t("common.allDay");
  const { start, end, offset, endOffset } = item.timeLabels ?? {
    start: clock(item.start),
    end: item.end == null ? t("common.now") : clock(item.end),
  };
  if (offset && endOffset) return `${start} UTC${offset}–${end} UTC${endOffset}`;
  const label = `${start}–${end}`;
  return offset ? `${label} UTC${offset}` : label;
}

export function savedFilterNotice(
  savedId: string,
  periodItems: readonly Item[],
  visibleItems: readonly Item[],
  showEvents: boolean,
) {
  const isSavedItem = (item: Item) =>
    item.storage === "local" && item.itemId === savedId;
  if (visibleItems.some(isSavedItem) || !periodItems.some(isSavedItem)) return null;
  return notice(
    showEvents ? "calendar.savedOutsideSearch" : "calendar.savedEventsHidden",
  );
}

export function deliveryLabel(state: Item["deliveryState"]): string {
  switch (state) {
    case "awaiting_confirmation":
      return t("common.awaitingExternalSaveConfirmation");
    case "unknown":
      return t("common.externalSaveNeedsVerification");
    case "unavailable":
      return t("common.externalSaveRecordsNeedRecovery");
    case "failed":
      return t("common.externalSaveFailed");
    case "cancelled":
      return t("common.externalSaveCancelled");
    case "prepared":
    case "unsubmitted":
      return t("common.externalSavePending");
    default:
      return "";
  }
}
export function sourceLabel(item: Item): string {
  return item.calendarLocation || item.source;
}

export function statusLabel(item: Pick<Item, "storage" | "deliveryState">): string {
  if (item.storage === "draft") return t("common.draft");
  switch (item.deliveryState) {
    case "prepared":
    case "unsubmitted":
      return t("calendar.statusPending");
    case "awaiting_confirmation":
      return t("calendar.statusAwaiting");
    case "unknown":
      return t("calendar.statusUnknown");
    case "unavailable":
      return t("calendar.statusUnavailable");
    case "failed":
      return t("calendar.statusFailed");
    case "cancelled":
      return t("calendar.statusCancelled");
    default:
      return "";
  }
}
