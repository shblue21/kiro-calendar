from __future__ import annotations
import json
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest.mock import patch

from tests.support import use_timezone, TEST_TIMEZONE, local_time, Services, load

ConversationSchedule = load("conversation_schedule").ConversationSchedule
CalendarError = load("calendar_domain").CalendarError
DraftError = load("domain").DraftError
EventTooLong = load("domain").EventTooLong
StorageUnavailable = load("domain").StorageUnavailable
event_service = load("event_service")
host = load("host")
mcp = load("mcp_server")
hook = load("proposal_hook")
CALLER = {
    "sessionKey": "dashboard:chat-conversation-test",
    "sessionType": "dashboard",
    "identitySource": "test",
}
OTHER = {**CALLER, "sessionKey": "dashboard:chat-other"}
FIELDS = {
    "title": "지원서 초안",
    "start": local_time("2030-01-02T19:00:00"),
    "end": local_time("2030-01-02T19:30:00"),
    "timezone": TEST_TIMEZONE,
}


class ConversationScheduleTest(unittest.TestCase):
    def setUp(self):
        use_timezone(self)
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.services = Services(self.tmp.name)
        self.items = self.services.calendar().items
        self.schedule = ConversationSchedule(self.items, lambda session: True)

    def fields(self, **changes):
        return {
            **FIELDS,
            "requestId": self.schedule.context(CALLER)["requestId"],
            **changes,
        }

    def test_context_stores_nothing_and_registration_preserves_origin(self):
        files = {p for p in Path(self.tmp.name).rglob("*") if p.is_file()}
        fields = self.fields()
        self.assertNotEqual(self.fields()["requestId"], fields["requestId"])
        self.assertEqual(
            files, {p for p in Path(self.tmp.name).rglob("*") if p.is_file()}
        )
        self.assertEqual(self.services.repository.items(), [])
        saved = self.schedule.register(fields, CALLER)
        self.assertFalse(saved["replayed"])
        self.assertEqual(saved["item"]["origin"], CALLER)
        self.assertEqual(saved["item"]["status"], "confirmed")
        self.assertNotIn("delivery", saved["item"])

    def test_timezone_change_blocks_new_registration_but_not_replay(self):
        fields = self.fields()
        saved = self.schedule.register(fields, CALLER)
        new_request = self.fields()
        with patch.object(
            event_service, "system_timezone", return_value="America/New_York"
        ):
            replay = self.schedule.register(fields, CALLER)
            self.assertTrue(replay["replayed"])
            self.assertEqual(replay["item"], saved["item"])
            with self.assertRaises(CalendarError) as conflict:
                self.schedule.register({**fields, "title": "다른 내용"}, CALLER)
            self.assertEqual(conflict.exception.code, "request_conflict")
            with self.assertRaises(CalendarError) as changed:
                self.schedule.register(new_request, CALLER)
            self.assertEqual(changed.exception.code, "timezone_changed")
        self.assertEqual(self.services.repository.items(), [saved["item"]])

    def test_draft_acceptance_replay_succeeds_when_timezone_is_unavailable(self):
        draft, _ = self.services.drafts.create(FIELDS, CALLER)
        fields = self.fields(draftId=draft["id"], revision=draft["revision"])
        saved = self.schedule.register(fields, CALLER)
        with patch.object(
            event_service,
            "system_timezone",
            side_effect=StorageUnavailable("Timezone unavailable"),
        ):
            replay = self.schedule.register(fields, CALLER)
        self.assertTrue(replay["replayed"])
        self.assertEqual(replay["item"], saved["item"])

    def test_replay_survives_unrelated_broken_acceptance_in_either_order(self):
        fields = self.fields()
        saved = self.schedule.register(fields, CALLER)
        draft, _ = self.services.drafts.create(FIELDS, CALLER)
        accepted = self.schedule.register(
            self.fields(draftId=draft["id"], revision=1), CALLER
        )["item"]
        for year in (2000, 2099):
            with self.subTest(year=year):
                self.services.repository.save_item(
                    {
                        **accepted,
                        "acceptance": None,
                        "createdAt": f"{year}-01-01T00:00:00Z",
                    }
                )
                replay = self.schedule.register(fields, CALLER)
                self.assertTrue(replay["replayed"])
                self.assertEqual(replay["item"], saved["item"])

    def test_same_request_concurrency_and_replay_after_edit_and_delete(self):
        fields = self.fields()
        with ThreadPoolExecutor(max_workers=4) as pool:
            rows = list(
                pool.map(lambda _: self.schedule.register(fields, CALLER), range(4))
            )
        self.assertEqual(len({row["item"]["id"] for row in rows}), 1)
        self.assertEqual(sum(not row["replayed"] for row in rows), 1)
        first = rows[0]["item"]
        edited = self.items.edit(
            first["id"],
            {**FIELDS, "title": "수정한 제목", "revision": first["revision"]},
        )
        replay = self.schedule.register(fields, CALLER)
        self.assertTrue(replay["replayed"])
        self.assertEqual(replay["item"], edited)
        deleted = self.items.set_deleted(
            first["id"], {"revision": edited["revision"]}, True
        )
        self.assertEqual(self.schedule.register(fields, CALLER)["item"], deleted)
        self.assertEqual(len(self.services.repository.items()), 1)

    def test_new_request_with_identical_content_is_not_aliased_to_old_event(self):
        first = self.schedule.register(self.fields(), CALLER)["item"]
        edited = self.items.edit(
            first["id"],
            {
                **FIELDS,
                "start": local_time("2030-01-02T20:00:00"),
                "end": local_time("2030-01-02T20:30:00"),
                "revision": 1,
            },
        )
        second = self.schedule.register(self.fields(), CALLER)["item"]
        self.assertNotEqual(first["id"], second["id"])
        self.assertEqual(second["start"], FIELDS["start"])
        self.items.set_deleted(second["id"], {"revision": second["revision"]}, True)
        third = self.schedule.register(self.fields(), CALLER)["item"]
        self.assertNotIn("deletedAt", third)
        self.assertEqual(len(self.services.repository.items()), 3)
        self.assertEqual(self.services.repository.get_item(first["id"]), edited)

    def test_draft_duration_limit_includes_exactly_seven_days(self):
        fields = {**FIELDS, "end": local_time("2030-01-09T19:00:01")}
        with self.assertRaises(EventTooLong):
            self.services.drafts.create(fields, CALLER)
        self.assertEqual(self.services.repository.items(), [])

        fields["end"] = local_time("2030-01-09T19:00:00")
        draft, _ = self.services.drafts.create(fields, CALLER)
        saved = self.schedule.register(
            self.fields(
                end=fields["end"], draftId=draft["id"], revision=draft["revision"]
            ),
            CALLER,
        )
        self.assertEqual(saved["item"]["end"], fields["end"])

    def test_existing_long_draft_can_be_shortened_without_blocking_other_drafts(self):
        draft, _ = self.services.drafts.create(FIELDS, CALLER)
        draft["end"] = local_time("2030-01-10T19:00:00")
        self.services.repository.save_item(draft)

        _, duplicate = self.services.drafts.create(
            {**FIELDS, "start": local_time("2030-01-02T18:00:00")}, CALLER
        )
        self.assertFalse(duplicate)
        self.assertEqual(self.services.repository.get_item(draft["id"]), draft)
        edited = self.items.edit(draft["id"], {**FIELDS, "revision": draft["revision"]})
        self.assertEqual(edited["end"], FIELDS["end"])

    def test_existing_draft_is_accepted_in_place_once(self):
        draft = self.services.drafts.create(FIELDS, CALLER)[0]
        context = self.schedule.context(CALLER, draft["id"])
        fields = {
            **FIELDS,
            "requestId": context["requestId"],
            "draftId": draft["id"],
            "revision": context["draft"]["revision"],
        }
        with ThreadPoolExecutor(max_workers=3) as pool:
            results = list(
                pool.map(lambda _: self.schedule.register(fields, CALLER), range(3))
            )
        self.assertEqual(sum(not r["replayed"] for r in results), 1)
        item = results[0]["item"]
        self.assertEqual(item["id"], draft["id"])
        self.assertEqual(item["origin"], CALLER)
        self.assertEqual(item["status"], "confirmed")
        self.assertEqual(len(self.services.repository.items()), 1)
        # A request cannot change from draft acceptance to event creation.
        with self.assertRaises(CalendarError):
            self.schedule.register({**FIELDS, "requestId": fields["requestId"]}, CALLER)

    def draft_with_notes(self):
        draft = self.services.drafts.create(FIELDS, CALLER)[0]
        return self.items.edit(
            draft["id"], {**FIELDS, "revision": draft["revision"], "notes": "Room 308"}
        )

    def test_accepting_draft_without_notes_preserves_edits_and_replays(self):
        draft = self.draft_with_notes()
        fields = self.fields(draftId=draft["id"], revision=draft["revision"])
        saved = self.schedule.register(fields, CALLER)["item"]
        self.assertEqual(saved["notes"], "Room 308")

        with self.assertRaises(CalendarError) as conflict:
            self.schedule.register({**fields, "notes": ""}, CALLER)
        self.assertEqual(conflict.exception.code, "request_conflict")

        latest = self.items.edit(
            saved["id"], {**FIELDS, "revision": saved["revision"], "notes": "Room 402"}
        )
        replay = self.schedule.register(fields, CALLER)
        self.assertTrue(replay["replayed"])
        self.assertEqual(replay["item"], latest)

    def test_accepting_draft_with_explicit_notes_replaces_or_clears_them(self):
        for notes in ("Room 402", ""):
            with self.subTest(notes=notes):
                draft = self.draft_with_notes()
                fields = self.fields(
                    draftId=draft["id"], revision=draft["revision"], notes=notes
                )
                saved = self.schedule.register(fields, CALLER)["item"]
                self.assertEqual(saved["notes"], notes)

    def legacy_acceptance(self):
        # Keep the v0.1.5 request and its receipt fixed independently of FIELDS.
        payload = {
            "title": "지원서 초안",
            "start": "2030-01-02T19:00:00+09:00",
            "end": "2030-01-02T19:30:00+09:00",
            "timezone": "Asia/Seoul",
        }
        fields = {
            **payload,
            "requestId": "12345678123446789abc123456789abc",
            "draftId": "430c20f685ab37dd",
            "revision": 2,
        }
        saved = {
            **payload,
            "schemaVersion": 1,
            "id": fields["draftId"],
            "revision": 3,
            "status": "confirmed",
            "source": "manual",
            "origin": CALLER,
            "destination": {"connectionId": "crew", "calendarId": "default"},
            "reason": "",
            "notes": "",
            "createdAt": "2026-12-29T09:53:11+00:00",
            "updatedAt": "2026-12-29T09:53:11+00:00",
            "acceptance": {
                "id": fields["requestId"],
                "digest": "86c6e7ea53c5687e77acd350676d31be6f6ff3290b17ac961ed986d06bbe32cd",
            },
        }
        self.services.repository.save_item(saved)
        return fields, saved

    def test_legacy_acceptance_replays_omitted_notes_without_rewriting_the_item(self):
        fields, saved = self.legacy_acceptance()

        def assert_replay(expected):
            with patch.object(self.services.repository, "save_item") as save:
                replay = self.schedule.register(fields, CALLER)
                save.assert_not_called()
            self.assertTrue(replay["replayed"])
            self.assertEqual(replay["item"], expected)
            self.assertEqual(self.services.repository.items(), [expected])

        assert_replay(saved)
        edited = self.items.edit(
            saved["id"], {**fields, "revision": saved["revision"], "notes": "Room 402"}
        )
        deleted = self.items.set_deleted(
            edited["id"], {"revision": edited["revision"]}, True
        )

        assert_replay(deleted)

    def test_omitted_notes_cannot_replay_a_versioned_clear(self):
        draft = self.draft_with_notes()
        fields = self.fields(draftId=draft["id"], revision=draft["revision"])
        saved = self.schedule.register({**fields, "notes": ""}, CALLER)["item"]
        self.assertEqual(saved["acceptance"]["digestVersion"], 2)
        for version in (2, 3, None, "2"):
            with self.subTest(version=version):
                saved["acceptance"]["digestVersion"] = version
                self.services.repository.save_item(saved)
                with self.assertRaises(CalendarError) as conflict:
                    self.schedule.register(fields, CALLER)
                self.assertEqual(conflict.exception.code, "request_conflict")

    def test_legacy_acceptance_still_checks_command_and_caller(self):
        fields, saved = self.legacy_acceptance()
        for change, caller in [
            ({"title": "Changed"}, CALLER),
            ({"end": local_time("2030-01-02T20:00:00")}, CALLER),
            ({"revision": fields["revision"] + 1}, CALLER),
            ({"draftId": "other"}, CALLER),
            ({"notes": "Changed"}, CALLER),
            ({}, OTHER),
        ]:
            with self.subTest(change=change, caller=caller):
                with self.assertRaises(CalendarError) as conflict:
                    self.schedule.register({**fields, **change}, caller)
                self.assertEqual(conflict.exception.code, "request_conflict")
        self.assertEqual(self.services.repository.items(), [saved])

    def test_invalid_notes_cannot_clear_a_draft_on_acceptance(self):
        for notes in (None, False):
            with self.subTest(notes=notes):
                draft = self.draft_with_notes()
                fields = self.fields(
                    draftId=draft["id"], revision=draft["revision"], notes=notes
                )
                with self.assertRaises(DraftError):
                    self.schedule.register(fields, CALLER)
                self.assertEqual(self.services.repository.get_item(draft["id"]), draft)

    def test_request_conflict_and_stale_draft_never_write_a_second_event(self):
        fields = self.fields()
        self.schedule.register(fields, CALLER)
        with self.assertRaises(CalendarError):
            self.schedule.register({**fields, "title": "다른 내용"}, CALLER)
        draft = self.services.drafts.create({**FIELDS, "title": "보관한 초안"}, CALLER)[
            0
        ]
        with self.assertRaises(CalendarError):
            self.schedule.register(
                {**fields, "draftId": draft["id"], "revision": 1}, CALLER
            )
        edited = self.items.edit(
            draft["id"], {**FIELDS, "title": "갱신된 초안", "revision": 1}
        )
        with self.assertRaises(CalendarError):
            self.schedule.register(self.fields(draftId=draft["id"], revision=1), CALLER)
        self.assertEqual(self.services.repository.get_item(draft["id"]), edited)
        self.assertEqual(len(self.services.repository.items()), 2)

    def test_caller_and_destination_boundaries(self):
        fields = self.fields()
        self.schedule.register(fields, CALLER)
        with self.assertRaises(CalendarError):
            self.schedule.register(fields, OTHER)
        draft = self.services.drafts.create(FIELDS, CALLER)[0]
        with self.assertRaises(CalendarError):
            self.schedule.context(OTHER, draft["id"])
        with self.assertRaises(CalendarError):
            self.schedule.register(self.fields(draftId=draft["id"], revision=1), OTHER)
        for changed in (
            {"end": None},
            {"destination": {"connectionId": "apple", "calendarId": "a"}},
            {"draftId": ""},
        ):
            with self.assertRaises(DraftError):
                self.schedule.register(self.fields(**changed), CALLER)
        self.schedule.is_available = lambda session: False
        with self.assertRaises(DraftError):
            self.schedule.register(fields, CALLER)

    def test_explicit_registration_is_independent_of_hook_and_automatic_scope(self):
        self.assertFalse(self.services.settings.read()["suggestionsEnabled"])
        with (
            patch.object(host, "app_active_for", return_value=True),
            patch.object(
                host,
                "connection_info",
                side_effect=AssertionError(
                    "Hook diagnostics must not gate registration"
                ),
            ),
        ):
            schedule = self.services.conversation_schedule()
            fields = {**FIELDS, "requestId": schedule.context(CALLER)["requestId"]}
            self.assertFalse(schedule.register(fields, CALLER)["replayed"])

    def test_mcp_text_contains_request_and_result_for_content_only_clients(self):
        meta = {
            "kirocrew.caller": {
                "schemaVersion": 1,
                "sessionKey": CALLER["sessionKey"],
                "sessionType": "dashboard",
            }
        }
        with patch.object(host, "app_active_for", return_value=True):
            context = mcp.call_tool(
                self.services, {"name": "get_schedule_context", "_meta": meta}
            )
            self.assertFalse(context["isError"])
            text_data = json.loads(context["content"][1]["text"])
            self.assertEqual(text_data, context["structuredContent"])
            args = {**FIELDS, "requestId": text_data["requestId"]}
            params = {"name": "register_schedule", "_meta": meta, "arguments": args}

            def register():
                result = mcp.call_tool(self.services, params)
                self.assertFalse(result["isError"])
                data = result["structuredContent"]
                self.assertEqual(json.loads(result["content"][1]["text"]), data)
                return data, result["content"][0]["text"]

            saved, message = register()
            self.assertEqual(saved["outcome"], "registered")
            self.assertFalse(saved["replayed"])
            self.assertIs(saved["calendarVisible"], True)
            self.assertIn("Saved in Crew Calendar.", message)
            self.assertNotIn("currently hidden", message)

            self.services.calendar().preferences({"showCrew": False})
            replay, message = register()
            self.assertEqual(replay["outcome"], "replayed")
            self.assertTrue(replay["replayed"])
            self.assertEqual(replay["item"], saved["item"])
            self.assertIs(replay["calendarVisible"], False)
            self.assertIn("already processed", message)
            self.assertIn("currently hidden", message)

            item = saved["item"]
            removed = self.items.set_deleted(
                item["id"], {"revision": item["revision"]}, True
            )
            deleted, message = register()
            self.assertEqual(deleted["outcome"], "deleted")
            self.assertTrue(deleted["replayed"])
            self.assertIs(deleted["calendarVisible"], False)
            self.assertEqual(deleted["item"], removed)
            self.assertIn("NOT restored", message)
            self.assertNotIn("currently hidden", message)

    def registration_with_unreadable_preferences(self):
        prefs = Path(self.tmp.name) / "calendar" / "preferences.json"
        prefs.parent.mkdir(exist_ok=True)
        prefs.write_text("{", encoding="utf-8")
        return prefs, {
            "name": "register_schedule",
            "arguments": self.fields(),
            "_meta": {"kirocrew.caller": {"schemaVersion": 1, **CALLER}},
        }

    def test_mcp_registration_and_replay_survive_unreadable_preferences(self):
        prefs, params = self.registration_with_unreadable_preferences()
        with patch.object(host, "app_active_for", return_value=True):

            def register(outcome):
                result = mcp.call_tool(self.services, params)
                self.assertFalse(result["isError"])
                data = result["structuredContent"]
                self.assertEqual(data["outcome"], outcome)
                self.assertIs(data["replayed"], outcome != "registered")
                self.assertIsNone(data["calendarVisible"])
                self.assertEqual(json.loads(result["content"][1]["text"]), data)
                message = result["content"][0]["text"]
                self.assertNotIn("currently hidden", message)
                self.assertEqual("Could not check" in message, outcome != "deleted")
                return data["item"]

            item = register("registered")
            self.assertEqual(register("replayed"), item)
            removed = self.items.set_deleted(
                item["id"], {"revision": item["revision"]}, True
            )
            self.assertEqual(register("deleted"), removed)
            self.assertEqual(self.services.repository.items(), [removed])
            self.assertEqual(prefs.read_text(encoding="utf-8"), "{")

    def test_mcp_preference_failure_does_not_mask_a_write_failure(self):
        _, params = self.registration_with_unreadable_preferences()
        with (
            patch.object(host, "app_active_for", return_value=True),
            patch.object(
                self.services.repository,
                "save_item",
                side_effect=StorageUnavailable("disk full"),
            ),
        ):
            result = mcp.call_tool(self.services, params)
        self.assertTrue(result["isError"])
        self.assertIn("disk full", result["content"][0]["text"])
        self.assertEqual(self.services.repository.items(), [])

    def test_mcp_duplicate_draft_reports_the_original_item(self):
        params = {
            "name": "create_schedule_draft",
            "arguments": FIELDS,
            "_meta": {"kirocrew.caller": {"schemaVersion": 1, **CALLER}},
        }
        first = mcp.call_tool(self.services, params)
        repeated = mcp.call_tool(self.services, params)
        self.assertFalse(first["isError"])
        self.assertFalse(repeated["isError"])
        data = repeated["structuredContent"]
        self.assertEqual(data["outcome"], "duplicate")
        self.assertTrue(data["duplicate"])
        self.assertEqual(data["draft"], first["structuredContent"]["draft"])
        self.assertIn("already exists", repeated["content"][0]["text"])
        self.assertEqual(json.loads(repeated["content"][1]["text"]), data)

    def test_hook_only_supplies_conversation_guidance(self):
        self.services.settings.update(
            {"suggestionsEnabled": True, "sessionKeys": [CALLER["sessionKey"]]}
        )
        event = {
            "hook_event_name": "UserPromptSubmit",
            "session_key": CALLER["sessionKey"],
            "prompt": "지원서 써야 하는데",
        }
        text = hook.prompt_for(self.services, event, active=True)
        self.assertIn("[OPTIONS:", text)
        self.assertEqual(self.services.repository.items(), [])
        record = json.loads(
            next((Path(self.tmp.name) / "hook-sessions").glob("*.json")).read_text()
        )
        self.assertNotIn("requestId", record)
        self.assertNotIn("prompt", record)
        self.assertEqual(
            hook.prompt_for(
                self.services, {**event, "subagent_id": "agent-a"}, active=True
            ),
            "",
        )
        self.services.settings.update({"suggestionsEnabled": False})
        self.assertIn("OFF", hook.prompt_for(self.services, event, active=True))

    def test_off_is_emitted_once_per_on_to_off_transition(self):
        session = CALLER["sessionKey"]
        for change in ("disabled", "unselected", "inactive", "settings_unavailable"):
            with self.subTest(change=change):
                self.services.settings.update(
                    {"suggestionsEnabled": True, "sessionKeys": [session]}
                )
                self.assertIn(
                    "ON", self.services.contexts.for_session(session, active=True)
                )
                active = change != "inactive"
                if change == "disabled":
                    self.services.settings.update({"suggestionsEnabled": False})
                elif change == "unselected":
                    self.services.settings.update(
                        {"sessionKeys": [OTHER["sessionKey"]]}
                    )

                def run():
                    with ThreadPoolExecutor(max_workers=3) as pool:
                        return list(
                            pool.map(
                                lambda _: self.services.contexts.for_session(
                                    session, active=active
                                ),
                                range(3),
                            )
                        )

                if change == "settings_unavailable":
                    with patch.object(
                        self.services.settings,
                        "read",
                        side_effect=DraftError("unavailable"),
                    ):
                        outputs = run()
                else:
                    outputs = run()
                self.assertEqual(sum(bool(output) for output in outputs), 1)
                self.assertIn("OFF", next(output for output in outputs if output))
                self.assertFalse(self.services.repository.was_enabled(session))

    def test_never_enabled_chat_has_no_off_guidance_or_application_record(self):
        session = CALLER["sessionKey"]
        self.services.settings.update({"sessionKeys": [session]})
        self.assertEqual(self.services.contexts.for_session(session, active=True), "")
        self.assertFalse((Path(self.tmp.name) / "hook-sessions").exists())
        self.services.settings.update({"suggestionsEnabled": True})
        self.assertIn("ON", self.services.contexts.for_session(session, active=True))
        self.assertIn("ON", self.services.contexts.for_session(session, active=True))
        self.assertEqual(
            self.services.contexts.for_session(OTHER["sessionKey"], active=True), ""
        )


if __name__ == "__main__":
    unittest.main()
