import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Empty, EmptyDescription, EmptyHeader } from "@fradelli/ui/empty";
import { ItemGroup } from "@fradelli/ui/item";
import { type ReactNode, useId, useState } from "react";

const FIRST_ITEMS = 5;

type NowSectionProps = {
  title: string;
  description: string;
  /** What it means when nothing is here. */
  emptyText: string;
  /** One row for each item. */
  rows: readonly ReactNode[];
};

/** One part of Now. It shows the first items until the user asks for all. */
export function NowSection({ title, description, emptyText, rows }: NowSectionProps) {
  const id = useId();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h2 id={id} className="font-heading text-lg font-semibold">
            {title}
          </h2>
          <Badge variant="secondary">{rows.length}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      {rows.length > 0 ? (
        <ItemGroup className="gap-2">{isExpanded ? rows : rows.slice(0, FIRST_ITEMS)}</ItemGroup>
      ) : (
        <Empty className="border border-border">
          <EmptyHeader>
            <EmptyDescription>{emptyText}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {rows.length > FIRST_ITEMS && (
        <Button
          variant="outline"
          className="self-start"
          aria-expanded={isExpanded}
          aria-describedby={id}
          onClick={() => setIsExpanded((current) => !current)}
        >
          {isExpanded ? `Show the first ${FIRST_ITEMS}` : `Show all ${rows.length}`}
        </Button>
      )}
    </section>
  );
}
