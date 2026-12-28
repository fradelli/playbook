import type { EpicProgress, Project, WorkItemSummary, WorkList } from "@/api/work";
import { STATUS_LABEL, STATUSES } from "../work.constants";
import type { WorkGrouping } from "../work-filters/work-filters.utils";

export type WorkGroup = {
  id: string;
  title: string;
  /** Present when the group is an epic. */
  epic: EpicProgress | null;
  items: WorkItemSummary[];
};

/** Splits the list without changing the order inside a group. A group without an item stays out, except an epic. */
export function groupItems(list: WorkList, grouping: WorkGrouping, projects: readonly Project[]): WorkGroup[] {
  if (grouping === "epic") {
    const items = Map.groupBy(list.items, (item) => item.epicKey);

    return list.epics.map((epic) => ({ id: epic.key, title: epic.title, epic, items: items.get(epic.key) ?? [] }));
  }

  if (grouping === "status") {
    const items = Map.groupBy(list.items, (item) => item.status);

    return STATUSES.map((status) => ({
      id: status,
      title: STATUS_LABEL[status],
      epic: null,
      items: items.get(status) ?? [],
    })).filter((group) => group.items.length > 0);
  }

  return [...Map.groupBy(list.items, (item) => item.project)]
    .map(([slug, items]) => ({
      id: slug,
      title: projects.find((project) => project.slug === slug)?.name ?? slug,
      epic: null,
      items,
    }))
    .sort((one, other) => one.title.localeCompare(other.title, "en"));
}
