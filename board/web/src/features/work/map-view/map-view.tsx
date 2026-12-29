import { Button } from "@fradelli/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@fradelli/ui/empty";
import { useCallback } from "react";
import { Link } from "react-router";
import { ApiError } from "@/api/client";
import { getMap, type Project, type WorkQuery } from "@/api/work";
import { useItemAddress } from "../item-address";
import { useItemChanges } from "../item-changes/item-changes-context";
import { ItemTitleText } from "../item-row/item-title";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { ViewSkeleton } from "../view-skeleton";
import { count } from "../work.utils";
import { MapDrawing, MapLegend } from "./map-drawing";

type MapViewProps = {
  /** Null while the filter has every project. */
  project: string | null;
  /** The filters as JSON, so the view loads again only when one changes. */
  query: string;
  projects: readonly Project[];
  listAddress: string;
  onChooseProject: (project: string) => void;
};

/** Shows how far one project is. */
export function MapView({ project, query, projects, listAddress, onChooseProject }: MapViewProps) {
  if (project !== null) {
    return <OneProject query={query} listAddress={listAddress} />;
  }

  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Choose a project</EmptyTitle>
        <EmptyDescription>The map shows one project at a time.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <ul aria-label="Projects" className="flex flex-wrap justify-center gap-2">
          {projects.map(({ slug, name }) => (
            <li key={slug}>
              <Button variant="outline" onClick={() => onChooseProject(slug)}>
                {name}
              </Button>
            </li>
          ))}
        </ul>
      </EmptyContent>
    </Empty>
  );
}

function OneProject({ query, listAddress }: Pick<MapViewProps, "query" | "listAddress">) {
  const { revision } = useItemChanges();
  const getItemAddress = useItemAddress();
  const load = useCallback(() => getMap(JSON.parse(query) as WorkQuery), [query]);
  const { data: map, error, isLoading, retry } = useRequest(load, revision);

  if (error instanceof ApiError && error.code === "project_not_found") {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Project not found</EmptyTitle>
          <EmptyDescription>Choose another project in the filters.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (error !== null) {
    return <LoadError subject="The map" onRetry={retry} />;
  }

  if (!map) {
    return <ViewSkeleton />;
  }

  if (map.phases.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No phases yet</EmptyTitle>
          <EmptyDescription>The map places epics by phase, and this project has none.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="outline">
            <Link to={listAddress}>Show the epics in List</Link>
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  const passing = map.epics.filter((entry) => entry.passesFilters).length;
  const withoutPhase = map.epics.filter((entry) => !entry.phase);

  return (
    <div aria-busy={isLoading} className="flex flex-col gap-3 aria-busy:opacity-60">
      <p role="status" className="text-sm text-muted-foreground">
        {passing === map.epics.length
          ? count(passing, "epic")
          : `${passing} of ${count(map.epics.length, "epic")} ${passing === 1 ? "passes" : "pass"} the filters`}
        . An arrow goes from what ends first to what waits.
      </p>
      {/* A person who uses only the keyboard scrolls the drawing with the arrow keys. */}
      {/* eslint-disable jsx-a11y/no-noninteractive-tabindex */}
      <div
        role="region"
        aria-label="Map of the project"
        tabIndex={0}
        className="overflow-x-auto rounded-md border border-border bg-surface focus-visible:outline-2 focus-visible:outline-focus-ring"
      >
        <MapDrawing map={map} />
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}
      <MapLegend />
      {withoutPhase.length > 0 && (
        <section aria-labelledby="without-phase" className="flex flex-col gap-2">
          <h2 id="without-phase" className="font-heading text-base font-semibold">
            Epics without a phase
          </h2>
          <ul className="flex flex-col gap-1 text-sm">
            {withoutPhase.map(({ epic }) => (
              <li key={epic.key}>
                <Link
                  to={getItemAddress(epic.key)}
                  className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-focus-ring"
                >
                  <span className="font-mono text-xs text-muted-foreground">{epic.key}</span>{" "}
                  <ItemTitleText title={epic.title} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
