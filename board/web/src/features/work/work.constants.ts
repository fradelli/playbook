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
