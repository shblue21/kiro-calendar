import assert from "node:assert/strict";
import { test } from "node:test";
import {
  confirmationAction,
  confirmationPending,
  connectionName,
  connectionNotice,
} from "../i18n/delivery.ts";
import { en } from "../i18n/en.ts";
import { formatDateTime, formatEventStart, weekdays } from "../i18n/format.ts";
import { resolveLocale, t } from "../i18n/index.ts";
import { ko } from "../i18n/ko.ts";
import { bindLanguageSource } from "../i18n/locale.ts";
import { NoticeError, notice, renderNotice } from "../i18n/notice.ts";
import { collectionNotice, errorNotice, renderCalendarErrors } from "./api.ts";

test("locale keys, substitutions and plural forms remain aligned", () => {
  assert.equal(resolveLocale("ko-KR"), "ko");
  assert.equal(resolveLocale("en-GB"), "en");
  assert.equal(resolveLocale("fr"), "en");
  assert.deepEqual(Object.keys(ko).sort(), Object.keys(en).sort());
  for (const key of Object.keys(en) as (keyof typeof en)[]) {
    const source = en[key],
      translated = ko[key];
    const variants = (value: string | { one: string; other: string }) =>
      typeof value === "string" ? [value] : [value.one, value.other];
    assert.equal(typeof source, typeof translated, key);
    variants(source).forEach((text, i) =>
      assert.deepEqual(
        new Set(text.match(/\{[a-zA-Z][a-zA-Z0-9]*\}/g) ?? []),
        new Set(variants(translated)[i].match(/\{[a-zA-Z][a-zA-Z0-9]*\}/g) ?? []),
        key,
      ),
    );
  }
  assert.equal(t("calendar.eventCount", { count: 0 }), "0 events");
  assert.equal(t("calendar.eventCount", { count: 1 }), "1 event");
  assert.equal(
    t("calendar.monthSummary", { year: "2026", month: "10", count: 1 }),
    "Show 2026-10, 1 event",
  );
});

test("provider labels and weekdays follow the document language", () => {
  assert.match(connectionNotice("unavailable", "helper_missing"), /Command Line Tools/);
  assert.match(connectionNotice("unavailable", "helper_outdated"), /native\/build.sh/);
  for (const code of ["helper_missing", "helper_outdated"]) {
    assert.equal(
      connectionNotice("unavailable", code),
      renderNotice(errorNotice({ code })),
    );
  }
  const oldConfirmation = {
    mode: "provider" as const,
    actionLabel: "Mac에서 최종 확인",
    pendingMessage: "기다리세요",
  };
  assert.equal(confirmationAction(oldConfirmation, "apple"), "Confirm on Mac");
  assert.equal(/[가-힣]/.test(confirmationPending(oldConfirmation)), false);
  assert.equal(/[가-힣]/.test(connectionNotice("needs_authorization")), false);
  assert.equal(
    connectionName({ kind: "system", key: "appleLocal" }),
    "Apple Calendar · This Mac",
  );
  assert.equal(connectionName({ kind: "custom", text: "내 계정" }), "내 계정");
  const partialWarning = collectionNotice([
    { code: "events_truncated", limit: 5000, calendarId: "test" },
  ]);
  assert.match(renderNotice(partialWarning), /limit of 5,000 external calendar events/);
  assert.match(renderNotice(partialWarning), /Try a shorter date range/);
  assert.match(renderNotice(errorNotice({ code: "events_truncated" })), /Some events/);
  assert.match(
    renderNotice(errorNotice({ code: "calendar_missing" })),
    /calendar is unavailable/,
  );
  assert.equal(t("calendar.eventCount", { count: 3 }), "3 events");
  assert.equal(weekdays()[0], "Mon");
  assert.equal(
    weekdays()
      .map((x) => x)
      .join(","),
    "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
  );
  const previous = Object.getOwnPropertyDescriptor(globalThis, "document");
  try {
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { documentElement: { lang: "ko-KR" } },
    });
    assert.equal(confirmationAction(oldConfirmation, "apple"), "Mac에서 최종 확인");
    assert.equal(
      connectionName({ kind: "system", key: "appleLocal" }),
      "Apple Calendar · 이 Mac",
    );
    assert.match(renderNotice(partialWarning), /외부 캘린더 조회 한도인 5,000건/);
    assert.match(renderNotice(partialWarning), /조회 기간을 줄여/);
    assert.equal(t("calendar.eventCount", { count: 1 }), "1건");
    assert.equal(t("calendar.eventCount", { count: 3 }), "3건");
    assert.equal(
      weekdays()
        .map((x) => x)
        .join(","),
      "월,화,수,목,금,토,일",
    );
  } finally {
    if (previous) Object.defineProperty(globalThis, "document", previous);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

test("history uses the display zone and includes seconds only when needed", () => {
  let language = "en";
  const unbind = bindLanguageSource(() => language);
  try {
    const start = "2027-01-15T23:30:00Z";
    const zone = "Asia/Seoul";
    const english = formatEventStart(start, zone);
    assert.match(english.label, /Jan 16, 2027.*8:30\s*AM.*GMT\+9/);
    assert.match(formatEventStart("2027-01-15T23:30:15Z", zone).label, /8:30:15/);
    language = "ko";
    const korean = formatEventStart(start, zone);
    assert.match(korean.label, /2027년 1월 16일.*오전 8:30.*GMT\+9/);
    assert.equal(korean.dateTime, english.dateTime);
  } finally {
    unbind();
  }
});

test("history keeps local seconds when historical offsets include seconds", () => {
  const zone = "Asia/Seoul";
  const instant = "1900-01-15T14:00:00+08:27:52";
  const start = formatEventStart(instant, zone);
  assert.equal(start.dateTime, "1900-01-15T05:32:08.000Z");
  assert.equal(formatDateTime(instant, zone), formatDateTime(start.dateTime, zone));
  assert.match(start.label, /2:00\s*PM/);
  assert.match(formatEventStart("1900-01-15T05:33:00Z", zone).label, /2:00:52/);
});

test("history distinguishes both occurrences of a repeated start time", () => {
  const zone = "America/New_York";
  const first = formatEventStart("2026-11-01T01:15:00-04:00", zone);
  const second = formatEventStart("2026-11-01T01:15:00-05:00", zone);
  assert.match(first.label, /1:15.*GMT-4/);
  assert.match(second.label, /1:15.*GMT-5/);
  assert.equal(first.dateTime, "2026-11-01T05:15:00.000Z");
  assert.equal(second.dateTime, "2026-11-01T06:15:00.000Z");
});

test("existing notices render in the current host language without leaking diagnostics", () => {
  let hostLanguage = "ko";
  const unbind = bindLanguageSource(() => hostLanguage);
  try {
    const saved = notice("common.eventDeleted");
    const validation = errorNotice(new NoticeError(notice("editor.invalidFields")));
    const conflict = errorNotice(
      Object.assign(new Error("API error"), {
        status: 409,
        body: JSON.stringify({ code: "stale_event", error: "한국어 원문" }),
      }),
    );
    const unknown = errorNotice(
      Object.assign(new Error("private diagnostic"), {
        status: 500,
        body: "broken body with private data",
      }),
    );
    const damaged = collectionNotice([{ itemId: "test-id", message: "원본 오류" }]);
    assert.equal(renderNotice(saved), "일정을 삭제했습니다.");
    hostLanguage = "en";
    assert.equal(renderNotice(saved), "Event deleted.");
    for (const value of [validation, conflict, unknown, damaged]) {
      const text = renderNotice(value);
      assert.ok(text);
      assert.equal(/[가-힣]/.test(text), false);
      assert.equal(text.includes("private"), false);
    }
    assert.match(renderNotice(conflict), /changed elsewhere/);
    assert.match(renderNotice(damaged), /test-id/);
    hostLanguage = "ko";
    assert.equal(renderNotice(saved), "일정을 삭제했습니다.");
  } finally {
    unbind();
  }
});

test("calendar errors report each damaged record once and retain provider warnings", () => {
  const first = { itemId: "first" },
    second = { itemId: "second" };
  const warning = { code: "events_truncated", limit: 10 };
  assert.equal(
    renderCalendarErrors(
      collectionNotice([first]),
      collectionNotice([first, second, warning]),
      null,
    ),
    renderNotice(collectionNotice([first, second, warning])),
  );
});
