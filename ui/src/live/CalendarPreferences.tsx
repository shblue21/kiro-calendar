import { NativeCheckbox } from "../platform/kiro/NativeControls";
import { InlineError } from "../layout/InlineError";
import { Section } from "../layout/WorkspacePage";
import { useState } from "react";
import { t } from "../i18n/index.ts";
import type { Notice } from "../i18n/notice.ts";
import { renderNotice } from "../i18n/notice.ts";
import { DestinationSelect } from "./DestinationSelect";
import { errorNotice } from "./api";
import type {
  Connection,
  CalendarPreferences as Preferences,
  PreferenceChange,
} from "./types";
export function CalendarPreferences({
  value,
  connections,
  onSave,
}: {
  value: Preferences;
  connections: Connection[];
  onSave: (change: PreferenceChange) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Notice | null>(null);
  async function update(change: PreferenceChange) {
    setBusy(true);
    setError(null);
    try {
      await onSave(change);
    } catch (e) {
      setError(errorNotice(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Section
      title={t("common.defaultCalendar")}
      description={t("settings.localStorageDescription")}
    >
      <DestinationSelect
        label={t("common.defaultSaveCalendar")}
        disabled={busy}
        connections={connections}
        value={value.defaultDestination}
        onChange={(target) => void update({ defaultDestination: target })}
      />
      <NativeCheckbox
        disabled={busy}
        checked={value.showCrew}
        onChange={(e) => void update({ showCrew: e.target.checked })}
      >
        {t("common.showCrewCalendar")}
      </NativeCheckbox>
      {error && <InlineError>{renderNotice(error)}</InlineError>}
    </Section>
  );
}
