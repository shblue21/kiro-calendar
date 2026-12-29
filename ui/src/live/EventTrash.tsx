import { Disclosure } from "../layout/WorkspacePage";
import { t } from "../i18n/index.ts";
import { ActivityRow } from "./ActivityRow";
import type { CalendarItem } from "./types";
import { can } from "./types";
export function EventTrash({
  items,
  timezone,
  loadFailed,
  busy,
  onRestore,
}: {
  items: readonly CalendarItem[];
  timezone: string;
  loadFailed: boolean;
  busy: boolean;
  onRestore: (item: CalendarItem) => void;
}) {
  if (loadFailed && !items.length) return null;
  const restoreLabel = t("common.restore");
  return (
    <section className="cc-section">
      <Disclosure title={t("trash.count", { count: items.length })}>
        {items.length > 0 && (
          <div>
            {items.map((item) => (
              <ActivityRow
                key={item.id}
                item={item}
                timezone={timezone}
                actionLabel={restoreLabel}
                disabled={busy || !can(item, "restore")}
                onAction={onRestore}
              />
            ))}
          </div>
        )}
        {!items.length && <p>{t("common.noDeletedEvents")}</p>}
      </Disclosure>
    </section>
  );
}
