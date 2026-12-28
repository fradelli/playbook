import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { ItemGroup } from "@fradelli/ui/item";
import { useId, useState } from "react";
import type { BoardColumn as Column, WorkItemStatus, WorkItemSummary } from "@/api/work";
import { useItemChanges } from "../item-changes/item-changes-context";
import { STATUS_LABEL } from "../work.constants";
import { BoardCard } from "./board-card";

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
  /** A collapsed column shows only its count until the user opens it. */
  startsCollapsed: boolean;
  /** The card that the person holds. */
  dragged: WorkItemSummary | null;
  onDrag: (item: WorkItemSummary | null) => void;
  onShowAll: () => void;
};

export function BoardColumn({ column, isFiltered, startsCollapsed, dragged, onDrag, onShowAll }: BoardColumnProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(!startsCollapsed);
  const { start } = useItemChanges();
  const [isTarget, setIsTarget] = useState(false);
  const { status, total, items } = column;
  const canReceive = dragged !== null && dragged.status !== status;
  const label = STATUS_LABEL[status];

  return (
    // Only a mouse drags. The menu of each card makes the same moves by keyboard.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-labelledby={id}
      data-open={isOpen}
      data-target={canReceive && isTarget}
      onDragOver={(event) => {
        if (canReceive) {
          event.preventDefault();
          setIsTarget(true);
        }
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsTarget(false);
        }
      }}
      onDrop={(event) => {
        setIsTarget(false);

        if (canReceive) {
          event.preventDefault();
          onDrag(null);
          start(dragged, { kind: "status", status });
        }
      }}
      className="flex min-w-0 data-[target=true]:border-primary flex-col gap-3 rounded-lg border border-border bg-surface p-3 md:min-w-56 md:flex-1 md:data-[open=false]:min-w-32 md:data-[open=false]:flex-none"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 id={id} className="font-heading text-base font-semibold">
          {label}
        </h2>
        <Badge variant="secondary">{total}</Badge>
        {startsCollapsed && (
          <Button
            variant="outline"
            size="sm"
            aria-expanded={isOpen}
            aria-label={isOpen ? `Hide ${label}` : `Show ${label}`}
            onClick={() => setIsOpen((current) => !current)}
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
      {isOpen && items.length > 0 && (
        <ItemGroup className="gap-2">
          {items.map((item) => (
            <BoardCard key={item.key} item={item} items={items} dragged={dragged} onDrag={onDrag} />
          ))}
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
