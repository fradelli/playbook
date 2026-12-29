import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { listProjects, type Project } from "@/api/work";
import { BoardView } from "@/features/work/board-view/board-view";
import { type GetItemAddress, ItemAddressContext } from "@/features/work/item-address";
import { ItemPanel } from "@/features/work/item-panel/item-panel";
import { ListView } from "@/features/work/list-view/list-view";
import { MapView } from "@/features/work/map-view/map-view";
import { NowView } from "@/features/work/now-view/now-view";
import { SearchField } from "@/features/work/search-field/search-field";
import { useRequest } from "@/features/work/use-request";
import { ViewSwitch } from "@/features/work/view-switch/view-switch";
import { getViewAddress, readView } from "@/features/work/view-switch/view-switch.utils";
import { WorkFilters } from "@/features/work/work-filters/work-filters";
import {
  isFiltered,
  readFilters,
  readGrouping,
  toQuery,
  type WorkFilters as Filters,
  writeFilters,
} from "@/features/work/work-filters/work-filters.utils";
import { WorkChanges } from "../work-changes/work-changes";

const NO_PROJECTS: readonly Project[] = [];

/** The address keeps the view, the filters, and the open item, so a link shows the same thing to another person. */
export function WorkPage() {
  const [address, setAddress] = useSearchParams();
  const filters = readFilters(address);
  const view = readView(address);
  const grouping = readGrouping(address);
  const { data: projects } = useRequest(listProjects);

  // Text, so that a view loads again only when the question changes, and not when an item opens.
  const query = JSON.stringify(toQuery(address, view));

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
    <WorkChanges>
      <ItemAddressContext value={getItemAddress}>
        <title>Work · Fradelli board</title>
        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <h1 className="font-heading text-2xl font-semibold">Work</h1>
          <ViewSwitch address={address} view={view} />
        </div>
        <div className="mb-6 flex flex-col gap-3">
          <SearchField text={filters.text} onChange={searchText} onOpenItem={(key) => change("item", key)} />
          <WorkFilters
            filters={filters}
            grouping={view === "list" ? grouping : null}
            projects={projects ?? NO_PROJECTS}
            onChange={changeFilters}
            onGroupingChange={(value) => change("group", value === "epic" ? null : value)}
          />
        </div>

        {view === "now" && <NowView query={query} isFiltered={isFiltered(filters)} projects={projects ?? NO_PROJECTS} />}
        {view === "board" && (
          <BoardView
            query={query}
            isFiltered={isFiltered(filters)}
            onShowAllFinished={() => change("finished", "all")}
          />
        )}
        {view === "list" && (
          <ListView
            query={query}
            grouping={grouping}
            projects={projects ?? NO_PROJECTS}
            showsFinished={filters.status !== "open"}
            onShowFinished={() => changeFilters({ status: "all" })}
            onShowAllFinished={() => change("finished", "all")}
          />
        )}
        {view === "map" && (
          <MapView
            project={filters.project === "all" ? null : filters.project}
            query={query}
            projects={projects ?? NO_PROJECTS}
            listAddress={getViewAddress(address, "list")}
            onChooseProject={(project) => changeFilters({ project })}
          />
        )}
        <ItemPanel
          itemKey={address.get("item")}
          projects={projects ?? NO_PROJECTS}
          onClose={() => change("item", null)}
        />
      </ItemAddressContext>
    </WorkChanges>
  );
}
