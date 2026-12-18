"""External saves belong to one atomic calendar item.

Provider calls run outside the lock. Only the current operation may record a result.
"""

from __future__ import annotations
import uuid
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
from .calendar_domain import (
    CalendarError,
    event_payload,
    delivery_result,
    delivery_failure,
)
from .domain import DraftError, parse_time
from .entry_policy import delivery, require_action, require_revision, view
from .timezone import system_timezone


def now():
    return datetime.now(timezone.utc).isoformat()


class DeliveryService:
    def __init__(self, repository, connections):
        self.repository = repository
        self.connections = connections

    def snapshot(self, item_id, operation_id):
        item = self.repository.get_item(item_id)
        return {
            "operation": self._operation_for(item, operation_id),
            "item": view(item),
        }

    def _operation_for(self, item, operation_id):
        op = delivery(item)
        if not op or op["state"] == "unavailable" or op["id"] != operation_id:
            raise CalendarError(
                "operation_changed",
                "이전 저장 요청입니다. 현재 일정 상태를 다시 확인하세요.",
            )
        return op

    def prepare(self, item_id, revision):
        snapshot = self.repository.get_item(item_id)
        require_revision(snapshot, revision)
        require_action(snapshot, "submit")
        target = dict(snapshot["destination"])
        binding, state, chosen = self.connections.writable_target(target)
        with self.repository.transaction():
            item = self.repository.get_item(item_id)
            require_revision(item, revision)
            require_action(item, "submit")
            current = delivery(item)
            payload = event_payload(item)
            zone = system_timezone()
            payload.update(
                timezone=zone,
                **{
                    k: parse_time(payload[k], k).astimezone(ZoneInfo(zone)).isoformat()
                    for k in ("start", "end")
                },
            )
            if (
                current
                and current["state"] == "prepared"
                and current["itemRevision"] == revision
                and current["payload"] == payload
                and current["provider"] == binding.provider_key
                and current["confirmation"].get("mode") == state["confirmation"]["mode"]
            ):
                return current
            op = {
                "id": uuid.uuid4().hex,
                "itemId": item_id,
                "itemRevision": revision,
                "origin": item["origin"],
                "target": target,
                "provider": binding.provider_key,
                "connectionName": binding.display_name(),
                "calendarTitle": chosen["title"],
                "calendarColor": chosen.get("color", ""),
                "sourceTitle": chosen["sourceTitle"],
                "confirmation": state["confirmation"],
                "canReconcile": state["capabilities"].get("reconcile", False),
                "payload": payload,
                "state": "prepared",
                "createdAt": now(),
                "updatedAt": now(),
            }
            item["delivery"] = op
            self.repository.save_item(item)
            return op

    def claim(self, item_id, operation_id):
        # Freeze the intent and dispatch once. The provider ledger owns write evidence.
        with self.repository.transaction():
            item = self.repository.get_item(item_id)
            op = self._operation_for(item, operation_id)
            if op["state"] != "prepared":
                return op, False
            require_revision(item, op["itemRevision"])
            require_action(item, "submit")
            if op["payload"]["timezone"] != system_timezone():
                raise CalendarError(
                    "timezone_changed",
                    "시스템 시간대가 변경되었습니다. 내용을 다시 검토하세요.",
                )
            op.update(state="awaiting_confirmation", updatedAt=now())
            item["delivery"] = op
            self.repository.save_item(item)
            return op, True

    def execute_claimed(self, item_id, operation_id):
        item = self.repository.get_item(item_id)
        op = self._operation_for(item, operation_id)
        if op["state"] != "awaiting_confirmation":
            return op
        try:
            binding = self.connections.get(op["target"]["connectionId"])
            state = binding.require("create")
            if (
                op["provider"] != binding.provider_key
                or op["confirmation"].get("mode") != state["confirmation"]["mode"]
            ):
                raise CalendarError(
                    "connection_changed",
                    "저장 방식이 변경되었습니다. 내용을 다시 검토하세요.",
                )
        except Exception as exc:
            # No create call has started; a failed preflight cannot have written.
            return self._record_result(
                item_id, operation_id, delivery_failure(exc, "failed")
            )
        try:
            result = delivery_result(binding.adapter.create(op))
        except Exception as exc:
            # Once dispatched, only an explicit provider outcome can prove no write.
            result = delivery_failure(exc, "unknown")
        return self._record_result(item_id, operation_id, result)

    def _record_result(self, item_id, operation_id, result, *, verification=False):
        with self.repository.transaction():
            item = self.repository.get_item(item_id)
            op = self._operation_for(item, operation_id)
            # Terminal evidence cannot be weakened by an older in-flight read.
            if op["state"] in {"confirmed", "cancelled", "failed"}:
                if verification and op["state"] == "confirmed":
                    op.update(verification=result, verifiedAt=now())
                    self.repository.save_item(item)
                return op
            state = result["state"]
            if op["state"] == "unknown" and state == "awaiting_confirmation":
                return op
            event = result.get("event")
            if state == "confirmed":
                try:
                    matches = (
                        isinstance(event, dict)
                        and isinstance(event.get("eventId"), str)
                        and bool(event["eventId"])
                        and event.get("calendarId") == op["target"]["calendarId"]
                        and all(
                            event.get(k, "") == op["payload"][k]
                            for k in ("title", "notes")
                        )
                        and all(
                            parse_time(event.get(k), k)
                            == parse_time(op["payload"][k], k)
                            for k in ("start", "end")
                        )
                        and not event.get("allDay")
                        and not event.get("recurring")
                    )
                except DraftError:
                    matches = False
                if not matches:
                    state = "unknown"
            op.update(state=state, updatedAt=now())
            if state == "confirmed":
                op.update(event=event, confirmedAt=now())
                op.pop("error", None)
                item["externalRef"] = {**op["target"], "eventId": event["eventId"]}
            elif result.get("error"):
                op["error"] = result["error"]
            else:
                op.pop("error", None)
            item["delivery"] = op
            self.repository.save_item(item)
            return op

    def reconcile(self, item_id, operation_id):
        item = self.repository.get_item(item_id)
        require_action(item, "reconcile")
        op = self._operation_for(item, operation_id)
        binding = self.connections.get(op["target"]["connectionId"])
        binding.require("reconcile")
        if op["provider"] != binding.provider_key:
            raise CalendarError("connection_changed", "원래 공급자 연결을 확인하세요.")
        result = delivery_result(binding.adapter.reconcile(op))
        return self._record_result(item_id, operation_id, result, verification=True)
