import { Item, ItemContent, ItemGroup } from "@fradelli/ui/item";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";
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
    return (
      <LoadingRegion label="Loading the history">
        <Skeleton className="h-20 w-full" />
      </LoadingRegion>
    );
  }

  if (data.length === 0) {
    return <p className="text-sm text-muted-foreground">Nobody changed this item in the board yet.</p>;
  }

  return (
    <ItemGroup className="gap-2">
      {data.map((event) => (
        <Item key={`${event.createdAt} ${event.kind}`} role="listitem" variant="outline" size="sm">
          <ItemContent className="min-w-0">
            <span className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{event.actor}</span>,{" "}
              <time dateTime={event.createdAt}>{DATE.format(new Date(event.createdAt))}</time>
            </span>
            {event.changes.map((change) => (
              <span key={change.field} className="break-words">
                {describeFieldChange(change)}
              </span>
            ))}
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
