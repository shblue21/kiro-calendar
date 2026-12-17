import type { EventSeed, EventTimes } from "../calendar/creation";
import { useAppApi, useAppInfo } from "@kirocrew/app-sdk";
import { useState } from "react";
import type { CivilDate } from "../calendar/dates.ts";
import { confirmationAction } from "../i18n/delivery";
import { t } from "../i18n/index.ts";
import { DestinationSelect, destinationKey } from "./DestinationSelect";
import type { EventFields } from "./eventFields";
import { EventForm } from "./EventForm";
import type { CalendarItem, Connection, Destination } from "./types";
import { can } from "./types";
import { parseItemResponse } from "./responses";
type Common = {
  date: CivilDate;
  timezone: string;
  refreshTimezone: () => Promise<string>;
  onClose: () => void;
  onSaved: (item: CalendarItem) => Promise<void>;
};
type Targeted = Common & {
  connections: Connection[];
  defaultDestination: Destination;
};
export type EventEditorState =
  | { kind: "new"; seed: EventSeed }
  | { kind: "proposal"; item: CalendarItem }
  | { kind: "edit"; item: CalendarItem };

export function EventEditor({
  editor,
  ...props
}: Targeted & { editor: EventEditorState }) {
  switch (editor.kind) {
    case "new":
      return (
        <NewEventEditor
          {...props}
          date={editor.seed.date}
          initialTimes={editor.seed.times}
        />
      );
    case "proposal":
      return <ProposalEditor {...props} item={editor.item} />;
    case "edit":
      return <ConfirmedEventEditor {...props} item={editor.item} />;
  }
}

function saveLabel(target: Destination, connections: Connection[], localLabel: string) {
  const connection = connections.find((c) => c.id === target.connectionId);
  return target.connectionId === "crew"
    ? localLabel
    : confirmationAction(connection?.confirmation, connection?.provider);
}
function NewEventEditor(props: Targeted & { initialTimes?: EventTimes }) {
  const api = useAppApi(),
    { name } = useAppInfo();
  const [target, setTarget] = useState(props.defaultDestination),
    [requestId] = useState(() => crypto.randomUUID());
  return (
    <EventForm
      {...props}
      heading={t("common.addEvent")}
      label={t("common.newEvent")}
      submitLabel={saveLabel(target, props.connections, t("common.save"))}
      targetChanged={
        destinationKey(target) !== destinationKey(props.defaultDestination)
      }
      onSubmit={async (fields) => {
        const result = parseItemResponse(
          await api.post(`/api/apps/${name}/calendar/items`, {
            ...fields,
            destination: target,
            requestId,
          }),
        );
        await props.onSaved(result.item);
      }}
    >
      <DestinationSelect
        connections={props.connections}
        value={target}
        onChange={setTarget}
      />
    </EventForm>
  );
}
function ProposalEditor(
  props: Targeted & {
    item: CalendarItem;
  },
) {
  const api = useAppApi(),
    { name } = useAppInfo();
  const itemPath = `/api/apps/${name}/calendar/items/${props.item.id}`;
  const [target, setTarget] = useState(props.defaultDestination),
    [requestId] = useState(() => crypto.randomUUID());
  const canAccept = can(props.item, "accept");
  const saveDraftLabel = t("common.saveDraftChanges");

  async function saveDraft(fields: EventFields) {
    const result = parseItemResponse(
      await api.put(itemPath, {
        ...fields,
        revision: props.item.revision,
      }),
    );
    await props.onSaved(result.item);
  }

  async function accept(fields: EventFields) {
    const result = parseItemResponse(
      await api.post(`${itemPath}/accept`, {
        ...fields,
        revision: props.item.revision,
        destination: target,
        requestId,
      }),
    );
    await props.onSaved(result.item);
  }

  return (
    <EventForm
      {...props}
      heading={t("common.reviewSuggestion")}
      label={t("common.draftForReview")}
      submitLabel={
        canAccept
          ? saveLabel(target, props.connections, t("common.saveAsEvent"))
          : saveDraftLabel
      }
      targetChanged={
        canAccept && destinationKey(target) !== destinationKey(props.defaultDestination)
      }
      secondary={canAccept ? { label: saveDraftLabel, action: saveDraft } : undefined}
      onSubmit={canAccept ? accept : saveDraft}
    >
      {canAccept && (
        <DestinationSelect
          connections={props.connections}
          value={target}
          onChange={setTarget}
        />
      )}
    </EventForm>
  );
}
function ConfirmedEventEditor(
  props: Common & {
    item: CalendarItem;
    connections: Connection[];
  },
) {
  const api = useAppApi(),
    { name } = useAppInfo();
  const [target, setTarget] = useState(props.item.destination);
  const retarget = can(props.item, "retarget");
  return (
    <EventForm
      {...props}
      heading={t("common.editEventDetails")}
      label={retarget ? t("common.editExternalSaveDetails") : "Crew Calendar"}
      submitLabel={
        retarget
          ? saveLabel(target, props.connections, t("common.saveChanges"))
          : t("common.saveChanges")
      }
      targetChanged={destinationKey(target) !== destinationKey(props.item.destination)}
      onSubmit={async (fields) => {
        const result = parseItemResponse(
          await api.put(`/api/apps/${name}/calendar/items/${props.item.id}`, {
            ...fields,
            revision: props.item.revision,
            ...(retarget ? { destination: target } : {}),
          }),
        );
        await props.onSaved(result.item);
      }}
    >
      {retarget ? (
        <DestinationSelect
          connections={props.connections}
          value={target}
          onChange={setTarget}
        />
      ) : null}
    </EventForm>
  );
}
