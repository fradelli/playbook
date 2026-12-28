import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { useId, useState } from "react";
import type { BoardColumn as Column, WorkItemStatus } from "@/api/work";
import { ItemRows } from "../item-row/item-row";
import { STATUS_LABEL } from "../work.constants";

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
  onShowAll: () => void;
};

export function BoardColumn({ column, isFiltered, startsCollapsed, onShowAll }: BoardColumnProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(!startsCollapsed);
  const { status, total, items } = column;
  const label = STATUS_LABEL[status];

  return (
    <section
      aria-labelledby={id}
      data-open={isOpen}
      className="flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-surface p-3 md:min-w-56 md:flex-1 md:data-[open=false]:min-w-32 md:data-[open=false]:flex-none"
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
      {isOpen && items.length > 0 && <ItemRows items={items} hideStatus />}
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
