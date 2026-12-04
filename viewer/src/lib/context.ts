// The loaded roadmap and the filter state shared by the pages.
import { createContext, useContext } from "react";
import type { RoadmapData, Task } from "../data/types";
import { isFinal, matchesTask, type RoadmapIndex } from "./roadmap";
import type { Route } from "./route";

export type Filters = { epic: string; query: string; onlyReady: boolean; showFinal: boolean; lane: "epic" | "wave" };

export type ViewState = {
  project: string;
  matrix: Filters;
  kanban: Filters;
  docs: { kind: string; query: string };
};

export type Roadmap = {
  data: RoadmapData;
  index: RoadmapIndex;
  route: Route;
  view: ViewState;
  setProject: (project: string) => void;
  setView: (change: (view: ViewState) => ViewState) => void;
};

export const RoadmapContext = createContext<Roadmap | null>(null);

export function useRoadmapContext(): Roadmap {
  const value = useContext(RoadmapContext);
  if (!value) throw new Error("useRoadmapContext needs a loaded roadmap.");
  return value;
}

export const projectName = (roadmap: Roadmap, id: string) => roadmap.index.projectsById.get(id)?.name ?? id;
export const inProject = (roadmap: Roadmap, item: { project: string }) =>
  roadmap.view.project === "all" || item.project === roadmap.view.project;

// The tasks the matrix and the kanban show with their filters.
export function applyFilters(roadmap: Roadmap, tasks: Task[], filters: Filters): Task[] {
  return tasks.filter(
    (task) =>
      inProject(roadmap, task) &&
      (filters.epic === "all" || task.epic === filters.epic) &&
      matchesTask(task, filters.query) &&
      (!filters.onlyReady || task.canStart) &&
      (filters.showFinal || !isFinal(task.status)),
  );
}
