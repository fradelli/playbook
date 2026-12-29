import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { dropTargetClassName } from "@fradelli/ui/drag-and-drop";
import { ItemGroup } from "@fradelli/ui/item";
import { useId, useMemo } from "react";
import type { BoardColumn as Column, WorkItemStatus } from "@/api/work";
import { useSortableList } from "@/components/shared/sortable/use-sortable-list";
import { getNeighbors } from "../item-changes/item-changes.utils";
import { STATUS_LABEL } from "../work.constants";
import { BoardCard } from "./board-card";
import { getPriorityAt } from "./board-view.utils";

const EMPTY_TEXT: Record<WorkItemStatus, string> = {
  planned: "Nothing is planned.",
  ready: "Nothing is ready. A planned item becomes ready when the owner decides.",
  in_progress: "Nobody is working on an item.",
  blocked: "Nothing is blocked.",
  done: "Nothing is done yet.",
  cancelled: "Nothing was cancelled.",
};

type BoardColumnProps = {
  column: Column;
  isFiltered: boolean;
  isOpen: boolean;
  /** Without it the column is always open. */
  onToggle?: () => void;
  /** The card that a person holds. A closed column shows only this one. */
  held: string | null;
  onShowAll: () => void;
};

export function BoardColumn({ column, isFiltered, isOpen, onToggle, held, onShowAll }: BoardColumnProps) {
  const id = useId();
  const { status, total, items } = column;
  const { ref } = useSortableList(status);
  const label = STATUS_LABEL[status];
  const cards = useMemo(
    () => items.map((item, index) => ({ item, index, ...getNeighbors(items, item) })),
    [items],
  );
  const visible = isOpen ? cards : cards.filter(({ item }) => item.key === held);

  return (
    <section
      ref={ref}
      aria-labelledby={id}
      data-open={isOpen}
      data-target={visible.some(({ item }) => item.key === held)}
      className={`${dropTargetClassName} flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-surface p-3 md:min-w-56 md:flex-1 md:data-[open=false]:min-w-32 md:data-[open=false]:flex-none`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id={id} className="font-heading text-base font-semibold">
          {label}
        </h2>
        <Badge variant="secondary">{total}</Badge>
        {onToggle && (
          <Button
            variant="outline"
            size="sm"
            aria-expanded={isOpen}
            aria-label={isOpen ? `Hide ${label}` : `Show ${label}`}
            onClick={onToggle}
          >
            {isOpen ? "Hide" : "Show"}
          </Button>
        )}
      </div>
      {isOpen && total === 0 && (
        <p className="text-xs text-muted-foreground">
          {isFiltered ? "No item here passes the filters." : EMPTY_TEXT[status]}
        </p>
      )}
      {visible.length > 0 && (
        <ItemGroup className="gap-2">
          {visible.map(({ item, index, previous, next }) => {
            const priority = item.key === held ? getPriorityAt(item, column, index) : item.priority;

            return (
              <BoardCard
                key={item.key}
                item={item}
                status={status}
                index={index}
                previous={previous}
                next={next}
                newPriority={priority === item.priority ? null : priority}
              />
            );
          })}
        </ItemGroup>
      )}
      {isOpen && items.length < total && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {items.length} of {total} shown
          <Button variant="outline" size="sm" onClick={onShowAll}>
            Show all
          </Button>
        </div>
      )}
    </section>
  );
}
