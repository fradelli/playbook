import { type DragEvent, useState } from "react";
import type { WorkItemSummary } from "@/api/work";
import { useItemChanges } from "../item-changes/item-changes-context";
import { ItemMenu } from "../item-changes/item-menu";
import { ItemRow } from "../item-row/item-row";
import { isFinished } from "../work.utils";

type Side = "before" | "after";

type BoardCardProps = {
  item: WorkItemSummary;
  /** The items of the column. */
  items: readonly WorkItemSummary[];
  /** The card that the person holds, from any column. */
  dragged: WorkItemSummary | null;
  onDrag: (item: WorkItemSummary | null) => void;
};

/** A card that moves with the mouse. A drop on another card of the column changes the order. */
export function BoardCard({ item, items, dragged, onDrag }: BoardCardProps) {
  const { canChange, start } = useItemChanges();
  const [side, setSide] = useState<Side | null>(null);
  const canReceive = dragged !== null && dragged.key !== item.key && dragged.status === item.status && !isFinished(item);

  const getSide = (event: DragEvent<HTMLElement>): Side => {
    const { top, height } = event.currentTarget.getBoundingClientRect();

    return event.clientY < top + height / 2 ? "before" : "after";
  };

  if (!canChange) {
    return <ItemRow item={item} hideStatus />;
  }

  return (
    <ItemRow
      item={item}
      hideStatus
      action={<ItemMenu item={item} items={items} />}
      draggable
      data-held={dragged?.key === item.key}
      data-drop={canReceive ? side : null}
      className="cursor-grab data-[drop=after]:border-b-2 data-[drop=after]:border-b-primary data-[drop=before]:border-t-2 data-[drop=before]:border-t-primary data-[held=true]:opacity-50"
      onDragStart={(event) => {
        event.dataTransfer.setData("text/plain", item.key);
        event.dataTransfer.effectAllowed = "move";
        onDrag(item);
      }}
      onDragEnd={() => onDrag(null)}
      onDragOver={(event) => {
        if (canReceive) {
          event.preventDefault();
          setSide(getSide(event));
        }
      }}
      onDragLeave={() => setSide(null)}
      onDrop={(event) => {
        setSide(null);

        if (canReceive) {
          event.preventDefault();
          event.stopPropagation();
          onDrag(null);
          start(dragged, { kind: "order", side: getSide(event), nextTo: item.key });
        }
      }}
    />
  );
}
