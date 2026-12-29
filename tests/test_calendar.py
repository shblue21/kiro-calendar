"""External save flows with real persistence and a fake calendar boundary."""

from __future__ import annotations
import json
import tempfile
import unittest
import uuid
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from threading import Event
from datetime import datetime, timezone
from unicodedata import normalize
from zoneinfo import ZoneInfo
from unittest.mock import patch
from tests.support import (
    use_timezone,
    Services,
    CalendarService,
    CalendarStorage,
    CalendarError,
    FIELDS,
    registry,
    external_calendar,
    load,
    local_time,
)


class CalendarTest(unittest.TestCase):
    def setUp(self):
        use_timezone(self)
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.services, self.service, self.provider = external_calendar(self.tmp.name)
        self.item = self.service.items.create(
            {
                **FIELDS,
                "destination": {"connectionId": "primary", "calendarId": "a"},
                "requestId": str(uuid.uuid4()),
            }
        )

    def prepare(self):
        return self.service.delivery.prepare(self.item["id"], self.item["revision"])

    def test_preference_revision_starts_at_zero_and_advances_on_save(self):
        storage = self.service.storage
        initial = storage.preferences()
        self.assertEqual(initial["revision"], 0)
        legacy = {
            "showCrew": False,
            "defaultDestination": initial["defaultDestination"],
        }
        storage.save_preferences(legacy)
        path = storage.root / "preferences.json"
        original = path.read_bytes()
        self.assertEqual(storage.preferences(), {**legacy, "revision": 0})
        self.assertEqual(path.read_bytes(), original)

        target = {"connectionId": "primary", "calendarId": "a"}
        first = self.service.preferences({"defaultDestination": target})
        self.assertEqual(first["revision"], 1)
        self.assertFalse(first["showCrew"])
        second = self.service.preferences({"showCrew": True})
        self.assertEqual(second, {**first, "showCrew": True, "revision": 2})
        self.assertEqual(CalendarStorage(self.tmp.name).preferences(), second)
        with self.assertRaises(load("domain").DraftError):
            self.service.preferences({"revision": 3})
        self.assertEqual(storage.preferences(), second)

    def test_invalid_preference_revision_is_not_reset(self):
        storage = self.service.storage
        initial = storage.preferences()
        for revision in (None, True, -1, 1.5, "1"):
            with self.subTest(revision=revision):
                storage.save_preferences({**initial, "revision": revision})
                with self.assertRaises(load("domain").StorageUnavailable):
                    self.service.preferences({"showCrew": False})

    def test_connection_selection_persistence_and_schema_boundary(self):
        self.assertEqual(
            self.service.storage.connection("primary"), {"selectedCalendarIds": []}
        )
        target = {"connectionId": "primary", "calendarId": "a"}
        self.service.preferences({"defaultDestination": target})
        self.service.select({"connectionId": "primary", "selectedCalendarIds": ["a"]})
        storage = CalendarStorage(self.tmp.name)
        self.assertEqual(storage.connection("primary"), {"selectedCalendarIds": ["a"]})
        self.assertEqual(storage.preferences()["defaultDestination"], target)
        path = Path(self.tmp.name) / "calendar/connections.json"
        expected = {
            "schemaVersion": 1,
            "connections": {"primary": {"selectedCalendarIds": ["a"]}},
        }
        self.assertEqual(json.loads(path.read_text()), expected)
        for version in [None, 2, True, "1"]:
            with self.subTest(version=version):
                value = {**expected, "schemaVersion": version}
                if version is None:
                    del value["schemaVersion"]
                original = json.dumps(value)
                path.write_text(original)
                with self.assertRaises(load("domain").StorageUnavailable):
                    storage.connection("primary")
                with self.assertRaises(load("domain").StorageUnavailable):
                    storage.save_connection("primary", {"selectedCalendarIds": []})
                self.assertEqual(path.read_text(), original)

    def test_prepare_resolves_provider_once_and_execute_rechecks_permission(self):
        with (
            patch.object(self.provider, "status", wraps=self.provider.status) as status,
            patch.object(
                self.provider, "calendars", wraps=self.provider.calendars
            ) as calendars,
        ):
            op = self.prepare()
            self.assertEqual(status.call_count, 1)
            self.assertEqual(calendars.call_count, 1)
        self.service.delivery.claim(self.item["id"], op["id"])
        denied = {**self.provider.status(), "state": "denied"}
        with patch.object(self.provider, "status", return_value=denied) as status:
            result = self.service.delivery.execute_claimed(self.item["id"], op["id"])
            self.assertEqual(status.call_count, 1)
        self.assertEqual(result["state"], "failed")
        self.assertEqual(self.provider.created, 0)

    def test_confirmation_copy_is_not_part_of_execution_identity(self):
        op = self.prepare()
        self.assertEqual(op["confirmation"], {"mode": "app"})
        # Existing stored requests can contain display fields; only mode is semantic.
        item = self.service.repository.get_item(self.item["id"])
        item["delivery"]["confirmation"].update(
            actionLabel="Old label", pendingMessage="Old copy"
        )
        self.service.repository.save_item(item)
        state = self.provider.status()
        state["confirmation"].update(actionLabel="New label", pendingMessage="New copy")
        with patch.object(self.provider, "status", return_value=state):
            self.assertEqual(self.prepare()["id"], op["id"])
            self.service.delivery.claim(self.item["id"], op["id"])
            self.assertEqual(
                self.service.delivery.execute_claimed(self.item["id"], op["id"])[
                    "state"
                ],
                "confirmed",
            )
        self.assertEqual(self.provider.created, 1)

    def test_confirmation_mode_change_still_blocks_execution(self):
        op = self.prepare()
        self.service.delivery.claim(self.item["id"], op["id"])
        state = self.provider.status()
        state["confirmation"] = {"mode": "provider"}
        with patch.object(self.provider, "status", return_value=state):
            result = self.service.delivery.execute_claimed(self.item["id"], op["id"])
        self.assertEqual(result["state"], "failed")
        self.assertEqual(result["error"]["code"], "connection_changed")
        self.assertEqual(self.provider.created, 0)

    def test_text_limits_count_code_points(self):
        domain = load("calendar_domain")
        for title in ["a" * 120, "😀" * 120, "e\u0301" * 60]:
            with self.subTest(title=title):
                value = domain.event_payload(
                    {**FIELDS, "title": title, "notes": "😀" * 2000}
                )
                self.assertEqual(value["title"], title)
                with self.assertRaises(ValueError):
                    domain.event_payload({**FIELDS, "title": title + "a"})
        with self.assertRaises(ValueError):
            domain.event_payload({**FIELDS, "notes": "😀" * 2001})

    def test_concurrent_claims_only_one_executes(self):
        op = self.prepare()
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(
                pool.map(
                    lambda _: self.service.delivery.claim(self.item["id"], op["id"]),
                    range(4),
                )
            )
        self.assertEqual(sum(claimed for _, claimed in results), 1)
        result = self.service.delivery.execute_claimed(self.item["id"], op["id"])
        self.assertEqual(result["state"], "confirmed")
        with self.assertRaises(CalendarError):
            self.prepare()
        with self.assertRaises(CalendarError):
            self.service.items.dismiss(
                self.item["id"], {"revision": self.item["revision"]}
            )
        self.assertFalse(self.service.delivery.claim(self.item["id"], op["id"])[1])
        self.assertEqual(self.provider.created, 1)

    def test_interrupted_claim_recovers_only_after_provider_seals_old_operation(self):
        op = self.prepare()
        self.assertTrue(self.service.delivery.claim(self.item["id"], op["id"])[1])
        # Restart after claim, before dispatch. The frozen intent remains immutable.
        self.service = CalendarService(
            Services(self.tmp.name).repository,
            CalendarStorage(self.tmp.name),
            registry(self.provider),
        )
        self.assertFalse(self.service.delivery.claim(self.item["id"], op["id"])[1])
        with self.assertRaises(CalendarError):
            self.prepare()
        self.provider.verify = {"state": "cancelled"}
        result = self.service.delivery.reconcile(self.item["id"], op["id"])
        self.assertEqual(result["state"], "cancelled")
        # A delayed worker does not dispatch an already cancelled operation.
        self.assertEqual(
            self.service.delivery.execute_claimed(self.item["id"], op["id"])["state"],
            "cancelled",
        )
        self.assertEqual(self.provider.created, 0)
        fresh = self.prepare()
        self.assertNotEqual(fresh["id"], op["id"])
        self.assertTrue(self.service.delivery.claim(self.item["id"], fresh["id"])[1])
        self.assertEqual(
            self.service.delivery.execute_claimed(self.item["id"], fresh["id"])[
                "state"
            ],
            "confirmed",
        )
        self.assertEqual(self.provider.created, 1)

    def test_external_event_projection_preserves_origin_and_partial_warnings(self):
        op = self.prepare()
        self.service.delivery.claim(self.item["id"], op["id"])
        result = self.service.delivery.execute_claimed(self.item["id"], op["id"])
        self.service.select({"connectionId": "primary", "selectedCalendarIds": ["a"]})
        self.provider.events = lambda *_: {
            "events": [
                {
                    **result["event"],
                    "start": local_time("2030-01-02T12:00:00"),
                    "end": local_time("2030-01-02T13:00:00"),
                }
            ]
        }
        linked = self.service.events("2030-01-01T00:00:00Z", "2030-01-04T00:00:00Z")[
            "events"
        ][0]
        self.assertEqual(linked["itemId"], self.item["id"])
        self.assertEqual(linked["origin"], self.item["origin"])
        self.assertEqual(
            linked["connectionName"], {"kind": "custom", "text": "Test account"}
        )
        warnings = [
            {"calendarId": "a", "code": "events_truncated", "limit": 5000},
            {"calendarId": "b", "code": "calendar_missing"},
        ]
        self.provider.events = lambda *_: {
            "events": [result["event"]],
            "errors": warnings,
            "truncated": True,
        }
        partial = self.service.events("2030-01-01T00:00:00Z", "2030-01-04T00:00:00Z")
        self.assertEqual(len(partial["events"]), 1)
        self.assertEqual(
            partial["errors"], [{**w, "connectionId": "primary"} for w in warnings]
        )
        self.assertEqual(
            self.services.calendar().connections.get("apple-local").display_name(),
            {"kind": "system", "key": "appleLocal"},
        )

    def test_busy_reconciliation_leaves_the_saved_record_untouched(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        event = {
            **op["payload"],
            "eventId": "remote-1",
            "calendarId": "a",
            "allDay": False,
            "recurring": False,
        }
        confirmed = {"state": "confirmed", "event": event}
        changed = {
            "state": "unknown",
            "error": {"code": "event_changed", "message": "Changed"},
        }
        for previous, expected_state, expected_verification in [
            (None, "awaiting_confirmation", None),
            ({"state": "unknown"}, "unknown", None),
            (confirmed, "confirmed", None),
            (changed, "confirmed", changed),
            (confirmed, "confirmed", confirmed),
        ]:
            with self.subTest(state=expected_state, verification=expected_verification):
                if previous:
                    self.provider.verify = previous
                    delivery.reconcile(key, op["id"])
                before = delivery.snapshot(key, op["id"])
                self.assertEqual(before["operation"]["state"], expected_state)
                self.assertEqual(
                    before["operation"].get("verification"), expected_verification
                )

                self.provider.verify = {"state": "awaiting_confirmation"}
                with patch.object(delivery.repository, "save_item") as save:
                    result = delivery.reconcile(key, op["id"])
                    save.assert_not_called()
                self.assertEqual(result, before["operation"])
                self.assertEqual(delivery.snapshot(key, op["id"]), before)

    def test_reconciliation_started_before_confirmation_cannot_add_a_verification(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])

        def finish_save_during_read(_):
            delivery.execute_claimed(key, op["id"])
            return {"state": "unknown"}

        with patch.object(
            self.provider, "reconcile", side_effect=finish_save_during_read
        ):
            result = delivery.reconcile(key, op["id"])
        self.assertEqual(result["state"], "confirmed")
        self.assertNotIn("verification", result)
        self.assertNotIn("verifiedAt", result)
        self.assertEqual(self.provider.created, 1)

    def test_late_verification_cannot_replace_a_newer_result(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        receipt = delivery.execute_claimed(key, op["id"])
        confirmed = {"state": "confirmed", "event": receipt["event"]}
        unknown = {"state": "unknown"}
        clock = load("delivery_service")
        for minute, (first, second) in enumerate(
            [(unknown, confirmed), (confirmed, unknown)]
        ):
            with self.subTest(newer=second["state"]):
                earlier = f"2030-01-02T10:{minute:02d}:00+00:00"
                later = f"2030-01-02T10:{minute:02d}:01+00:00"

                def finish_newer_check(_):
                    with patch.object(self.provider, "reconcile", return_value=second):
                        delivery.reconcile(key, op["id"])
                    return first

                with (
                    patch.object(clock, "now", side_effect=[earlier, later]),
                    patch.object(
                        self.provider, "reconcile", side_effect=finish_newer_check
                    ),
                ):
                    result = delivery.reconcile(key, op["id"])
                self.assertEqual(result["verification"], second)
                self.assertEqual(result["verifiedAt"], later)
                self.assertEqual(delivery.snapshot(key, op["id"])["operation"], result)
        self.assertEqual(self.provider.created, 1)

    def test_newer_verification_can_finish_after_an_overlapping_older_check(self):
        key = self.item["id"]
        delivery = self.service.delivery
        operation_id = self.prepare()["id"]
        delivery.claim(key, operation_id)
        receipt = delivery.execute_claimed(key, operation_id)
        confirmed = {"state": "confirmed", "event": receipt["event"]}
        entered, release = Event(), Event()

        def older_check(_):
            entered.set()
            self.assertTrue(release.wait(5))
            return {"state": "unknown"}

        def newer_check(_):
            release.set()
            self.assertEqual(older.result(5)["verification"]["state"], "unknown")
            return confirmed

        times = ["2030-01-02T10:00:00+00:00", "2030-01-02T10:00:01+00:00"]
        with (
            ThreadPoolExecutor(max_workers=1) as pool,
            patch.object(load("delivery_service"), "now", side_effect=times),
        ):
            with patch.object(self.provider, "reconcile", side_effect=older_check):
                older = pool.submit(delivery.reconcile, key, operation_id)
                self.assertTrue(entered.wait(5))
            with patch.object(self.provider, "reconcile", side_effect=newer_check):
                result = delivery.reconcile(key, operation_id)
        self.assertEqual(result["verification"], confirmed)
        self.assertEqual(result["verifiedAt"], times[1])
        self.assertEqual(delivery.snapshot(key, operation_id)["operation"], result)

    def test_verification_starts_after_the_permission_check(self):
        key = self.item["id"]
        delivery = self.service.delivery
        operation_id = self.prepare()["id"]
        delivery.claim(key, operation_id)
        receipt = delivery.execute_claimed(key, operation_id)
        status = self.provider.status()
        confirmed = {"state": "confirmed", "event": receipt["event"]}
        self.provider.verify = {"state": "unknown"}

        def delayed_status():
            with patch.object(self.provider, "status", return_value=status):
                first = delivery.reconcile(key, operation_id)
            self.assertEqual(first["verification"]["state"], "unknown")
            self.provider.verify = confirmed
            return status

        times = ["2030-01-02T10:00:00+00:00", "2030-01-02T10:00:01+00:00"]
        with (
            patch.object(load("delivery_service"), "now", side_effect=times),
            patch.object(self.provider, "status", side_effect=delayed_status),
        ):
            result = delivery.reconcile(key, operation_id)
        self.assertEqual(result["verification"], confirmed)
        self.assertEqual(result["verifiedAt"], times[1])
        self.assertEqual(delivery.snapshot(key, operation_id)["operation"], result)

    def test_sequential_verification_survives_clock_rollback(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        receipt = delivery.execute_claimed(key, op["id"])
        clock = load("delivery_service")
        self.provider.verify = {"state": "unknown"}
        with patch.object(clock, "now", return_value="2030-01-02T10:10:00+00:00"):
            delivery.reconcile(key, op["id"])
        self.provider.verify = {"state": "confirmed", "event": receipt["event"]}
        with patch.object(clock, "now", return_value="2030-01-02T10:00:00+00:00"):
            result = delivery.reconcile(key, op["id"])
        self.assertEqual(result["verification"], self.provider.verify)

    def test_stale_reconcile_cannot_undo_terminal_cancellation_or_failure(self):
        # A read started before completion cannot undo terminal cancellation/failure.
        for terminal in ["cancelled", "failed"]:
            with self.subTest(terminal=terminal):
                self.item = self.service.items.create(
                    {
                        **FIELDS,
                        "destination": {"connectionId": "primary", "calendarId": "a"},
                        "requestId": str(uuid.uuid4()),
                    }
                )
                op = self.prepare()
                self.service.delivery.claim(self.item["id"], op["id"])
                entered, release = Event(), Event()

                def stale_read(_):
                    entered.set()
                    release.wait(5)
                    return {"state": "unknown"}

                self.provider.reconcile = stale_read
                self.provider.create = lambda _: {"state": terminal}
                with ThreadPoolExecutor() as pool:
                    future = pool.submit(
                        self.service.delivery.reconcile, self.item["id"], op["id"]
                    )
                    try:
                        self.assertTrue(entered.wait(5))
                        self.assertEqual(
                            self.service.delivery.execute_claimed(
                                self.item["id"], op["id"]
                            )["state"],
                            terminal,
                        )
                    finally:
                        release.set()
                    self.assertEqual(future.result()["state"], terminal)
                self.assertIn(
                    "submit",
                    load("entry_policy").actions(
                        self.service.repository.get_item(self.item["id"])
                    ),
                )

    def test_timezone_change_supersedes_prepared_operation(self):
        old = self.prepare()
        target_zone = "UTC" if FIELDS["timezone"] != "UTC" else "America/New_York"
        with patch.object(
            load("delivery_service"), "system_timezone", return_value=target_zone
        ):
            fresh = self.prepare()
            self.assertNotEqual(old["id"], fresh["id"])
            expected_start = (
                datetime.fromisoformat(FIELDS["start"])
                .astimezone(ZoneInfo(target_zone))
                .isoformat()
            )
            self.assertEqual(fresh["payload"]["start"], expected_start)
            self.assertEqual(fresh["payload"]["timezone"], target_zone)
            with self.assertRaises(CalendarError):
                self.service.delivery.claim(self.item["id"], old["id"])
            self.assertTrue(
                self.service.delivery.claim(self.item["id"], fresh["id"])[1]
            )

    def test_unknown_outcome_blocks_new_write_and_can_reconcile(self):
        op = self.prepare()
        self.service.delivery.claim(self.item["id"], op["id"])
        self.provider.fail = CalendarError(
            "unexpected_provider_error", "failure after dispatch"
        )
        self.assertEqual(
            self.service.delivery.execute_claimed(self.item["id"], op["id"])["state"],
            "unknown",
        )
        self.service = CalendarService(
            Services(self.tmp.name).repository,
            CalendarStorage(self.tmp.name),
            registry(self.provider),
        )
        with self.assertRaises(CalendarError):
            self.service.items.edit(self.item["id"], {**FIELDS, "revision": 1})
        with self.assertRaises(CalendarError):
            self.service.items.dismiss(
                self.item["id"], {"revision": self.item["revision"]}
            )
        with self.assertRaises(CalendarError):
            self.prepare()
        self.assertFalse(self.service.delivery.claim(self.item["id"], op["id"])[1])
        self.provider.fail = None
        self.provider.verify = {"state": "cancelled"}
        self.assertEqual(
            self.service.delivery.reconcile(self.item["id"], op["id"])["state"],
            "cancelled",
        )
        removed = self.service.items.set_deleted(
            self.item["id"], {"revision": self.item["revision"]}, True
        )
        self.item = self.service.items.set_deleted(
            self.item["id"], {"revision": removed["revision"]}, False
        )
        corrected = self.service.items.edit(
            self.item["id"],
            {**FIELDS, "revision": self.item["revision"], "title": "Corrected"},
        )
        with self.assertRaises(CalendarError):
            self.service.delivery.claim(self.item["id"], op["id"])
        new = self.service.delivery.prepare(corrected["id"], corrected["revision"])
        local = self.service.items.edit(
            corrected["id"],
            {
                **FIELDS,
                "revision": corrected["revision"],
                "destination": {"connectionId": "crew", "calendarId": "default"},
            },
        )
        with self.assertRaises(CalendarError):
            self.service.delivery.claim(local["id"], new["id"])
        removed = self.service.items.set_deleted(
            local["id"], {"revision": local["revision"]}, True
        )
        self.assertTrue(removed["deletedAt"])

    def test_mismatched_readback_never_reports_confirmed(self):
        for override in [
            {"eventId": "   "},
            {"calendarId": "b"},
            {"start": local_time("2030-01-02T12:00:00")},
            {"notes": "changed"},
            {"allDay": None},
            {"recurring": 0},
            {"recurring": True},
        ]:
            with self.subTest(override=override):
                item = self.service.items.create(
                    {
                        **FIELDS,
                        "destination": self.item["destination"],
                        "requestId": str(uuid.uuid4()),
                    }
                )
                self.provider.event_override = override
                delivery = self.service.delivery
                key = item["id"]
                op = delivery.prepare(key, item["revision"])
                delivery.claim(key, op["id"])
                result = delivery.execute_claimed(key, op["id"])
                item = delivery.snapshot(key, op["id"])["item"]
                self.assertEqual(result["state"], "unknown")
                self.assertNotIn("externalRef", item)
                self.assertNotIn("submit", item["actions"])

    def test_readback_accepts_canonically_equivalent_title_and_notes(self):
        matches = load("calendar_domain").matches_saved_event
        op = self.prepare()
        op["payload"]["notes"] = "카페"
        event = {
            **op["payload"],
            "eventId": "remote-1",
            "calendarId": "a",
            "allDay": False,
            "recurring": False,
        }
        for field in ("title", "notes"):
            with self.subTest(field=field):
                text = event[field]
                self.assertTrue(matches(op, {**event, field: normalize("NFD", text)}))
                for changed in (text + " ", text + "!", None, 0):
                    self.assertFalse(matches(op, {**event, field: changed}))

    def test_mismatched_readback_keeps_provider_error_without_the_wrong_event(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        error = {"code": "event_changed", "message": "Changed after saving"}
        event = {
            **op["payload"],
            "eventId": "remote-1",
            "calendarId": "a",
            "allDay": False,
            "recurring": False,
        }
        mismatch = {
            "state": "confirmed",
            "event": {**event, "title": "Changed"},
            "error": error,
        }
        with patch.object(self.provider, "create", return_value=mismatch):
            result = delivery.execute_claimed(key, op["id"])
        self.assertEqual(result["state"], "unknown")
        self.assertEqual(result.get("error"), error)
        self.assertNotIn("event", result)

        self.provider.verify = {"state": "confirmed", "event": event}
        receipt = delivery.reconcile(key, op["id"])
        self.provider.verify = mismatch
        verified = delivery.reconcile(key, op["id"])
        self.assertEqual(verified["verification"], {"state": "unknown", "error": error})
        self.assertEqual(verified["event"], receipt["event"])

    def test_reconciliation_requires_explicit_single_event_flags(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        event = {"eventId": "remote-1", "calendarId": "a", **op["payload"]}
        self.provider.verify = {"state": "confirmed", "event": event}
        result = delivery.reconcile(key, op["id"])
        self.assertEqual(result["state"], "unknown")
        self.assertNotIn("externalRef", delivery.snapshot(key, op["id"])["item"])

        event.update(allDay=False, recurring=False)
        self.assertEqual(delivery.reconcile(key, op["id"])["state"], "confirmed")
        self.assertEqual(self.provider.created, 0)

    def test_verification_checks_the_original_event_without_replacing_the_receipt(self):
        key = self.item["id"]
        delivery = self.service.delivery
        op = self.prepare()
        delivery.claim(key, op["id"])
        receipt = delivery.execute_claimed(key, op["id"])
        original = delivery.snapshot(key, op["id"])["item"]["externalRef"]
        for override in [
            {"eventId": "another-event"},
            {"calendarId": "b"},
            {"title": "Changed"},
            {"notes": "Changed"},
            {"start": "invalid"},
            {"end": local_time("2030-01-02T12:00:00")},
            {"allDay": True},
            {"recurring": True},
        ]:
            with self.subTest(override=override):
                self.provider.verify = {
                    "state": "confirmed",
                    "event": {**receipt["event"], **override},
                }
                result = delivery.reconcile(key, op["id"])
                self.assertEqual(result["verification"]["state"], "unknown")
                self.assertEqual(result["state"], "confirmed")
                self.assertEqual(result["event"], receipt["event"])
                self.assertEqual(result["confirmedAt"], receipt["confirmedAt"])
                item = delivery.snapshot(key, op["id"])["item"]
                self.assertEqual(item["externalRef"], original)
                self.assertNotIn("submit", item["actions"])

                self.provider.verify = {
                    "state": "confirmed",
                    "event": receipt["event"],
                }
                result = delivery.reconcile(key, op["id"])
                self.assertEqual(result["verification"]["state"], "confirmed")
        self.assertEqual(self.provider.created, 1)

    def test_readback_compares_instants_at_whole_second_precision(self):
        self.item = self.service.items.create(
            {
                **FIELDS,
                "start": local_time("2030-01-02T10:00:00.123456"),
                "end": local_time("2030-01-02T11:00:00.654321"),
                "destination": {"connectionId": "primary", "calendarId": "a"},
                "requestId": str(uuid.uuid4()),
            }
        )
        self.assertEqual(self.item["start"], local_time("2030-01-02T10:00:00"))
        self.provider.event_override = {
            name: datetime.fromisoformat(self.item[name])
            .astimezone(timezone.utc)
            .isoformat()
            .replace("+00:00", "Z")
            for name in ("start", "end")
        }
        op = self.prepare()
        self.service.delivery.claim(self.item["id"], op["id"])
        self.assertEqual(
            self.service.delivery.execute_claimed(self.item["id"], op["id"])["state"],
            "confirmed",
        )
        with self.assertRaises(load("domain").DraftError):
            load("calendar_domain").event_payload(
                {
                    **FIELDS,
                    "start": local_time("2030-01-02T10:00:00.100000"),
                    "end": local_time("2030-01-02T10:00:00.900000"),
                }
            )

    def test_external_success_local_record_failure_keeps_write_locked(self):
        op = self.prepare()
        self.service.delivery.claim(self.item["id"], op["id"])
        failure = load("domain").StorageUnavailable("disk full")
        with patch.object(self.service.repository, "save_item", side_effect=failure):
            with self.assertRaises(type(failure)):
                self.service.delivery.execute_claimed(self.item["id"], op["id"])
        snapshot = self.service.delivery.snapshot(self.item["id"], op["id"])
        self.assertEqual(snapshot["operation"]["state"], "awaiting_confirmation")
        self.assertFalse(self.service.delivery.claim(self.item["id"], op["id"])[1])
        with self.assertRaises(CalendarError):
            self.prepare()

    def test_native_delivery_envelope_preserves_outcome_and_diagnostics(self):
        import json

        apple = load("apple_provider").AppleCalendarProvider(
            Path(self.tmp.name), Path(self.tmp.name)
        )
        response = {}

        def respond(args, **kwargs):
            Path(args[-1]).with_name("response.json").write_text(json.dumps(response))

        with (
            patch("platform.system", return_value="Darwin"),
            patch("platform.mac_ver", return_value=("14.0", "", "")),
            patch.object(apple, "_require_build"),
            patch("subprocess.run", side_effect=respond),
            patch.object(self.provider, "create", side_effect=apple.create),
        ):
            for response, expected in [
                (
                    {
                        "state": "unknown",
                        "error": {
                            "code": "event_changed",
                            "message": "Saved event changed",
                        },
                    },
                    "unknown",
                ),
                (
                    {
                        "state": "failed",
                        "error": {"code": "read_only", "message": "No write occurred"},
                    },
                    "failed",
                ),
                ({"state": "cancelled"}, "cancelled"),
                (
                    {
                        "error": {
                            "code": "unexpected_failure",
                            "message": "No outcome supplied",
                        }
                    },
                    "unknown",
                ),
            ]:
                with self.subTest(response=response):
                    self.item = self.service.items.create(
                        {
                            **FIELDS,
                            "destination": {
                                "connectionId": "primary",
                                "calendarId": "a",
                            },
                            "requestId": str(uuid.uuid4()),
                        }
                    )
                    op = self.prepare()
                    self.service.delivery.claim(self.item["id"], op["id"])
                    result = self.service.delivery.execute_claimed(
                        self.item["id"], op["id"]
                    )
                    self.assertEqual(result["state"], expected)
                    actions = load("entry_policy").actions(
                        self.service.repository.get_item(self.item["id"])
                    )
                    self.assertEqual(
                        "submit" in actions, expected in {"failed", "cancelled"}
                    )
                    if expected == "unknown":
                        with self.assertRaises(CalendarError):
                            self.prepare()
            # A confirmed receipt remains confirmed; changed-event diagnostics are retained.
            response = {
                "state": "confirmed",
                "event": {
                    "eventId": "remote-1",
                    "calendarId": "a",
                    **op["payload"],
                    "allDay": False,
                    "recurring": False,
                },
            }
            with patch.object(self.provider, "reconcile", side_effect=apple.reconcile):
                self.service.delivery.reconcile(self.item["id"], op["id"])
                response = {
                    "state": "unknown",
                    "error": {
                        "code": "event_changed",
                        "message": "Changed after saving",
                    },
                }
                result = self.service.delivery.reconcile(self.item["id"], op["id"])
                self.assertEqual(result["state"], "confirmed")
                self.assertEqual(result["verification"], response)
