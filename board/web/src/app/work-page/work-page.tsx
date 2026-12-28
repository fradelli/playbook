import { Button } from "@fradelli/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@fradelli/ui/empty";
import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { listProjects, listWorkItems, type Project, type WorkListQuery } from "@/api/work";
import { type GetItemAddress, ItemAddressContext } from "@/features/work/item-address";
import { ItemPanel } from "@/features/work/item-panel/item-panel";
import { LoadError } from "@/features/work/load-error";
import { SearchField } from "@/features/work/search-field/search-field";
import { useRequest } from "@/features/work/use-request";
import { count } from "@/features/work/work.utils";
import { WorkFilters } from "@/features/work/work-filters/work-filters";
import {
  readFilters,
  readGrouping,
  toListQuery,
  type WorkFilters as Filters,
  writeFilters,
} from "@/features/work/work-filters/work-filters.utils";
import { WorkList } from "@/features/work/work-list/work-list";

const NO_PROJECTS: readonly Project[] = [];

/** The address keeps the filters and the open item, so a link shows the same thing to another person. */
export function WorkPage() {
  const [address, setAddress] = useSearchParams();
  const filters = readFilters(address);
  const grouping = readGrouping(address);
  const { data: projects } = useRequest(listProjects);

  // Text, so that the list loads again only when the question changes, and not when an item opens.
  const query = JSON.stringify(toListQuery(address));
  const load = useCallback(() => listWorkItems(JSON.parse(query) as WorkListQuery), [query]);
  const { data: list, error, isLoading, retry } = useRequest(load);

  const addressWithoutItem = useMemo(() => {
    const next = new URLSearchParams(address);
    next.delete("item");

    return next.toString();
  }, [address]);
  const getItemAddress = useCallback<GetItemAddress>((key) => {
    const next = new URLSearchParams(addressWithoutItem);
    next.set("item", key);

    return `/work?${next}`;
  }, [addressWithoutItem]);

  // The router draws a change later, so a second one right after it starts from the browser and not from `address`.
  const update = useCallback(
    (edit: (current: URLSearchParams) => URLSearchParams, options?: { replace: boolean }) =>
      setAddress(edit(new URLSearchParams(window.location.search)), options),
    [setAddress],
  );
  const changeFilters = (changes: Partial<Filters>) => update((current) => writeFilters(current, changes));
  const change = (name: string, value: string | null) =>
    update((current) => {
      if (value === null) {
        current.delete(name);
      } else {
        current.set(name, value);
      }

      return current;
    });
  // Each letter would be a step of the browser history, so the text replaces the current one.
  const searchText = useCallback(
    (text: string) => update((current) => writeFilters(current, { text }), { replace: true }),
    [update],
  );

  return (
    <ItemAddressContext value={getItemAddress}>
      <title>Work · Fradelli board</title>
      <h1 className="mb-4 font-heading text-2xl font-semibold">Work</h1>
      <div className="mb-6 flex flex-col gap-3">
        <SearchField text={filters.text} onChange={searchText} onOpenItem={(key) => change("item", key)} />
        <WorkFilters
          filters={filters}
          grouping={grouping}
          projects={projects ?? NO_PROJECTS}
          onChange={changeFilters}
          onGroupingChange={(value) => change("group", value === "epic" ? null : value)}
        />
      </div>

      {error !== null && <LoadError subject="The work" onRetry={retry} />}
      {!list && error === null && (
        <LoadingRegion label="Loading the work" className="flex flex-col gap-3">
          <Skeleton className="h-6 w-60" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </LoadingRegion>
      )}
      {list && (
        <div aria-busy={isLoading} className="flex flex-col gap-6 aria-busy:opacity-60">
          <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <p role="status">
              {count(list.items.length, "item")}
              {list.hiddenFinished > 0 && `, and ${count(list.hiddenFinished, "finished item")} not shown`}
            </p>
            {list.hiddenFinished > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  filters.status === "open"
                    ? changeFilters({ status: "all" })
                    : change("finished", "all")
                }
              >
                {filters.status === "open" ? "Show finished" : "Show all"}
              </Button>
            )}
          </div>
          {list.items.length > 0 ? (
            <WorkList list={list} grouping={grouping} projects={projects ?? NO_PROJECTS} />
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
      )}
      <ItemPanel
        itemKey={address.get("item")}
        projects={projects ?? NO_PROJECTS}
        onClose={() => change("item", null)}
      />
    </ItemAddressContext>
  );
}
