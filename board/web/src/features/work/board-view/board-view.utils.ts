import type { BoardColumn, ItemChange, WorkItemPriority, WorkItemStatus, WorkItemSummary } from "@/api/work";
import { STATUS_LABEL } from "../work.constants";

const isFinal = (status: WorkItemStatus) => status === "done" || status === "cancelled";

type Found = { column: BoardColumn; index: number; item: WorkItemSummary };

export function findCard(columns: readonly BoardColumn[], key: string): Found | null {
  for (const column of columns) {
    const index = column.items.findIndex((item) => item.key === key);
    const item = column.items[index];

    if (item) {
      return { column, index, item };
    }
  }

  return null;
}

/** Puts the card in another place. Returns the same columns when it is already there. */
export function placeCard(
  columns: readonly BoardColumn[],
  key: string,
  status: WorkItemStatus,
  index: number,
): readonly BoardColumn[] {
  const found = findCard(columns, key);

  if (!found || (found.column.status === status && found.index === index)) {
    return columns;
  }

  return columns.map((column) => {
    const others = column.items.filter((item) => item.key !== key);
    const total = column.total - (column.items.length - others.length);

    if (column.status === status) {
      return { ...column, total: total + 1, items: [...others.slice(0, index), found.item, ...others.slice(index)] };
    }

    return column === found.column ? { ...column, total, items: others } : column;
  });
}

/**
 * A finished item has no order of its own: the latest one comes first. Everywhere else the card goes where the person
 * puts it.
 */
export function getAllowedIndex(
  start: readonly BoardColumn[],
  key: string,
  status: WorkItemStatus,
  index: number,
): number {
  if (!isFinal(status)) {
    return index;
  }

  const origin = findCard(start, key);

  return origin?.column.status === status ? origin.index : 0;
}

/**
 * Returns the priority that the place asks for. A column goes from P0 to P3, so the card keeps its own priority between
 * neighbors that allow it, and otherwise takes the closest one.
 */
export function getPriorityAt(item: WorkItemSummary, column: BoardColumn, index: number): WorkItemPriority | null {
  if (isFinal(column.status)) {
    return null;
  }

  const [above, below] = [column.items[index - 1]?.priority, column.items[index + 1]?.priority];
  const { priority } = item;

  if (priority === null) {
    return above ?? below ?? null;
  }

  if (above && priority < above) {
    return above;
  }

  return below && priority > below ? below : priority;
}

/**
 * Returns what a drop changes, or null when the card is where it started. `isPlaced` is false in a closed column, where
 * the person sees no places and the card keeps its position.
 */
export function getChangeOfDrop(
  start: readonly BoardColumn[],
  end: readonly BoardColumn[],
  key: string,
  isPlaced: boolean,
): ItemChange | null {
  const [origin, found] = [findCard(start, key), findCard(end, key)];

  if (!origin || !found) {
    return null;
  }

  const { column, index, item } = found;
  const { status, items } = column;
  const hasMoved = status !== origin.column.status;

  if (!hasMoved && index === origin.index) {
    return null;
  }

  const priority = getPriorityAt(item, column, index);
  const [above, below] = [items[index - 1], items[index + 1]];
  const anchor =
    priority === null || !isPlaced
      ? null
      : above?.priority === priority
        ? { side: "after" as const, nextTo: above.key }
        : below?.priority === priority
          ? { side: "before" as const, nextTo: below.key }
          : null;

  if (!anchor) {
    return hasMoved ? { kind: "status", status } : null;
  }

  return {
    kind: "order",
    ...anchor,
    ...(hasMoved && { status }),
    ...(priority !== item.priority && { priority }),
  };
}

/** Says where the card is, for a screen reader. */
export function describePlace(columns: readonly BoardColumn[], key: string): string {
  const found = findCard(columns, key);

  if (!found) {
    return "";
  }

  const { column, index, item } = found;
  const priority = getPriorityAt(item, column, index);
  const place = `${key} in ${STATUS_LABEL[column.status]}, place ${index + 1} of ${column.items.length}.`;

  return priority && priority !== item.priority ? `${place} Becomes ${priority.toUpperCase()}.` : place;
}
