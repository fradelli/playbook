import type { FieldChange, WorkItemPriority, WorkItemStatus } from "@/api/work";
import { STATUS_LABEL } from "../work.constants";

const FIELD_LABEL: Record<FieldChange["field"], string> = {
  status: "Status",
  priority: "Priority",
  result: "Result",
  order: "Order",
  assignee: "Assignee",
  branch: "Branch",
  next_action: "Next action",
  condition: "Blocked by",
};

const formatValue = (field: FieldChange["field"], value: string | null): string => {
  if (value === null) {
    return field === "assignee" ? "nobody" : "none";
  }

  if (field === "status") {
    return STATUS_LABEL[value as WorkItemStatus];
  }

  return field === "priority" ? (value as WorkItemPriority).toUpperCase() : value;
};

/** Says one change in one line. A long text only says that it changed, because the item shows the current one. */
export function describeFieldChange({ field, from, to }: FieldChange): string {
  const label = FIELD_LABEL[field];

  switch (field) {
    case "order":
      return `${label}: ${to === "before all" ? "first in its priority" : to === "after all" ? "last in its priority" : to}`;
    case "condition":
      return `${label}: ${to}`;
    case "result":
    case "next_action":
      return `${label}: ${from === null ? "written" : to === null ? "removed" : "changed"}`;
    default:
      return `${label}: ${formatValue(field, from)} → ${formatValue(field, to)}`;
  }
}
