import assert from "node:assert/strict";
import { test } from "node:test";
import { DeliverySession } from "./delivery.ts";
import { notice, NoticeError } from "../i18n/notice.ts";
import type { CalendarItem, DeliveryResponse, Operation } from "./types.ts";

function harness(
  mode: "app" | "provider" = "provider",
  beforeRead?: () => Promise<void>,
) {
  let revision = 1;
  const operation = (id: string, state: Operation["state"] = "prepared") =>
    ({ id, state, confirmation: { mode } }) as Operation;
  const row = (op: Operation | null) =>
    ({
      id: "item",
      revision,
      delivery: op,
      actions:
        !op || ["prepared", "cancelled", "failed"].includes(op.state)
          ? ["submit"]
          : ["reconcile"],
    }) as CalendarItem;
  let server = row(null),
    readsFail = false,
    failure = "",
    nextId = "fresh",
    writes = 0;
  const calls: string[] = [],
    published: CalendarItem[] = [];
  const reply = () =>
    ({ item: structuredClone(server), operation: server.delivery }) as DeliveryResponse;
  function damageDelivery() {
    server.actions = [];
    server.delivery = {
      state: "unavailable",
      error: { code: "delivery_unavailable", message: "Damaged save record" },
    };
  }
  const session = new DeliverySession(
    server,
    {
      read: async () => {
        calls.push("read");
        await beforeRead?.();
        if (readsFail) throw Error("offline");
        return structuredClone(server);
      },
      prepare: async (expectedRevision) => {
        calls.push("prepare");
        assert.equal(expectedRevision, server.revision);
        if (!server.actions.includes("submit")) throw Error("action_unavailable");
        if (failure === "stale_event") {
          revision++;
          server = row(null);
          throw { status: 409, body: JSON.stringify({ code: failure }) };
        }
        server = row(operation(nextId));
        if (failure === "capability_unavailable")
          throw { status: 409, body: JSON.stringify({ code: failure }) };
        if (failure === "prepare") throw Error("prepare response lost");
        if (failure === "invalidResponse")
          throw new NoticeError(notice("errors.invalidResponse"));
        if (failure === "storageUnavailable") throw { status: 503 };
        return reply();
      },
      execute: async (id) => {
        calls.push(`execute:${id}`);
        const prepared = server.delivery,
          shown = published.at(-1)?.delivery;
        assert.ok(prepared?.state === "prepared");
        assert.ok(shown?.state === "prepared");
        assert.equal(id, prepared.id);
        assert.equal(id, shown.id);
        if (failure === "beforeExecute") throw Error("request not delivered");
        if (failure === "damagedAtExecute") {
          damageDelivery();
          throw { code: "operation_changed" };
        }
        writes++;
        if (failure === "afterConfirmation") {
          server = row(operation(id, "confirmed"));
          throw Error("execute response lost");
        }
        server = row(operation(id, "awaiting_confirmation"));
        if (failure === "execute" || failure === "afterAcceptance") {
          readsFail = failure === "execute";
          throw Error("execute response lost");
        }
        return reply();
      },
      reconcile: async (id) => {
        calls.push(`reconcile:${id}`);
        if (failure === "operation_changed") {
          server = row(operation(nextId, "awaiting_confirmation"));
          throw { status: 409, body: JSON.stringify({ code: failure }) };
        }
        if (failure === "reconcile") throw Error("verification failed");
        return reply();
      },
    },
    (state) => published.push(state.item),
  );
  return {
    session,
    calls,
    published,
    get writes() {
      return writes;
    },
    fail: (value: string) => {
      failure = value;
    },
    online: () => {
      readsFail = false;
      failure = "";
    },
    replace: () => {
      nextId = "replacement";
    },
    edit: () => {
      revision++;
      server = row(null);
    },
    damageDelivery,
    complete: () => {
      server = row(operation(nextId, "confirmed"));
    },
  };
}

test("a failed read waits for the next refresh without retrying or saving", async () => {
  let offline = true;
  const app = harness("provider", async () => {
    if (offline) throw Error("offline");
  });
  await app.session.save();
  assert.deepEqual(app.calls, ["read"]);
  await app.session.refresh();
  assert.deepEqual(app.calls, ["read", "read"]);
  assert.equal(app.session.state.checking, true);
  assert.ok(app.session.state.error);

  offline = false;
  await app.session.refresh();
  assert.deepEqual(app.calls, ["read", "read", "read"]);
  assert.equal(app.session.state.checking, false);
  assert.equal(app.session.state.error, null);
});

test("an unchanged refresh keeps the command error until the operation advances", async () => {
  const app = harness();
  await app.session.save();
  app.fail("reconcile");
  await app.session.reconcile(app.session.state.item);
  await app.session.refresh();
  assert.deepEqual(app.session.state.error, notice("errors.requestFailed"));

  app.complete();
  await app.session.refresh();
  assert.equal(app.session.state.error, null);
  await app.session.reconcile(app.session.state.item);
  assert.deepEqual(app.session.state.error, notice("errors.requestFailed"));
});

test("a temporary read failure does not discard a command error", async () => {
  let offline = false;
  const app = harness("provider", async () => {
    if (offline) throw { status: 503 };
  });
  await app.session.save();
  app.fail("reconcile");
  await app.session.reconcile(app.session.state.item);
  offline = true;
  await app.session.refresh();
  assert.deepEqual(app.session.state.error, notice("errors.storageUnavailable"));
  offline = false;
  await app.session.refresh();
  assert.deepEqual(app.session.state.error, notice("errors.requestFailed"));
});

test("an accepted save clears the lost response error while awaiting confirmation", async () => {
  const app = harness();
  app.fail("afterAcceptance");
  await app.session.save();
  assert.equal(app.session.state.item.delivery?.state, "awaiting_confirmation");
  assert.equal(app.session.state.error, null);
  await app.session.refresh();
  assert.equal(app.session.state.error, null);
  assert.equal(app.writes, 1);
});

test("a recovered confirmation supersedes a lost execute response", async () => {
  const app = harness();
  app.fail("afterConfirmation");
  await app.session.save();
  assert.deepEqual(app.calls, ["read", "prepare", "execute:fresh", "read"]);
  assert.equal(app.session.state.item.delivery?.state, "confirmed");
  assert.equal(app.session.state.error, null);
  assert.equal(app.writes, 1);
});

test("a revision conflict during prepare explains why the save stopped", async () => {
  const app = harness();
  app.fail("stale_event");
  await app.session.save();
  assert.deepEqual(app.calls, ["read", "prepare", "read"]);
  assert.equal(app.session.state.item.revision, 2);
  assert.deepEqual(app.session.state.error, notice("delivery.changedBeforeSave"));
});

test("a verification conflict survives a delayed recovery until the replacement advances", async () => {
  let reads = 0;
  const app = harness("provider", async () => {
    if (++reads === 3) throw { status: 503 };
  });
  await app.session.save();
  app.replace();
  app.fail("operation_changed");
  await app.session.reconcile(app.session.state.item);
  assert.equal(app.session.state.checking, true);
  await app.session.refresh();
  await app.session.refresh();
  assert.deepEqual(app.session.state.error, notice("errors.operationChanged"));
  app.complete();
  await app.session.refresh();
  assert.equal(app.session.state.error, null);
});

test("a replacement prepare response can be lost before execution", async () => {
  const app = harness("app");
  await app.session.save();
  app.replace();
  app.fail("prepare");
  await app.session.save();
  assert.equal(app.session.state.item.delivery?.state, "prepared");
  assert.deepEqual(app.session.state.error, notice("errors.requestFailed"));
  assert.equal(app.writes, 0);
});

test("a permission error stays with the same prepared operation", async () => {
  const app = harness("app");
  await app.session.save();
  app.fail("capability_unavailable");
  await app.session.save();
  assert.deepEqual(app.session.state.error, notice("connections.permissionRequired"));
  assert.equal(app.writes, 0);
});

test("a replacement prepared operation does not inherit a permission error", async () => {
  const app = harness("app");
  await app.session.save();
  app.replace();
  app.fail("capability_unavailable");
  await app.session.save();
  const operation = app.session.state.item.delivery;
  assert.ok(operation?.state === "prepared");
  assert.equal(operation.id, "replacement");
  assert.equal(app.session.state.error, null);
  assert.equal(app.writes, 0);
});

for (const failure of ["invalidResponse", "storageUnavailable"] as const) {
  test(`a recovered prepared item keeps the ${failure} notice`, async () => {
    const app = harness();
    app.fail(failure);
    await app.session.save();
    assert.deepEqual(app.calls, ["read", "prepare", "read"]);
    assert.equal(app.session.state.item.delivery?.state, "prepared");
    assert.deepEqual(app.session.state.error, notice(`errors.${failure}`));
  });
}

test("a damaged record supersedes the conflict reported during execution", async () => {
  const app = harness();
  app.fail("damagedAtExecute");
  await app.session.save();
  assert.deepEqual(app.calls, ["read", "prepare", "execute:fresh", "read"]);
  assert.equal(app.session.state.item.delivery?.state, "unavailable");
  assert.equal(app.session.state.error, null);
  assert.equal(app.writes, 0);
});

test("saving a changed item requires reviewing the latest revision first", async () => {
  const app = harness();
  app.edit();
  await app.session.save();
  assert.deepEqual(app.calls, ["read"]);
  assert.equal(app.session.state.item.revision, 2);
  assert.deepEqual(app.session.state.error, notice("delivery.changedBeforeSave"));
  assert.equal(app.writes, 0);

  await app.session.save();
  assert.equal(app.writes, 1);
  assert.equal(app.session.state.error, null);
});

test("verification leaves a damaged save record to the recovery notice", async () => {
  const app = harness();
  await app.session.save();
  app.damageDelivery();
  app.calls.length = 0;
  await app.session.reconcile(app.session.state.item);
  assert.deepEqual(app.calls, ["read"]);
  assert.equal(app.session.state.item.delivery?.state, "unavailable");
  assert.equal(app.session.state.error, null);
});

test("verification stops when the displayed operation has been replaced", async () => {
  const app = harness();
  await app.session.save();
  app.replace();
  app.complete();
  app.calls.length = 0;
  await app.session.reconcile(app.session.state.item);
  assert.deepEqual(app.calls, ["read"]);
  assert.deepEqual(app.session.state.error, notice("errors.operationChanged"));

  await app.session.reconcile(app.session.state.item);
  assert.deepEqual(app.calls, ["read", "read", "reconcile:replacement"]);
  assert.equal(app.writes, 1);
});

test("verification uses the displayed operation even after a background refresh", async () => {
  const app = harness();
  await app.session.save();
  const displayed = app.session.state.item;
  app.replace();
  app.complete();
  await app.session.refresh();
  app.calls.length = 0;

  await app.session.reconcile(displayed);
  assert.deepEqual(app.calls, ["read"]);
  assert.deepEqual(app.session.state.error, notice("errors.operationChanged"));

  await app.session.reconcile(app.session.state.item);
  assert.deepEqual(app.calls, ["read", "read", "reconcile:replacement"]);
});

test("prepare, confirm and recover delivery without replaying an accepted write", async () => {
  const app = harness("app");
  await app.session.save();
  assert.equal(app.writes, 0);
  app.replace();
  await app.session.save();
  assert.equal(app.writes, 0);
  assert.equal(app.session.state.item.delivery?.state, "prepared");
  await app.session.save();
  assert.equal(app.writes, 1);
  assert.deepEqual(
    app.calls.filter((call) => call.startsWith("execute:")),
    ["execute:replacement"],
  );

  const lostPrepare = harness();
  lostPrepare.fail("prepare");
  await lostPrepare.session.save();
  assert.equal(lostPrepare.session.state.item.delivery?.state, "prepared");
  assert.deepEqual(lostPrepare.session.state.error, notice("errors.requestFailed"));
  lostPrepare.online();
  await lostPrepare.session.save();
  assert.equal(lostPrepare.writes, 1);

  const notSent = harness();
  notSent.fail("beforeExecute");
  await notSent.session.save();
  assert.equal(notSent.writes, 0);
  assert.deepEqual(notSent.session.state.error, notice("errors.requestFailed"));
  notSent.online();
  await notSent.session.save();
  assert.equal(notSent.writes, 1);

  const lost = harness();
  lost.fail("execute");
  await lost.session.save();
  assert.equal(lost.writes, 1);
  assert.equal(lost.session.state.checking, true);
  assert.equal(lost.session.state.item.delivery?.state, "prepared");
  lost.online();
  lost.calls.length = 0;
  await lost.session.refresh();
  assert.deepEqual(lost.calls, ["read"]);
  assert.equal(lost.session.state.item.delivery?.state, "awaiting_confirmation");
  await lost.session.save();
  assert.equal(lost.writes, 1);
  assert.equal(lost.calls.includes("prepare"), false);
  lost.complete();
  await lost.session.refresh();
  assert.equal(lost.session.state.item.delivery?.state, "confirmed");
  assert.equal(lost.session.state.checking, false);
});

test("a second save cannot enter the server while the first save is in progress", async () => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let reads = 0;
  const pending = harness("provider", async () => {
    if (++reads === 1) await gate;
  });
  const first = pending.session.save();
  try {
    assert.equal(pending.session.state.busy, true);
    assert.deepEqual(pending.calls, ["read"]);
    await pending.session.save();
    assert.deepEqual(pending.calls, ["read"]);
    assert.equal(pending.writes, 0);
  } finally {
    release();
    await first;
  }
  assert.deepEqual(pending.calls, ["read", "prepare", "execute:fresh"]);
  assert.equal(pending.writes, 1);
  assert.equal(pending.session.state.busy, false);
  assert.equal(pending.session.state.item.delivery?.state, "awaiting_confirmation");
});
