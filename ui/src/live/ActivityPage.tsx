import { Btn } from "@kirocrew/app-sdk/ui";
import { t } from "../i18n/index.ts";
import type { Notice } from "../i18n/notice.ts";
import { renderNotice } from "../i18n/notice.ts";
import { InlineError } from "../layout/InlineError";
import { Section, WorkspacePage } from "../layout/WorkspacePage";
import { EventTrash } from "./EventTrash";
import type { CalendarItem } from "./types";

export function ActivityPage({
  loading,
  records,
  error,
  trashBusy,
  onOpenDelivery,
  onRestore,
}: {
  loading: boolean;
  records: readonly CalendarItem[];
  error: Notice | null;
  trashBusy: boolean;
  onOpenDelivery: (item: CalendarItem) => void;
  onRestore: (item: CalendarItem) => void;
}) {
  if (loading)
    return (
      <WorkspacePage label={t("navigation.activity")}>
        <p role="status">{t("common.loadingEvents")}</p>
      </WorkspacePage>
    );

  const externalItems = records.filter(
    (item) =>
      item.status === "confirmed" &&
      item.destination.connectionId !== "crew" &&
      !item.deletedAt,
  );
  const deletedItems = records.filter((item) => !!item.deletedAt);
  return (
    <WorkspacePage label={t("navigation.activity")}>
      {error && <InlineError>{renderNotice(error)}</InlineError>}
      <Section title={t("common.externalSaveHistory")}>
        <div>
          {externalItems.map((item) => (
            <div className="cc-list-row" key={item.id}>
              <strong>{item.title}</strong>
              <Btn onClick={() => onOpenDelivery(item)}>{t("common.saveStatus")}</Btn>
            </div>
          ))}
        </div>
      </Section>
      <EventTrash
        items={deletedItems}
        loadFailed={!!error}
        busy={trashBusy}
        onRestore={onRestore}
      />
    </WorkspacePage>
  );
}
