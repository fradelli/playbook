import type { WorkItemPriority, WorkItemStatus, WorkItemType, WorkListQuery } from "@/api/work";
import { STATUSES } from "../work.constants";

/** Every filter as text. `all` lets everything pass. */
export type WorkFilters = {
  project: string;
  status: "open" | "all" | WorkItemStatus;
  type: "all" | WorkItemType;
  priority: "all" | WorkItemPriority;
  assignee: "all" | "me" | "nobody";
  readiness: "all" | "can_start" | "planned_without_open_dependency";
  text: string;
};

export type WorkGrouping = "epic" | "status" | "project";

export const DEFAULT_FILTERS: WorkFilters = {
  project: "all",
  status: "open",
  type: "all",
  priority: "all",
  assignee: "all",
  readiness: "all",
  text: "",
};

const VALUES = {
  status: ["open", "all", ...STATUSES],
  type: ["all", "epic", "story", "task"],
  priority: ["all", "p0", "p1", "p2", "p3"],
  assignee: ["all", "me", "nobody"],
  readiness: ["all", "can_start", "planned_without_open_dependency"],
} as const satisfies { [K in Exclude<keyof WorkFilters, "project" | "text">]: readonly WorkFilters[K][] };

const GROUPINGS: readonly WorkGrouping[] = ["epic", "status", "project"];
const FINISHED_LIMIT = 50;
const EVERY_FINISHED = 5000;

/** An address can be old or typed by hand, so an unknown value becomes the default. */
const pick = <T extends string>(value: string | null, values: readonly T[]): T =>
  values.find((option) => option === value) ?? values[0]!;

export const readFilters = (address: URLSearchParams): WorkFilters => ({
  project: address.get("project") || DEFAULT_FILTERS.project,
  status: pick(address.get("status"), VALUES.status),
  type: pick(address.get("type"), VALUES.type),
  priority: pick(address.get("priority"), VALUES.priority),
  assignee: pick(address.get("assignee"), VALUES.assignee),
  readiness: pick(address.get("readiness"), VALUES.readiness),
  text: address.get("text") ?? DEFAULT_FILTERS.text,
});

export const readGrouping = (address: URLSearchParams): WorkGrouping => pick(address.get("group"), GROUPINGS);

/** Returns the address with the changes. A default value stays out of it, and so does a limit that was lifted. */
export function writeFilters(address: URLSearchParams, changes: Partial<WorkFilters>): URLSearchParams {
  const next = new URLSearchParams(address);
  next.delete("finished");

  for (const [name, value] of Object.entries(changes)) {
    if (value === DEFAULT_FILTERS[name as keyof WorkFilters]) {
      next.delete(name);
    } else {
      next.set(name, value);
    }
  }

  return next;
}

export const isFiltered = (filters: WorkFilters): boolean =>
  Object.entries(DEFAULT_FILTERS).some(([name, value]) => filters[name as keyof WorkFilters] !== value);

/** Turns the address into the question for the API. An open list asks for no finished item, only for their number. */
export function toListQuery(address: URLSearchParams): WorkListQuery {
  const { project, status, type, priority, assignee, readiness, text } = readFilters(address);
  const optional = <T extends string>(value: "all" | T) => (value === "all" ? undefined : (value as T));

  return {
    project: optional(project),
    status: status === "open" || status === "all" ? undefined : status,
    type: optional(type),
    priority: optional(priority),
    assignee: optional(assignee),
    readiness: optional(readiness),
    text: text.trim() || undefined,
    finishedLimit: status === "open" ? 0 : address.get("finished") === "all" ? EVERY_FINISHED : FINISHED_LIMIT,
  };
}
