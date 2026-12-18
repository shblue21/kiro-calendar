import assert from "node:assert/strict";
import { test } from "node:test";
import { applySavedItem } from "./records.ts";
import type { CalendarItem } from "./types.ts";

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

test("delivery start and confirmation update permissions without a revision bump", () => {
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
  const started = applySavedItem([pending], awaiting);
  assert.deepEqual(started, [awaiting]);
  assert.equal(applySavedItem(started, pending), started);
  const confirmed: CalendarItem = {
    ...awaiting,
    delivery: { ...operation, state: "confirmed" },
    externalRef: { ...destination, eventId: "remote" },
  };
  const records = applySavedItem(started, confirmed);
  assert.deepEqual(records, [confirmed]);
  assert.deepEqual(applySavedItem([pending], confirmed), [confirmed]);
  assert.equal(applySavedItem(records, awaiting), records);
  assert.equal(applySavedItem(records, pending), records);
  assert.equal(applySavedItem(records, confirmed), records);
});
