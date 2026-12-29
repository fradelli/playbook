import { Button } from "@fradelli/ui/button";
import { GripVertical } from "@fradelli/ui/lucide-icons";
import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import type { WorkItemPriority, WorkItemStatus, WorkItemSummary } from "@/api/work";
import { useSortableCard } from "@/components/shared/sortable/use-sortable-card";
import { useItemChanges } from "../item-changes/item-changes-context";
import { ItemMenu } from "../item-changes/item-menu";
import { ItemRow } from "../item-row/item-row";

type BoardCardProps = {
  item: WorkItemSummary;
  /** The column, which is not the status of the item while a person holds it. */
  status: WorkItemStatus;
  index: number;
  /** The closest items of the same priority, for the menu. */
  previous: string | null;
  next: string | null;
  /** The priority that the place gives to a held card, when it is another one. */
  newPriority: WorkItemPriority | null;
};

/**
 * A card that a person drags to a place. While a pointer holds it, the card in the column is an outline of the place,
 * and says the priority that the place gives.
 */
function MovableCard({ item, status, index, previous, next, newPriority }: BoardCardProps) {
  const { moved } = useItemChanges();
  const { ref, handleRef, held } = useSortableCard({ id: item.key, list: status, index });
  const element = useRef<HTMLDivElement | null>(null);
  const isMoved = moved === item.key;

  useEffect(() => {
    if (isMoved) {
      element.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [isMoved, index]);

  const setElement = useCallback(
    (node: HTMLDivElement | null) => {
      element.current = node;
      ref(node);
    },
    [ref],
  );
  // The menu is the slow part of a card. A change of place redraws the card of every index that changed.
  const action = useMemo(
    () => (
      <>
        {/* Only the keyboard needs it: a pointer holds the card anywhere. */}
        <Button
          ref={handleRef}
          variant="ghost"
          size="icon-sm"
          aria-label={`Move ${item.key}`}
          className="not-focus-visible:sr-only"
        >
          <GripVertical aria-hidden="true" />
        </Button>
        <ItemMenu item={item} previous={previous} next={next} />
      </>
    ),
    [handleRef, item, previous, next],
  );

  return (
    <ItemRow
      ref={setElement}
      item={item}
      hideStatus
      data-held={held}
      data-moved={isMoved}
      action={action}
      className="relative cursor-grab [-webkit-touch-callout:none] transition-shadow duration-500 data-[held=keyboard]:ring-2 data-[held=keyboard]:ring-focus-ring data-[held=pointer]:border-dashed data-[held=pointer]:border-primary data-[held=pointer]:*:invisible data-[moved=true]:ring-2 data-[moved=true]:ring-primary"
    >
      {newPriority && (
        <span
          data-by={held}
          className="text-xs font-semibold data-[by=pointer]:visible data-[by=pointer]:absolute data-[by=pointer]:inset-0 data-[by=pointer]:grid data-[by=pointer]:place-items-center"
        >
          Becomes {newPriority.toUpperCase()}
        </span>
      )}
    </ItemRow>
  );
}

/** A column can have more than a hundred cards, and a move changes only the columns that it touches. */
export const BoardCard = memo(function BoardCard(props: BoardCardProps) {
  const { canChange } = useItemChanges();

  return canChange ? <MovableCard {...props} /> : <ItemRow item={props.item} hideStatus />;
});

/** The copy of the card that follows the pointer. */
export function HeldCard({ item }: { item: WorkItemSummary }) {
  return (
    <div aria-hidden="true" className="cursor-grabbing rounded-md bg-surface shadow-lg">
      <ItemRow item={item} hideStatus />
    </div>
  );
}
