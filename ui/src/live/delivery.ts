import { notice, type Notice } from "../i18n/notice.ts";
import { errorNotice } from "./api.ts";
import type { CalendarItem, DeliveryResponse, Operation } from "./types.ts";
import { can } from "./types.ts";

export type DeliveryState = {
  item: CalendarItem;
  busy: boolean;
  checking: boolean;
  unchangedVerification: boolean;
  error: Notice | null;
};
export const deliveryState = (item: CalendarItem): DeliveryState => ({
  item,
  busy: false,
  checking: false,
  unchangedVerification: false,
  error: null,
});
type Ports = {
  read: () => Promise<CalendarItem>;
  prepare: (revision: number) => Promise<DeliveryResponse>;
  execute: (id: string) => Promise<DeliveryResponse>;
  reconcile: (id: string) => Promise<DeliveryResponse>;
};

function operationId(item: CalendarItem) {
  return item.delivery?.state === "unavailable" ? undefined : item.delivery?.id;
}

function isResponseFailure(error: Notice | null) {
  return (
    !!error &&
    "key" in error &&
    (error.key === "errors.requestFailed" ||
      error.key === "errors.invalidResponse" ||
      error.key === "errors.storageUnavailable")
  );
}

function sameVerification(previous: Operation, current: Operation) {
  return (
    previous.verifiedAt === current.verifiedAt &&
    previous.verification?.state === current.verification?.state &&
    previous.verification?.error?.code === current.verification?.error?.code
  );
}

/** One serialized session owns commands and observations. Transport failure is
 * uncertainty about the snapshot, never permission to submit another request. */
export class DeliverySession {
  state: DeliveryState;
  private commandError: Notice | null = null;
  private recovery: "conflict" | "prepare" | null = null;
  private ports: Ports;
  private publish: (state: DeliveryState) => void;
  constructor(
    item: CalendarItem,
    ports: Ports,
    publish: (state: DeliveryState) => void,
  ) {
    this.ports = ports;
    this.publish = publish;
    this.state = deliveryState(item);
  }
  private update(change: Partial<DeliveryState>) {
    this.state = { ...this.state, ...change };
    this.publish(this.state);
  }
  private setCommandError(error: Notice | null) {
    this.recovery = null;
    this.commandError = error;
    this.update({ error });
  }
  private async read() {
    let item: CalendarItem;
    try {
      item = await this.ports.read();
    } catch (error) {
      this.update({ checking: true, error: errorNotice(error) });
      return;
    }
    const previous = this.state.item;
    const changed =
      item.revision !== previous.revision ||
      operationId(item) !== operationId(previous) ||
      item.delivery?.state !== previous.delivery?.state;
    // Keep the rejection on the first successful read, even after an outage.
    const keepError =
      this.recovery === "conflict" ||
      (this.recovery === "prepare" &&
        item.revision === previous.revision &&
        item.delivery?.state === "prepared");
    const recoveredVerification =
      isResponseFailure(this.commandError) &&
      previous.delivery?.state === "confirmed" &&
      item.delivery?.state === "confirmed" &&
      previous.delivery.id === item.delivery.id &&
      !!item.delivery.verification &&
      !sameVerification(previous.delivery, item.delivery);
    this.recovery = null;
    if (
      item.delivery?.state === "unavailable" ||
      recoveredVerification ||
      (changed && !keepError)
    )
      this.commandError = null;
    this.update({ item, checking: false, error: this.commandError });
    return item;
  }
  private async recover(error: unknown, source: "prepare" | "command") {
    const failure = errorNotice(error);
    const key = "key" in failure ? failure.key : null;
    this.commandError =
      source === "prepare" && key === "errors.staleEvent"
        ? notice("delivery.changedBeforeSave")
        : failure;
    if (key === "errors.staleEvent" || key === "errors.operationChanged")
      this.recovery = "conflict";
    else if (source === "prepare" && isResponseFailure(failure))
      this.recovery = "prepare";
    this.update({ checking: true });
    await this.read();
  }
  private async withBusy(action: () => Promise<unknown>) {
    if (this.state.busy) return;
    this.update({ busy: true, unchangedVerification: false });
    try {
      await action();
    } finally {
      this.update({ busy: false });
    }
  }
  async run(command: () => Promise<unknown>) {
    await this.withBusy(async () => {
      this.setCommandError(null);
      try {
        await command();
      } catch (error) {
        // A lost response may hide a completed command. Never replay it.
        await this.recover(error, "command");
      }
    });
  }
  async refresh() {
    await this.withBusy(() => this.read());
  }
  async save() {
    const { revision, delivery: reviewed } = this.state.item;
    await this.run(async () => {
      const item = await this.read();
      if (!item) return;
      if (item.revision !== revision) {
        this.setCommandError(notice("delivery.changedBeforeSave"));
        return;
      }
      if (!can(item, "submit")) return;
      let prepared: DeliveryResponse;
      try {
        prepared = await this.ports.prepare(item.revision);
      } catch (error) {
        return this.recover(error, "prepare");
      }
      // Publish the operation identity before its execute request can leave.
      this.update({ item: prepared.item, checking: false });
      const alreadyReviewed =
        reviewed?.state === "prepared" && reviewed.id === prepared.operation.id;
      if (prepared.operation.confirmation?.mode !== "provider" && !alreadyReviewed)
        return;
      this.update({ checking: true });
      const result = await this.ports.execute(prepared.operation.id);
      this.update({ item: result.item, checking: false });
    });
  }
  async reconcile(displayed: CalendarItem) {
    const reviewed = displayed.delivery;
    if (!reviewed || reviewed.state === "unavailable") return;
    await this.run(async () => {
      const item = await this.read();
      if (!item || item.delivery?.state === "unavailable") return;
      if (item.delivery?.id !== reviewed.id) {
        this.setCommandError(notice("errors.operationChanged"));
        return;
      }
      if (!can(item, "reconcile")) return;
      this.update({ checking: true });
      const result = await this.ports.reconcile(item.delivery.id);
      const current = result.item.delivery;
      // The preflight read may already contain a result the user hasn't seen.
      const unchangedVerification =
        reviewed.state === "confirmed" &&
        current?.state === "confirmed" &&
        reviewed.id === current.id &&
        sameVerification(reviewed, current);
      this.update({ item: result.item, checking: false, unchangedVerification });
    });
  }
}
