import { InlineError } from "../layout/InlineError";
import { isCalendarHidden, itemLocation } from "./location.ts";
import { useAppApi, useAppInfo } from "@kirocrew/app-sdk";
import { Btn, Badge } from "@kirocrew/app-sdk/ui";
import { useEffect, useRef, useState } from "react";
import { selectedOffset, timeSelection, zonedInput } from "../calendar/time";
import { confirmationAction, confirmationPending } from "../i18n/delivery";
import { t } from "../i18n/index.ts";
import { renderNotice } from "../i18n/notice.ts";
import { errorNotice } from "./api.ts";
import { DeliverySession, type DeliveryState } from "./delivery";
import { parseItemResponse, parseDeliveryResponse } from "./responses";
import type { CalendarItem, Connection } from "./types";
import { can } from "./types";
export function ExternalSavePanel({
  item,
  timezone,
  connections,
  refreshTimezone,
  startImmediately = false,
  onClose,
  onChanged,
  onEdit,
  deleteDisabled,
  onDelete,
}: {
  item: CalendarItem;
  timezone: string;
  connections: Connection[];
  refreshTimezone: () => Promise<string>;
  startImmediately?: boolean;
  onClose: () => void;
  onChanged: (item: CalendarItem, before: CalendarItem) => Promise<void>;
  onEdit: (item: CalendarItem) => void;
  deleteDisabled: boolean;
  onDelete: (item: CalendarItem) => Promise<void>;
}) {
  const api = useRef(useAppApi()),
    { name } = useAppInfo();
  const base = `/api/apps/${name}/calendar/items/${item.id}/delivery`;
  const dialog = useRef<HTMLDialogElement>(null),
    started = useRef(false);
  const [snapshot, setSnapshot] = useState<DeliveryState>();
  const [session] = useState(
    () =>
      new DeliverySession(
        item,
        {
          read: async () =>
            parseItemResponse(
              await api.current.get(`/api/apps/${name}/calendar/items/${item.id}`),
            ).item,
          prepare: async (revision) => {
            await refreshTimezone();
            return parseDeliveryResponse(await api.current.post(base, { revision }));
          },
          execute: async (id) =>
            parseDeliveryResponse(await api.current.post(`${base}/${id}/execute`)),
          reconcile: async (id) =>
            parseDeliveryResponse(await api.current.post(`${base}/${id}/reconcile`)),
        },
        setSnapshot,
      ),
  );
  const {
    item: current,
    busy,
    checking,
    unchangedVerification,
    error,
  } = snapshot ?? session.state;
  const op = current.delivery?.state === "unavailable" ? null : current.delivery;
  const state = current.delivery?.state;
  const verification = op?.verification;
  const unverified = !!verification && verification.state !== "confirmed";
  const showVerification = !busy && !checking && !error && !unchangedVerification;
  // History opens with a stored record before the session reads its current state.
  const showConfirmed =
    !!snapshot && state === "confirmed" && showVerification && !unverified;
  useEffect(() => {
    dialog.current?.showModal();
    return () => dialog.current?.close();
  }, []);
  async function perform(action: () => Promise<unknown>) {
    const before = session.state.item;
    await action();
    if (JSON.stringify(before) !== JSON.stringify(session.state.item))
      await onChanged(session.state.item, before);
  }
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      void perform(() => (startImmediately ? session.save() : session.refresh()));
    }
  }, []);
  useEffect(() => {
    if (!checking && state !== "awaiting_confirmation" && state !== "unknown") return;
    const timer = window.setInterval(() => {
      if (!session.state.busy) void perform(() => session.refresh());
    }, 1500);
    return () => window.clearInterval(timer);
  }, [checking, state, session]);
  const label = (instant: string) =>
    `${zonedInput(instant, timezone)} UTC${selectedOffset(timeSelection(instant, timezone), timezone)}`;
  return (
    <dialog
      ref={dialog}
      className="cc-editor"
      aria-labelledby="cc-external-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
    >
      <header className="cc-editor-header">
        <div>
          <Badge variant="muted">{t("common.externalCalendar")}</Badge>
          <h2 id="cc-external-title">{t("common.saveStatus")}</h2>
        </div>
        <Btn disabled={busy} aria-label={t("common.closeSaveStatus")} onClick={onClose}>
          ×
        </Btn>
      </header>
      <div className="cc-editor-body">
        <h3>{current.title}</h3>
        <p>
          {label(current.start)} – {current.end ? label(current.end) : ""}
        </p>
        <p>{itemLocation(current, connections)}</p>
        <div className="cc-operation-state" role="status">
          {!state && <p>{t("delivery.notSubmitted")}</p>}
          {state === "prepared" && <p>{t("delivery.reviewHint")}</p>}
          {state === "awaiting_confirmation" && (
            <p>{confirmationPending(op?.confirmation)}</p>
          )}
          {unchangedVerification && <p>{t("delivery.noUpdate")}</p>}
          {state === "confirmed" && !unchangedVerification && (
            <p>
              {showConfirmed ? t("delivery.confirmed") : t("delivery.savedPreviously")}
            </p>
          )}
          {showConfirmed &&
            current.externalRef &&
            isCalendarHidden(current.externalRef, connections) && (
              <p>{t("delivery.calendarHidden")}</p>
            )}
          {state === "cancelled" && <p>{t("delivery.cancelled")}</p>}
          {state === "failed" && (
            <InlineError>
              {op?.error ? renderNotice(errorNotice(op.error)) : t("delivery.failed")}
            </InlineError>
          )}
          {state === "unknown" && <p>{t("delivery.unknown")}</p>}
          {current.delivery?.state === "unavailable" && (
            <InlineError>
              {renderNotice(errorNotice(current.delivery.error))}
            </InlineError>
          )}
          {showVerification &&
            unverified &&
            verification.state !== "awaiting_confirmation" && (
              <InlineError>
                {verification.error
                  ? renderNotice(errorNotice(verification.error))
                  : t("delivery.eventChanged")}
              </InlineError>
            )}
        </div>
        {checking && <p role="status">{t("delivery.checking")}</p>}
        {error && <InlineError>{renderNotice(error)}</InlineError>}
        {current.notes && <p>{current.notes}</p>}
        {!checking && (can(current, "edit") || can(current, "delete")) && (
          <div className="cc-inline-actions">
            {can(current, "edit") && (
              <Btn disabled={busy} onClick={() => onEdit(current)}>
                {t("common.editDetails")}
              </Btn>
            )}
            {can(current, "delete") && (
              <Btn
                danger
                disabled={busy || deleteDisabled}
                onClick={() => void perform(() => session.run(() => onDelete(current)))}
              >
                {t("common.deleteRequest")}
              </Btn>
            )}
          </div>
        )}
      </div>
      <footer className="cc-editor-footer">
        <Btn disabled={busy} onClick={onClose}>
          {t("common.close")}
        </Btn>
        <div>
          {!checking && can(current, "submit") && (
            <Btn
              primary
              disabled={busy}
              onClick={() => void perform(() => session.save())}
            >
              {op?.state === "prepared"
                ? confirmationAction(op.confirmation, op.provider)
                : t("common.continueExternalSave")}
            </Btn>
          )}
          {(checking || can(current, "reconcile")) && (
            <Btn
              disabled={busy}
              onClick={() =>
                void perform(() =>
                  checking ? session.refresh() : session.reconcile(current),
                )
              }
            >
              {checking
                ? t("common.checkCurrentSaveStatus")
                : t("common.verifySaveResult")}
            </Btn>
          )}
        </div>
      </footer>
    </dialog>
  );
}
