import { Disclosure } from "../layout/WorkspacePage";
import { Btn } from "@kirocrew/app-sdk/ui";
import { t } from "../i18n/index.ts";
import type { CalendarItem } from "./types";
import { can } from "./types";
export function EventTrash({
  items,
  loadFailed,
  busy,
  onRestore,
}: {
  items: readonly CalendarItem[];
  loadFailed: boolean;
  busy: boolean;
  onRestore: (item: CalendarItem) => void;
}) {
  if (loadFailed && !items.length) return null;
  return (
    <section className="cc-section">
      <Disclosure title={t("trash.count", { count: items.length })}>
        {items.length > 0 && (
          <div>
            {items.map((item) => (
              <div className="cc-list-row" key={item.id}>
                <strong>{item.title}</strong>
                <Btn
                  disabled={busy || !can(item, "restore")}
                  onClick={() => onRestore(item)}
                >
                  {t("common.restore")}
                </Btn>
              </div>
            ))}
          </div>
        )}
        {!items.length && <p>{t("common.noDeletedEvents")}</p>}
      </Disclosure>
    </section>
  );
}
