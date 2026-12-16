"""Request transport lifetime is independent of the durable save journal."""

import json
import platform
import plistlib
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from tests.support import load

apple = load("apple_provider")


@unittest.skipUnless(platform.system() == "Darwin", "native transport is macOS-only")
class AppleTransportTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.provider = apple.AppleCalendarProvider(
            self.root / "app", self.root / "data"
        )
        executable = self.provider.bundle / "Contents/MacOS/CrewCalendarBridge"
        executable.parent.mkdir(parents=True)
        executable.touch(mode=0o755)
        self.executable = executable
        self.plist = self.provider.bundle / "Contents/Info.plist"
        metadata = plistlib.dumps({"CFBundleShortVersionString": "1.0.0"})
        (self.provider.bundle.parent / "Info.plist").write_bytes(metadata)
        self.plist.write_bytes(metadata)

    def test_previous_version_is_not_launched(self):
        self.plist.write_bytes(plistlib.dumps({"CFBundleShortVersionString": "0.9.0"}))
        with patch.object(apple.subprocess, "run") as run:
            with self.assertRaises(apple.CalendarError) as error:
                self.provider.status()
            self.assertEqual(error.exception.code, "helper_outdated")
            run.assert_not_called()

    def test_helper_requires_execute_permission(self):
        self.executable.chmod(0o600)
        with self.assertRaises(apple.CalendarError) as error:
            self.provider._require_build()
        self.assertEqual(error.exception.code, "helper_outdated")

    def folders(self):
        return list((self.root / "data/native-requests").iterdir())

    def invoke(self, launch):
        with patch.object(apple.subprocess, "run", side_effect=launch) as run:
            try:
                return self.provider.create(
                    {"payload": {"title": "Private", "notes": "Details"}}
                )
            finally:
                self.assertEqual(run.call_count, 1)

    def test_response_survives_until_reader_consumes_it_then_folder_is_removed(self):
        def launch(args, **kwargs):
            import fcntl

            request = Path(args[-1])
            self.assertEqual(
                json.loads(request.read_text())["operation"]["payload"]["title"],
                "Private",
            )
            with (request.parent / ".waiter.lock").open("rb") as second:
                with self.assertRaises(BlockingIOError):
                    fcntl.flock(second, fcntl.LOCK_EX | fcntl.LOCK_NB)
            request.with_name("response.json").write_text('{"state":"cancelled"}')

        self.assertEqual(self.invoke(launch), {"state": "cancelled"})
        self.assertEqual(self.folders(), [])

    def test_launch_failure_removes_payload_without_claiming_no_write(self):
        with self.assertRaises(apple.CalendarError) as error:
            self.invoke(lambda *a, **kw: subprocess.CompletedProcess(a, 1))
        self.assertEqual(error.exception.code, "outcome_unknown")
        self.assertEqual(self.folders(), [])

    def test_timeout_removes_payload_but_leaves_late_response_destination(self):
        def launch(*args, **kwargs):
            raise subprocess.TimeoutExpired("open", 150)

        with self.assertRaises(apple.CalendarError) as error:
            self.invoke(launch)
        self.assertEqual(error.exception.code, "outcome_unknown")
        (folder,) = self.folders()
        self.assertEqual([p.name for p in folder.iterdir()], [".waiter.lock"])
        import fcntl

        with (folder / ".waiter.lock").open("rb") as waiter:
            fcntl.flock(waiter, fcntl.LOCK_EX | fcntl.LOCK_NB)

    def test_response_at_timeout_is_cleaned_without_retry(self):
        def launch(args, **kwargs):
            Path(args[-1]).with_name("response.json").write_text(
                '{"state":"cancelled"}'
            )
            raise subprocess.TimeoutExpired("open", 150)

        with self.assertRaises(apple.CalendarError):
            self.invoke(launch)
        self.assertEqual(self.folders(), [])


class OptionalAppleHelperTest(unittest.TestCase):
    def test_connections_report_missing_build_without_starting_anything(self):
        from tests.support import Services

        with (
            tempfile.TemporaryDirectory() as t,
            patch("platform.system", return_value="Darwin"),
            patch("platform.mac_ver", return_value=("14.0", "", "")),
            patch.object(apple.subprocess, "run") as run,
        ):
            service = Services(Path(t) / "data").calendar()
            (connection,) = service.list_connections()["connections"]
            self.assertEqual(connection["state"], "unavailable")
            self.assertEqual(connection["code"], "helper_missing")
            self.assertFalse(connection["capabilities"]["create"])
            self.assertEqual(service.list_items()["items"], [])
            run.assert_not_called()
