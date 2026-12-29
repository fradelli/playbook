import { useCallback } from "react";
import { getWorkItemHistory } from "@/api/work";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { describeFieldChange } from "./item-history.utils";

const DATE = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

type ItemHistoryProps = {
  itemKey: string;
  /** The history loads again when the item has another one. */
  version: number;
};

/** Shows who changed what, and when. */
export function ItemHistory({ itemKey, version }: ItemHistoryProps) {
  const load = useCallback(() => getWorkItemHistory(itemKey), [itemKey]);
  const { data, error, retry } = useRequest(load, version);

  if (error !== null) {
    return <LoadError subject="The history" onRetry={retry} />;
  }

  if (!data) {
    return <p role="status">Loading the history…</p>;
  }

  if (data.length === 0) {
    return <p className="text-sm text-muted-foreground">Nobody changed this item in the board yet.</p>;
  }

  return (
    <ol className="flex flex-col gap-3 text-sm">
      {data.map((event) => (
        <li key={`${event.createdAt} ${event.kind}`} className="flex flex-col gap-1 rounded-md border border-border p-3">
          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{event.actor}</span>,{" "}
            <time dateTime={event.createdAt}>{DATE.format(new Date(event.createdAt))}</time>
          </span>
          {event.changes.map((change) => (
            <span key={change.field} className="break-words">
              {describeFieldChange(change)}
            </span>
          ))}
        </li>
      ))}
    </ol>
  );
}
