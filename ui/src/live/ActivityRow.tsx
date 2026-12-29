import { Btn } from "@kirocrew/app-sdk/ui";
import { formatEventStart } from "../i18n/format.ts";
import type { CalendarItem } from "./types";

export function ActivityRow({
  item,
  timezone,
  actionLabel,
  disabled,
  onAction,
}: {
  item: CalendarItem;
  timezone: string;
  actionLabel: string;
  disabled?: boolean;
  onAction: (item: CalendarItem) => void;
}) {
  const { label, dateTime } = formatEventStart(item.start, timezone);
  return (
    <div className="cc-list-row">
      <div className="cc-list-content">
        <strong>{item.title}</strong>
        <time dateTime={dateTime}>{label}</time>
      </div>
      <Btn
        aria-label={[actionLabel, item.title, label].join(", ")}
        disabled={disabled}
        onClick={() => onAction(item)}
      >
        {actionLabel}
      </Btn>
    </div>
  );
}
