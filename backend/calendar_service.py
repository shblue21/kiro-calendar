"""Calendar queries, connection selection and preferences."""

from __future__ import annotations
from datetime import datetime, timezone
from .calendar_domain import CalendarError, interval
from .domain import DraftError
from .event_service import EventService
from .delivery_service import DeliveryService
from .entry_policy import CREW, view


class CalendarService:
    def __init__(self, repository, storage, connections):
        self.repository = repository
        self.storage = storage
        self.connections = connections
        self.items = EventService(repository, self.validate_target)
        self.delivery = DeliveryService(repository, connections)

    def connection(self, connection_id, *, authorize=False):
        binding = self.connections.get(connection_id)
        state = binding.status(authorize=authorize)
        calendars = (
            binding.adapter.calendars()
            if state["state"] == "ready"
            and any(state.get("capabilities", {}).get(k) for k in ("read", "create"))
            else []
        )
        return {**state, "calendars": calendars, **self.storage.connection(binding.id)}

    def list_connections(self):
        result = []
        for binding in self.connections.all():
            try:
                result.append(self.connection(binding.id))
            except Exception as exc:
                result.append(
                    {
                        "id": binding.id,
                        "provider": binding.provider_key,
                        "displayName": binding.display_name(),
                        "state": "unavailable",
                        "code": exc.code
                        if isinstance(exc, CalendarError)
                        else "provider_error",
                        "message": (
                            exc.message
                            if isinstance(exc, CalendarError)
                            else "연결 상태를 확인하지 못했습니다."
                        ),
                        "capabilities": {
                            "read": False,
                            "create": False,
                            "reconcile": False,
                        },
                        "calendars": [],
                        **self.storage.connection(binding.id),
                    }
                )
        return {"connections": result}

    def validate_target(self, target):
        if target != CREW:
            self.connections.writable_target(target)
        return dict(target)

    def preferences(self, fields):
        if (
            not isinstance(fields, dict)
            or not fields
            or set(fields) - {"defaultDestination", "showCrew"}
        ):
            raise DraftError("캘린더 설정을 확인하세요.")
        if "defaultDestination" in fields:
            self.validate_target(fields["defaultDestination"])
        if "showCrew" in fields and type(fields["showCrew"]) is not bool:
            raise DraftError("표시 설정을 확인하세요.")
        with self.repository.transaction():
            value = {**self.storage.preferences(), **fields}
            value["revision"] += 1
            self.storage.save_preferences(value)
        return value

    def select(self, fields):
        if not isinstance(fields, dict):
            raise DraftError("연결 설정을 확인하세요.")
        binding = self.connections.get(fields.get("connectionId"))
        binding.require("read")
        ids = fields.get("selectedCalendarIds")
        if (
            not isinstance(ids, list)
            or len(ids) > 30
            or any(not isinstance(x, str) for x in ids)
        ):
            raise DraftError("표시할 캘린더를 확인하세요.")
        known = {c["id"] for c in binding.adapter.calendars()}
        if any(x not in known for x in ids):
            raise CalendarError("calendar_missing", "접근 가능한 캘린더를 선택하세요.")
        with self.repository.transaction():
            self.storage.save_connection(
                binding.id,
                {"selectedCalendarIds": list(dict.fromkeys(ids))},
            )
        return self.storage.connection(binding.id)

    def list_items(self):
        snapshot = self.repository.scan_items()
        return {
            "items": [view(item) for item in snapshot["items"]],
            "errors": snapshot["errors"],
        }

    def events(self, start, end):
        start, end = interval(start, end)
        snapshot = self.repository.scan_items()
        links = {}
        for item in snapshot["items"]:
            ref = item.get("externalRef")
            if ref:
                links[(ref["connectionId"], ref["calendarId"], ref["eventId"])] = item
        events, errors = [], list(snapshot["errors"])
        for binding in self.connections.all():
            selected = self.storage.connection(binding.id)["selectedCalendarIds"]
            if not selected:
                continue
            try:
                binding.require("read")
                response = binding.adapter.events(selected, start, end)
                errors.extend(
                    {**e, "connectionId": binding.id}
                    for e in response.get("errors", [])
                )
                for raw in response.get("events", []):
                    event = {
                        **raw,
                        "connectionId": binding.id,
                        "provider": binding.provider_key,
                        "connectionName": binding.display_name(),
                    }
                    owner = links.get(
                        (binding.id, event["calendarId"], event["eventId"])
                    )
                    if owner:
                        event.update(itemId=owner["id"], origin=owner["origin"])
                    events.append(event)
            except Exception as exc:
                errors.append(
                    {
                        "connectionId": binding.id,
                        "code": exc.code
                        if isinstance(exc, CalendarError)
                        else "provider_error",
                        "message": (
                            exc.message
                            if isinstance(exc, CalendarError)
                            else "이 연결의 일정을 읽지 못했습니다."
                        ),
                    }
                )
        return {
            "events": events,
            "errors": errors,
            "checkedAt": datetime.now(timezone.utc).isoformat(),
        }
