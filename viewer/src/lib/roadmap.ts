// Read-only helpers over the roadmap data. Status, waves, and readiness come from the generator.
import type { ColorSwatchColor } from "@fradelli/ui/color-swatch";
import type { StatusBadgeTone } from "@fradelli/ui/status-badge";
import type { Counts, Epic, Project, RoadmapData, RoadmapDocument, Status, Task } from "../data/types";

export const STATUS_LABEL: Record<Status, string> = {
  PLANNED: "Planned",
  READY: "Ready",
  IN_PROGRESS: "In progress",
  BLOCKED: "Blocked",
  DONE: "Done",
  CANCELLED: "Cancelled",
};

// Palette colors of the status bar and its legend.
export const STATUS_COLOR: Record<Status, ColorSwatchColor> = {
  PLANNED: "neutral",
  READY: "blue",
  IN_PROGRESS: "yellow",
  BLOCKED: "lilac",
  DONE: "green",
  CANCELLED: "rose",
};

// One palette color per project, apart from the status colors above and the primary yellow. A new project adds its
// color here; until then it shows the neutral swatch. Card backgrounds stay neutral: only the swatch carries the color.
export const PROJECT_COLOR: Record<string, ColorSwatchColor> = {
  "design-system": "sky", // purple read as the lilac of BLOCKED
  kaizen: "cyan",
  suna: "orange",
  playbook: "pink",
  portfolio: "peach",
};

// StatusBadge has no rose tone, so CANCELLED keeps the neutral one. It has no lilac tone either: BLOCKED starts from the
// neutral tone and RoadmapStatus paints it with the lilac tokens (STATUS_BADGE_CLASS in components/pieces.tsx).
export const STATUS_TONE: Record<Status, StatusBadgeTone> = {
  PLANNED: "neutral",
  READY: "info",
  IN_PROGRESS: "warning",
  BLOCKED: "neutral",
  DONE: "success",
  CANCELLED: "neutral",
};

export const PRIORITY_DETAIL: Record<string, string> = {
  P0: "Priority P0: owner priority, starts before any other level",
  P1: "Priority P1: next",
  P2: "Priority P2: planned, normal order",
  P3: "Priority P3: backlog",
};

export const isFinal = (status: Status) => status === "DONE" || status === "CANCELLED";

export type RoadmapIndex = {
  tasksById: Map<string, Task>;
  tasksByPath: Map<string, Task>;
  epicsById: Map<string, Epic>;
  epicsByPath: Map<string, Epic>;
  documentsByPath: Map<string, RoadmapDocument>;
  projectsById: Map<string, Project>;
};

export function createIndex(data: RoadmapData): RoadmapIndex {
  return {
    tasksById: new Map(data.tasks.map((task) => [task.id, task])),
    tasksByPath: new Map(data.tasks.map((task) => [task.path, task])),
    epicsById: new Map(data.epics.map((epic) => [epic.id, epic])),
    epicsByPath: new Map(data.epics.map((epic) => [epic.path, epic])),
    documentsByPath: new Map(data.documents.map((document) => [document.path, document])),
    projectsById: new Map(data.projects.map((project) => [project.id, project])),
  };
}

export function countStatuses(statusOrder: Status[], tasks: Task[]): Counts {
  const counts = Object.fromEntries(statusOrder.map((status) => [status, 0])) as Counts;
  for (const task of tasks) counts[task.status] += 1;
  return counts;
}

export function wavesOf(tasks: Task[]): string[] {
  return [...new Set(tasks.map((task) => task.wave))].sort((a, b) => {
    if (a === "done") return 1;
    if (b === "done") return -1;
    return Number(a) - Number(b);
  });
}

export const waveLabel = (wave: string) => (wave === "done" ? "Finished" : `Wave ${wave}`);
export const percent = (part: number, total: number) => (total ? `${Math.round((part / total) * 100)}%` : "—");

export function matchesTask(task: Task, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  return !normalized || task.id.toLowerCase().includes(normalized) || task.title.toLowerCase().includes(normalized);
}

// ---------- Links ----------

export function normalizePath(path: string): string {
  const parts: string[] = [];
  for (const part of path.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") parts.pop();
    else parts.push(part);
  }
  return parts.join("/");
}

export function editorHref(data: RoadmapData, path: string): string {
  const root = decodeURI(data.repositoryUrl.replace(/^file:\/\/\/?/, "")).replace(/\/$/, "");
  return `vscode://file/${root}/${path}`;
}

// The page route of a repository file, or null when the page does not show it.
export function routeFor(index: RoadmapIndex, path: string, anchor?: string): string | null {
  const suffix = anchor ? `?a=${encodeURIComponent(anchor)}` : "";
  const task = index.tasksByPath.get(path);
  if (task) return `#/task/${task.id}${suffix}`;
  const epic = index.epicsByPath.get(path);
  if (epic) return `#/epic/${epic.id}${suffix}`;
  if (index.documentsByPath.has(path)) return `#/doc/${path}${suffix}`;
  return null;
}
