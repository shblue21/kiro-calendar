import assert from "node:assert/strict";
import { test } from "node:test";
import { applySavedItem, selectPreferences } from "./records.ts";
import { CREW_DESTINATION, type CalendarItem } from "./types.ts";

const legacy = { defaultDestination: CREW_DESTINATION, showCrew: true };
const visible = { ...legacy, revision: 1 };
const hidden = { ...legacy, revision: 2, showCrew: false };

test("superseded responses cannot establish initial calendar visibility", () => {
  assert.equal(selectPreferences(null, visible, true), null);
  assert.equal(selectPreferences(null, legacy, true), null);
  assert.equal(selectPreferences(null, hidden, false), hidden);
});

test("after initial load the newer preference revision wins in either order", () => {
  for (const superseded of [true, false]) {
    assert.equal(selectPreferences(hidden, visible, superseded), hidden);
    assert.equal(selectPreferences(visible, hidden, superseded), hidden);
  }
});

test("legacy responses cannot replace versioned preferences", () => {
  const initial = { ...hidden, revision: 0 };
  assert.equal(selectPreferences(null, legacy, false), legacy);
  assert.equal(selectPreferences(legacy, initial, false), initial);
  assert.equal(selectPreferences(initial, legacy, false), initial);
  const older = { ...legacy, showCrew: false };
  assert.equal(selectPreferences(legacy, older, true), legacy);
});

const item: CalendarItem = {
  id: "event",
  revision: 1,
  title: "Review",
  start: "2026-12-18T09:00:00Z",
  timezone: "UTC",
  reason: "",
  status: "confirmed",
  source: "direct",
  destination: { connectionId: "crew", calendarId: "default" },
  actions: ["edit", "delete"],
  origin: { sessionKey: "calendar:manual", identitySource: "dashboard" },
};

test("new items are prepended and edits preserve order without mutating the list", () => {
  const other = { ...item, id: "other" };
  const records = applySavedItem([item], other);
  assert.deepEqual(records, [other, item]);
  const edit = { ...item, revision: 2, title: "Updated" };
  const next = applySavedItem(records, edit);
  assert.deepEqual(next, [other, edit]);
  assert.equal(next[0], other);
  assert.equal(records[1], item);
  assert.equal(applySavedItem(next, edit), next);
});

test("late responses cannot undo a deletion or a restore", () => {
  const deleted: CalendarItem = {
    ...item,
    revision: 2,
    deletedAt: item.start,
    actions: ["restore"],
  };
  const trash = applySavedItem([item], deleted);
  assert.deepEqual(trash[0].actions, ["restore"]);
  assert.equal(applySavedItem(trash, item), trash);
  const restored = applySavedItem(trash, { ...item, revision: 3 });
  assert.equal(restored[0].deletedAt, undefined);
  assert.deepEqual(restored[0].actions, ["edit", "delete"]);
  assert.equal(applySavedItem(restored, deleted), restored);
});

function deliveryItems() {
  const destination = { connectionId: "apple-local", calendarId: "work" };
  const pending: CalendarItem = {
    ...item,
    destination,
    actions: ["edit", "delete", "retarget", "submit"],
  };
  const operation = {
    id: "op",
    itemId: item.id,
    itemRevision: item.revision,
    target: destination,
    canReconcile: true,
    calendarTitle: "Work",
    sourceTitle: "Account",
    payload: {
      title: item.title,
      start: item.start,
      end: "2026-12-18T10:00:00Z",
      timezone: item.timezone,
      notes: "",
    },
  };
  const awaiting: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "awaiting_confirmation" },
    actions: ["reconcile"],
  };
  return { pending, operation, awaiting };
}

test("delivery start and confirmation update permissions without a revision bump", () => {
  const { pending, operation, awaiting } = deliveryItems();
  const started = applySavedItem([pending], awaiting);
  assert.deepEqual(started, [awaiting]);
  assert.equal(applySavedItem(started, pending), started);
  const confirmed: CalendarItem = {
    ...awaiting,
    delivery: { ...operation, state: "confirmed" },
    externalRef: { ...pending.destination, eventId: "remote" },
  };
  const records = applySavedItem(started, confirmed);
  assert.deepEqual(records, [confirmed]);
  assert.deepEqual(applySavedItem([pending], confirmed), [confirmed]);
  assert.equal(applySavedItem(records, awaiting), records);
  assert.equal(applySavedItem(records, pending), records);
  assert.equal(applySavedItem(records, confirmed), records);
  assert.equal(applySavedItem(records, awaiting, confirmed), records);
});

test("delivery changes update actions when the list still matches the panel", () => {
  const { pending, operation, awaiting } = deliveryItems();
  const prepared: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "prepared" },
  };
  const started = applySavedItem([prepared], awaiting, structuredClone(prepared));
  assert.deepEqual(started, [awaiting]);
  const cancelled: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "cancelled" },
  };
  const stopped = applySavedItem(started, cancelled, awaiting);
  assert.deepEqual(stopped, [cancelled]);
  const retry: CalendarItem = {
    ...awaiting,
    delivery: { ...operation, id: "retry", state: "awaiting_confirmation" },
  };
  const retried = applySavedItem(stopped, retry, cancelled);
  assert.deepEqual(retried, [retry]);
  assert.equal(applySavedItem(retried, cancelled, awaiting), retried);
});

test("cancellation still applies after a refresh changes only the operation timestamp", () => {
  const { pending, operation, awaiting } = deliveryItems();
  const waiting = { ...operation, state: "awaiting_confirmation" as const };
  const before = { ...waiting, updatedAt: "2026-12-18T09:00:00Z" };
  const refreshed = { ...waiting, updatedAt: "2026-12-18T09:01:00Z" };
  const cancelled: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "cancelled" },
  };
  const records = applySavedItem([{ ...awaiting, delivery: refreshed }], cancelled, {
    ...awaiting,
    delivery: before,
  });
  assert.deepEqual(records, [cancelled]);
});

test("failure still applies when the list observed the intermediate waiting state", () => {
  const { pending, operation, awaiting } = deliveryItems();
  const prepared: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "prepared" },
  };
  const failed: CalendarItem = {
    ...pending,
    delivery: { ...operation, state: "failed" },
  };
  assert.deepEqual(applySavedItem([awaiting], failed, prepared), [failed]);
});

test("an unknown outcome ignores late waiting responses but accepts cancellation or failure", () => {
  const { pending, operation, awaiting } = deliveryItems();
  const unknown: CalendarItem = {
    ...awaiting,
    delivery: { ...operation, state: "unknown" },
  };
  const records = applySavedItem([awaiting], unknown, awaiting);
  assert.deepEqual(records, [unknown]);
  assert.equal(applySavedItem(records, awaiting, pending), records);
  assert.equal(applySavedItem(records, awaiting), records);
  for (const state of ["cancelled", "failed"] as const) {
    const result = { ...pending, delivery: { ...operation, state } };
    assert.deepEqual(applySavedItem(records, result, awaiting), [result]);
  }
});
