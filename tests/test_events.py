"""Core local calendar flows with real file storage."""

import json
import tempfile
import unittest
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch
from tests.support import use_timezone, Services, CalendarError, FIELDS, ORIGIN, load

CREW = {"connectionId": "crew", "calendarId": "default"}
StorageUnavailable = load("domain").StorageUnavailable


class EventTests(unittest.TestCase):
    def setUp(self):
        use_timezone(self)
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.services = Services(self.root)
        self.service = self.services.calendar()

    def fields(self):
        return {
            **FIELDS,
            "notes": "첫 줄\n둘째 줄",
            "destination": CREW,
            "requestId": str(uuid.uuid4()),
        }

    def test_create_edit_delete_restore_and_restart(self):
        fields = self.fields()
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(
                pool.map(lambda _: self.service.items.create(fields), range(4))
            )
        self.assertEqual(len({r["id"] for r in results}), 1)
        item = results[0]
        self.assertEqual(item["status"], "confirmed")
        self.assertEqual(item["notes"], fields["notes"])
        edited = self.service.items.edit(
            item["id"], {**FIELDS, "title": "수정", "revision": 1}
        )
        with self.assertRaises(CalendarError):
            self.service.items.edit(item["id"], {**FIELDS, "revision": 1})
        deleted = self.service.items.set_deleted(
            item["id"], {"revision": edited["revision"]}, True
        )
        self.assertTrue(deleted["deletedAt"])
        self.assertEqual(
            self.service.items.create(fields), deleted
        )  # Replay cannot resurrect.
        restored = self.service.items.set_deleted(
            item["id"], {"revision": deleted["revision"]}, False
        )
        self.assertFalse(restored["deletedAt"])
        self.assertEqual(restored["title"], "수정")
        self.assertEqual(Services(self.root).repository.get_item(item["id"]), restored)

    def test_missing_reason_defaults_only_in_the_response(self):
        item = self.service.items.create(self.fields())
        del item["reason"]
        repo = self.services.repository
        repo.save_item(item)
        path = repo.item_path(item["id"])
        original = path.read_bytes()
        draft, _ = self.services.drafts.create(
            {**FIELDS, "reason": "회의 준비"}, ORIGIN
        )

        result = self.service.list_items()
        self.assertEqual(result["errors"], [])
        self.assertEqual(
            {row["id"]: row["reason"] for row in result["items"]},
            {item["id"]: "", draft["id"]: "회의 준비"},
        )
        self.assertEqual(path.read_bytes(), original)

    def test_invalid_event_end_is_isolated(self):
        repo = self.services.repository
        healthy = self.service.items.create(self.fields())
        item = self.service.items.create(self.fields())
        path = repo.item_path(item["id"])
        del item["end"]
        for fields in (
            {},
            {"end": None},
            {"end": ""},
            {"end": item["start"]},
            {"start": FIELDS["end"], "end": FIELDS["start"]},
        ):
            with self.subTest(fields=fields):
                repo.save_item({**item, **fields})
                original = path.read_bytes()
                rows = self.service.list_items()
                self.assertEqual([row["id"] for row in rows["items"]], [healthy["id"]])
                self.assertEqual([e["itemId"] for e in rows["errors"]], [item["id"]])
                with self.assertRaises(StorageUnavailable):
                    repo.items(strict=True)
                self.assertEqual(path.read_bytes(), original)

    def test_drafts_without_end_remain_readable(self):
        fields = FIELDS.copy()
        del fields["end"]
        draft, _ = self.services.drafts.create(fields, ORIGIN)
        self.assertIsNone(draft["end"])
        self.assertEqual(self.services.repository.items(strict=True), [draft])
        dismissed = self.service.items.dismiss(
            draft["id"], {"revision": draft["revision"]}
        )
        self.assertEqual(self.services.repository.items(strict=True), [dismissed])

    def test_delivery_faults_do_not_hide_healthy_local_items(self):
        local = self.service.items.create(self.fields())
        legacy = self.root / "calendar/operations"
        legacy.mkdir()
        (legacy / ("a" * 32 + ".json")).write_text("{broken")
        self.assertEqual(len(self.service.list_items()["items"]), 1)
        external = self.services.drafts.create(
            {**FIELDS, "title": "Broken external"}, ORIGIN
        )[0]
        external.update(
            status="confirmed",
            destination={"connectionId": "apple-local", "calendarId": "a"},
            delivery={"state": ["broken"]},
        )
        self.services.repository.save_item(external)
        rows = self.service.list_items()
        broken = next(i for i in rows["items"] if i["id"] == external["id"])
        self.assertEqual(broken["delivery"]["state"], "unavailable")
        self.assertEqual(broken["actions"], [])
        for invalid in [None, [], 42, "invalid timestamp"]:
            with self.subTest(createdAt=invalid):
                self.services.repository.save_item({**external, "createdAt": invalid})
                rows = self.service.list_items()
                self.assertEqual([i["id"] for i in rows["items"]], [local["id"]])
                self.assertEqual(len(rows["errors"]), 1)
                with self.assertRaises(StorageUnavailable):
                    self.services.repository.items(strict=True)
        self.services.repository.item_path(external["id"]).write_text("{broken")
        rows = self.service.list_items()
        self.assertEqual([i["id"] for i in rows["items"]], [local["id"]])
        self.assertEqual(len(rows["errors"]), 1)

    def test_accept_proposal_once_without_changing_identity(self):
        proposal = self.services.drafts.create(FIELDS, ORIGIN)[0]
        fields = {**self.fields(), "revision": 1}
        accepted = self.service.items.accept(proposal["id"], fields)
        self.assertEqual(accepted["id"], proposal["id"])
        self.assertEqual(accepted["origin"], proposal["origin"])
        self.assertEqual(accepted["status"], "confirmed")
        self.assertEqual(self.service.items.accept(proposal["id"], fields), accepted)
        self.assertTrue(
            all(i["status"] != "proposed" for i in self.service.list_items()["items"])
        )
        self.assertEqual(len(self.services.repository.items()), 1)

    def test_lost_acceptance_id_blocks_new_saves_without_hiding_items(self):
        repo = self.services.repository
        draft, _ = self.services.drafts.create(FIELDS, ORIGIN)
        other, _ = self.services.drafts.create({**FIELDS, "title": "다른 초안"}, ORIGIN)
        fields = {**self.fields(), "revision": 1}
        accepted = self.service.items.accept(draft["id"], fields)
        del accepted["acceptance"]
        for change in [
            {},
            {"acceptance": None},
            {"acceptance": {}},
            {"acceptance": {"id": "bad"}},
        ]:
            with self.subTest(change=change):
                repo.save_item({**accepted, **change})
                before = repo.items()
                with self.assertRaises(StorageUnavailable):
                    self.service.items.create(fields)
                with self.assertRaises(StorageUnavailable):
                    self.service.items.accept(
                        other["id"], {**self.fields(), "revision": 1}
                    )
                self.assertEqual(repo.items(), before)
                self.assertEqual(len(self.service.list_items()["items"]), 2)

    def test_stray_acceptance_fields_do_not_block_unrelated_saves(self):
        repo = self.services.repository
        direct = self.service.items.create(self.fields())
        draft, _ = self.services.drafts.create(FIELDS, ORIGIN)
        other, _ = self.services.drafts.create({**FIELDS, "title": "다른 초안"}, ORIGIN)
        dismissed = self.service.items.dismiss(other["id"], {"revision": 1})
        repo.save_item({**direct, "acceptance": {}})
        repo.save_item({**draft, "acceptance": None})
        repo.save_item({**dismissed, "acceptance": {"id": "bad"}})
        self.service.items.create(self.fields())
        self.service.items.accept(draft["id"], {**self.fields(), "revision": 1})
        self.assertEqual(len(repo.items()), 4)

    def test_proposed_status_cannot_turn_a_saved_event_back_into_a_draft(self):
        repo = self.services.repository
        draft, _ = self.services.drafts.create(FIELDS, ORIGIN)
        acceptance = {**self.fields(), "revision": 1}
        accepted = self.service.items.accept(draft["id"], acceptance)
        creation = self.fields()
        direct = self.service.items.create(creation)
        for saved, fields in ((accepted, acceptance), (direct, creation)):
            with self.subTest(item_id=saved["id"]):
                repo.save_item({**saved, "status": "proposed"})
                try:
                    before = repo.items()
                    attempt = {**self.fields(), "revision": saved["revision"]}
                    with self.assertRaises(CalendarError) as denied:
                        self.service.items.accept(saved["id"], attempt)
                    self.assertEqual(denied.exception.code, "action_unavailable")
                    with self.assertRaises(StorageUnavailable):
                        self.service.items.create(fields)
                    self.assertEqual(repo.items(), before)
                    row = next(
                        item
                        for item in self.service.list_items()["items"]
                        if item["id"] == saved["id"]
                    )
                    self.assertEqual(row["actions"], ["edit", "dismiss"])
                finally:
                    repo.save_item(saved)
        self.service.items.create(self.fields())

    def test_missing_digests_reserve_only_their_own_request_ids(self):
        repo = self.services.repository
        creation = self.fields()
        direct = self.service.items.create(creation)
        draft, _ = self.services.drafts.create(FIELDS, ORIGIN)
        other, _ = self.services.drafts.create({**FIELDS, "title": "다른 초안"}, ORIGIN)
        acceptance = {**self.fields(), "revision": 1}
        accepted = self.service.items.accept(draft["id"], acceptance)
        del direct["creationDigest"]
        del accepted["acceptance"]["digest"]
        repo.save_item(direct)
        repo.save_item(accepted)
        with self.assertRaises(StorageUnavailable):
            self.service.items.accept(draft["id"], acceptance)
        with self.assertRaises(StorageUnavailable):
            self.service.items.accept(other["id"], {**creation, "revision": 1})
        self.service.items.create(self.fields())
        self.assertEqual(len(repo.items()), 4)

    def test_direct_event_also_reserves_its_recorded_acceptance_id(self):
        creation = self.fields()
        direct = self.service.items.create(creation)
        acceptance = self.fields()
        direct["acceptance"] = {
            "id": uuid.UUID(acceptance["requestId"]).hex,
            "digest": "a" * 64,
        }
        self.services.repository.save_item(direct)
        with self.assertRaises(CalendarError) as conflict:
            self.service.items.create(acceptance)
        self.assertEqual(conflict.exception.code, "request_conflict")
        self.assertEqual(self.service.items.create(creation), direct)
        self.service.items.create(self.fields())
        self.assertEqual(len(self.services.repository.items()), 2)

    def test_duplicate_receipts_cannot_identify_a_single_replay(self):
        draft, _ = self.services.drafts.create(FIELDS, ORIGIN)
        fields = {**self.fields(), "revision": 1}
        accepted = self.service.items.accept(draft["id"], fields)
        self.services.repository.save_item({**accepted, "id": uuid.uuid4().hex[:16]})
        with self.assertRaises(StorageUnavailable):
            self.service.items.accept(draft["id"], fields)

    def test_disk_failure_preserves_unaccepted_proposal(self):
        proposal = self.services.drafts.create(FIELDS, ORIGIN)[0]
        with patch.object(
            load("repository").os, "replace", side_effect=OSError("disk full")
        ):
            with self.assertRaises(StorageUnavailable):
                self.service.items.accept(
                    proposal["id"], {**self.fields(), "revision": 1}
                )
        self.assertEqual(self.services.repository.get_item(proposal["id"]), proposal)
        self.assertFalse(list(self.services.repository.root.glob(".tmp-*")))

    def test_initial_schema_round_trip_and_version_boundary(self):
        draft = self.services.drafts.create(FIELDS, ORIGIN)[0]
        event = self.service.items.create(self.fields())
        restarted = Services(self.root)
        for item in (draft, event):
            self.assertEqual(item["schemaVersion"], 1)
            self.assertEqual(restarted.repository.get_item(item["id"]), item)
        path = self.services.repository.item_path(event["id"])
        path.write_text(json.dumps({**event, "schemaVersion": 2}))
        with self.assertRaises(StorageUnavailable):
            restarted.repository.get_item(event["id"])
