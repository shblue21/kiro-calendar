import type { RegisterEventButton } from "./EventButton";
import { EventButton } from "./EventButton";
import { calendarStyle } from "./color";
import { sourceLabel, statusLabel } from "./format";
import { Badge } from "@kirocrew/app-sdk/ui";
import { Fragment, useLayoutEffect, useRef } from "react";
import { formatDate } from "../i18n/format.ts";
import { t } from "../i18n/index.ts";
import { ChevronRight } from "../platform/kiro/icons";
import { civilDate, dateKey, shift } from "./dates";
import type { CivilDate } from "./dates.ts";
import { timeLabel } from "./format";
import { EventMark } from "./EventMark";
import type { CalendarViewItem } from "./types";
type Props = {
  searchQuery: string;
  items: readonly CalendarViewItem[];
  base: CivilDate;
  today: CivilDate;
  registerButton: RegisterEventButton;
  selectedId?: string;
  onSelect: (item: CalendarViewItem) => void;
};
function agendaDateLabel(item: CalendarViewItem, dayKey: string) {
  const { startDate, endDate } = item.interval;
  // Segments carried over from an earlier day start at minute zero.
  if (item.allDay || item.start === 0 || startDate === dayKey) return null;

  const start = civilDate(startDate);
  const label = formatDate(start, { month: "short", day: "numeric" });
  if (startDate === endDate) return label;

  const day = civilDate(dayKey);
  const month = start.month === day.month ? undefined : "short";
  return `${label}–${formatDate(day, { month, day: "numeric" })}`;
}
export function AgendaView({
  searchQuery,
  items,
  base,
  today,
  registerButton,
  selectedId,
  onSelect,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [searchQuery]);

  const days = [...new Set(items.map((item) => item.day))].sort((a, b) => a - b);
  const monthOf = (day: number) => {
    const date = shift(base, day);
    return `${date.year}-${date.month}`;
  };
  // Month headings only when the listed days span more than one month.
  const multiMonth = new Set(days.map(monthOf)).size > 1;
  return (
    <div ref={scrollRef} className="cc-agenda">
      {days.map((day, index) => {
        const date = shift(base, day);
        const dayKey = dateKey(date);
        const monthHeading =
          multiMonth && (index === 0 || monthOf(days[index - 1]) !== monthOf(day));
        const list = items
          .filter((x) => x.day === day)
          .sort((a, b) => a.start - b.start);
        if (!list.length) return null;
        return (
          <Fragment key={day}>
            {monthHeading && (
              <h2 className="cc-agenda-month">
                {formatDate(date, { year: "numeric", month: "long" })}
              </h2>
            )}
            <section>
              <h3>
                {formatDate(date, {
                  month: "short",
                  day: "numeric",
                  weekday: "short",
                })}
                {dayKey === dateKey(today) && (
                  <Badge variant="aim">{t("common.today")}</Badge>
                )}
              </h3>
              {list.map((item) => {
                const dateLabel = agendaDateLabel(item, dayKey);
                return (
                  <EventButton
                    eventId={item.id}
                    registerButton={registerButton}
                    selected={selectedId === item.id}
                    key={item.id}
                    style={calendarStyle(item.calendarColor)}
                    className="cc-agenda-item cc-event"
                    onClick={() => onSelect(item)}
                  >
                    <span className="cc-agenda-time">
                      {dateLabel && (
                        <>
                          {dateLabel}
                          <br />
                        </>
                      )}
                      {timeLabel(item)}
                    </span>
                    <span className="cc-agenda-title">
                      <EventMark />
                      {item.title}
                    </span>
                    <span className="cc-agenda-source">{sourceLabel(item)}</span>
                    {statusLabel(item) && (
                      <span className="cc-agenda-delivery">{statusLabel(item)}</span>
                    )}
                    <ChevronRight size={14} />
                  </EventButton>
                );
              })}
            </section>
          </Fragment>
        );
      })}
    </div>
  );
}
