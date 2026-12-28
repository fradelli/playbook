import { ApiError } from "@/api/client";
import type { ItemChange, WorkItemPriority, WorkItemSummary } from "@/api/work";
import { STATUS_LABEL } from "../work.constants";
import { describeWaitsFor, isFinished } from "../work.utils";

/** What a change still needs from the person. */
export type Need = "result" | "block" | "priority" | "raise";

/** Returns what to ask before the change goes to the API. */
export function getFirstNeed(item: WorkItemSummary, change: ItemChange): Need | null {
  if (change.kind !== "status") {
    return null;
  }

  if (change.status === "done") {
    return "result";
  }

  return isFinished(item) && change.status !== "cancelled" ? "priority" : null;
}

const NEED_BY_CODE: Record<string, Need> = {
  block_reason_needed: "block",
  dependencies_have_lower_priority: "raise",
  priority_needed: "priority",
  result_needed: "result",
};

/** Returns what the API asked for when it refused the change. */
export const getNeedOf = (error: unknown): Need | null =>
  error instanceof ApiError ? (NEED_BY_CODE[error.code] ?? null) : null;

const MESSAGES: Record<string, string> = {
  assignee_not_allowed: "This account cannot receive an item. Choose another one.",
  completion_condition_open: "A condition still stops the end. Resolve it before the item becomes done.",
  epic_follows_items: "The status of an epic comes from its stories and tasks.",
  finished_has_no_priority: "A finished item has no priority and no order.",
  forbidden: "Your account only reads the board. Ask an administrator for access.",
  item_archived: "This item is archived, so it does not change.",
  network_error: "The board did not answer. Check your connection and try again.",
  other_priority: "The order changes only among open items of the same priority. Change the priority first.",
  result_needed: "Write the result first. An item becomes done only with a result.",
  start_condition_open: "A condition still stops the start. Resolve it first.",
  validation_error: "The board refused these values. Check them and try again.",
};

/** Says which rule refused the change, with the items that cause it. */
export function getRefusalText(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Something went wrong. Try again.";
  }

  const keys = describeWaitsFor({ waitsFor: [...error.itemKeys] });

  switch (error.code) {
    case "dependencies_not_done":
      return `It waits for ${keys}. An item becomes ready or starts only when every dependency is done.`;
    case "children_not_finished":
      return `These tasks are still open: ${keys}. A story becomes done after its tasks end.`;
    case "dependents_have_higher_priority":
      return `These items depend on it and have a higher priority: ${keys}. Lower their priority first.`;
    default:
      return MESSAGES[error.code] ?? "Something went wrong. Try again.";
  }
}

/** Says what the item is now, after another person changed it. */
export function describeConflict(current: WorkItemSummary): string {
  const facts = [
    STATUS_LABEL[current.status],
    current.priority?.toUpperCase(),
    current.assignee ? `assigned to ${current.assignee}` : "without an assignee",
  ].filter(Boolean);

  return `${current.key} changed after you opened it. Now it is ${facts.join(", ")}. Check it before you try again.`;
}

/** Says what a change did, for a screen reader. */
export function describeChange(item: WorkItemSummary, change: ItemChange): string {
  switch (change.kind) {
    case "status":
      return `${item.key} moved to ${STATUS_LABEL[item.status]}.`;
    case "priority":
      return `${item.key} has the priority ${item.priority?.toUpperCase()}.`;
    case "order":
      return `${item.key} has a new place in ${STATUS_LABEL[item.status]}, with the priority ${item.priority?.toUpperCase()}.`;
    case "details":
      return `${item.key} is saved.`;
  }
}

type Neighbors = { previous: string | null; next: string | null };

/** Returns the closest items of the same priority, the only ones that can change places with this one. */
export function getNeighbors(items: readonly WorkItemSummary[], item: WorkItemSummary): Neighbors {
  const peers = items.filter(({ priority }) => priority === item.priority);
  const index = peers.findIndex(({ key }) => key === item.key);

  return { previous: peers[index - 1]?.key ?? null, next: peers[index + 1]?.key ?? null };
}

export const PRIORITIES: readonly WorkItemPriority[] = ["p0", "p1", "p2", "p3"];
