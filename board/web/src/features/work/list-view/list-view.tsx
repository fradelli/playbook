import { Button } from "@fradelli/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@fradelli/ui/empty";
import { useCallback } from "react";
import { listWorkItems, type Project, type WorkQuery } from "@/api/work";
import { useItemChanges } from "../item-changes/item-changes-context";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { ViewSkeleton } from "../view-skeleton";
import { count } from "../work.utils";
import type { WorkGrouping } from "../work-filters/work-filters.utils";
import { ItemGroups } from "./item-groups";

type ListViewProps = {
  /** The filters as JSON, so the view loads again only when one changes. */
  query: string;
  grouping: WorkGrouping;
  projects: readonly Project[];
  /** False when the filters leave every finished item out. */
  showsFinished: boolean;
  onShowFinished: () => void;
  onShowAllFinished: () => void;
};

/** Shows everything that passes the filters. */
export function ListView({
  query,
  grouping,
  projects,
  showsFinished,
  onShowFinished,
  onShowAllFinished,
}: ListViewProps) {
  const { revision } = useItemChanges();
  const load = useCallback(() => listWorkItems(JSON.parse(query) as WorkQuery), [query]);
  const { data: list, error, isLoading, retry } = useRequest(load, revision);

  if (error !== null) {
    return <LoadError subject="The work" onRetry={retry} />;
  }

  if (!list) {
    return <ViewSkeleton />;
  }

  return (
    <div aria-busy={isLoading} className="flex flex-col gap-6 aria-busy:opacity-60">
      <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
        <p role="status">
          {count(list.items.length, "item")}
          {list.hiddenFinished > 0 && `, and ${count(list.hiddenFinished, "finished item")} not shown`}
        </p>
        {list.hiddenFinished > 0 && (
          <Button variant="outline" size="sm" onClick={showsFinished ? onShowAllFinished : onShowFinished}>
            {showsFinished ? "Show all" : "Show finished"}
          </Button>
        )}
      </div>
      {list.items.length > 0 ? (
        <ItemGroups list={list} grouping={grouping} projects={projects} />
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No item to show</EmptyTitle>
            <EmptyDescription>
              {list.hiddenFinished > 0
                ? "Only finished items pass the filters."
                : "Change the search or a filter to see more."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
