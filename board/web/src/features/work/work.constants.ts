import type { StatusBadgeTone } from "@fradelli/ui/status-badge";
import type { Condition, WorkItemPriority, WorkItemStatus, WorkItemType } from "@/api/work";

/** In the order of the work. */
export const STATUSES: readonly WorkItemStatus[] = ["planned", "ready", "in_progress", "blocked", "done", "cancelled"];

export const STATUS_LABEL: Record<WorkItemStatus, string> = {
  planned: "Planned",
  ready: "Ready",
  in_progress: "In progress",
  blocked: "Blocked",
  done: "Done",
  cancelled: "Cancelled",
};

export const STATUS_TONE: Record<WorkItemStatus, StatusBadgeTone> = {
  planned: "neutral",
  ready: "info",
  in_progress: "warning",
  blocked: "lilac",
  done: "success",
  cancelled: "neutral",
};

export const TYPE_LABEL: Record<WorkItemType, string> = { epic: "Epic", story: "Story", task: "Task" };

export const PRIORITY_LABEL: Record<WorkItemPriority, string> = {
  p0: "P0, before everything else",
  p1: "P1, next",
  p2: "P2, normal order",
  p3: "P3, later",
};

export const CONDITION_LABEL: Record<Condition["kind"], string> = {
  decision: "Decision",
  review: "Review",
  manual_validation: "Manual check",
  external: "External condition",
};

/** One color for each project, by its slug. A project without one keeps the neutral tag, until its color enters here. */
export const PROJECT_COLOR: Record<string, string> = {
  kaizen: "border-category-cyan-border bg-category-cyan-subtle text-category-cyan-100",
  suna: "border-category-orange-border bg-category-orange-subtle text-category-orange-100",
  "design-system": "border-category-indigo-border bg-category-indigo-subtle text-category-indigo-100",
  playbook: "border-category-magenta-border bg-category-magenta-subtle text-category-magenta-100",
  portfolio: "border-category-lime-border bg-category-lime-subtle text-category-lime-100",
};

/** The color of `PROJECT_COLOR` for the lines of a drawing. */
export const PROJECT_LINE_COLOR: Record<string, string> = {
  kaizen: "text-category-cyan",
  suna: "text-category-orange",
  "design-system": "text-category-indigo",
  playbook: "text-category-magenta",
  portfolio: "text-category-lime",
};

/** Tones of one color, the strongest for what comes first. No project uses this color. */
export const PRIORITY_COLOR: Record<WorkItemPriority, string> = {
  p0: "border-transparent bg-category-red text-category-red-foreground",
  p1: "border-transparent bg-category-red-border text-foreground",
  p2: "border-category-red-border bg-category-red-subtle text-foreground",
  p3: "border-transparent bg-category-red-subtle text-category-red-100",
};
