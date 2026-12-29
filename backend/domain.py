"""Calendar draft values and validation. No Crew or persistence imports."""

from __future__ import annotations
from dataclasses import dataclass
from datetime import datetime, timezone, timedelta
from typing import Any
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
import hashlib

SCHEMA_VERSION = 1
TITLE_LIMIT = 120
NOTES_LIMIT = 2000
DEFAULT_EVENT_DURATION = timedelta(hours=1)
MAX_EVENT_DURATION = timedelta(days=7)
MAX_QUERY_DURATION = timedelta(days=370)
CREW_DESTINATION = {"connectionId": "crew", "calendarId": "default"}


class DraftError(ValueError):
    pass


class EventTooLong(DraftError):
    """The requested event exceeds the maximum duration."""


class ItemNotFound(DraftError):
    """A well-formed draft identifier does not exist."""


class StorageUnavailable(DraftError):
    """Persistent data could not be read or written, or is corrupt."""


def parse_time(value: Any, field: str) -> datetime:
    if not isinstance(value, str) or not value.strip():
        raise DraftError(f"{field} is required (ISO 8601 with UTC offset)")
    try:
        parsed = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
    except ValueError as exc:
        raise DraftError(f"{field} is not ISO 8601") from exc
    if parsed.tzinfo is None:
        raise DraftError(f"{field} needs a UTC offset")
    # Calendar instants have whole-second precision across storage and providers.
    return parsed.replace(microsecond=0)


def _text(value: Any, field: str, limit: int, required: bool = False) -> str:
    if value is None:
        value = ""
    if not isinstance(value, str):
        raise DraftError(f"{field} must be a string")
    text = " ".join(value.split())
    if required and not text:
        raise DraftError(f"{field} is required")
    if len(text) > limit:
        raise DraftError(f"{field} must be at most {limit} characters")
    return text


@dataclass(frozen=True)
class DraftCandidate:
    title: str
    start: datetime
    end: datetime | None
    timezone: str
    reason: str

    @classmethod
    def parse(cls, fields: dict[str, Any]) -> "DraftCandidate":
        if not isinstance(fields, dict):
            raise DraftError("Draft arguments must be an object")
        title = _text(fields.get("title"), "title", TITLE_LIMIT, required=True)
        start = parse_time(fields.get("start"), "start")
        end = parse_time(fields["end"], "end") if "end" in fields else None
        if end is not None and end <= start:
            raise DraftError("end must be after start")
        tz_name = _text(fields.get("timezone"), "timezone", 64)
        if tz_name:
            try:
                zone = ZoneInfo(tz_name)
            except (ZoneInfoNotFoundError, ValueError) as exc:
                raise DraftError("timezone must be a valid IANA zone") from exc
            if any(
                t.utcoffset() != t.astimezone(zone).utcoffset()
                for t in [start, end]
                if t is not None
            ):
                raise DraftError("UTC offset does not match timezone")
        reason = _text(fields.get("reason"), "reason", 300)
        return cls(title, start, end, tz_name, reason)

    def check_duration(self) -> None:
        # Existing drafts must remain readable for duplicate checks and corrections.
        if self.end is not None and self.end - self.start > MAX_EVENT_DURATION:
            raise EventTooLong("end must be at most 168 hours after start")

    def to_record(self, origin: dict[str, str], *, now: datetime) -> dict[str, Any]:
        session = origin["sessionKey"]
        normalized = self.start.astimezone(timezone.utc).isoformat()
        draft_id = hashlib.sha256(
            "\0".join([session, self.title.casefold(), normalized]).encode()
        ).hexdigest()[:16]
        created = now.isoformat(timespec="seconds")
        return {
            "schemaVersion": SCHEMA_VERSION,
            "revision": 1,
            "id": draft_id,
            "title": self.title,
            "start": self.start.isoformat(),
            "end": self.end.isoformat() if self.end else None,
            "timezone": self.timezone,
            "reason": self.reason,
            "status": "proposed",
            "source": "manual",
            "destination": dict(CREW_DESTINATION),
            "origin": {
                "sessionKey": session,
                "sessionType": origin.get("sessionType", "unknown"),
                "identitySource": origin.get("identitySource", "unknown"),
            },
            "createdAt": created,
            "updatedAt": created,
        }
