import { Badge } from "@fradelli/ui/badge";
import { Item } from "@fradelli/ui/item";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import type { WorkItemSummary } from "@/api/work";
import { useItemAddress } from "../item-address";
import { ItemKey } from "../item-row/item-key";
import { ItemTitleText } from "../item-row/item-title";
import { PriorityBadge } from "../item-row/priority-badge";
import { TYPE_LABEL } from "../work.constants";
import { describeNote } from "../work.utils";

type CardFrameProps = Omit<ComponentProps<typeof Item>, "children"> & {
  item: WorkItemSummary;
  /** It takes the place of the note, because every card has the same height. */
  notice?: ReactNode;
  /** The controls in the corner. */
  action?: ReactNode;
};

/** The look of a card. The height does not depend on the content: a long text ends in "…", and the item has all of it. */
export function CardFrame({ item, notice, action, className = "", ...card }: CardFrameProps) {
  const getItemAddress = useItemAddress();

  return (
    <Item
      {...card}
      role="listitem"
      variant="outline"
      size="sm"
      data-item-key={item.key}
      className={`relative h-32 flex-col flex-nowrap items-stretch justify-between ${className}`}
    >
      <Link
        to={getItemAddress(item.key)}
        // The browser would drag the address instead of the card.
        draggable={false}
        className="group/link flex min-w-0 flex-col items-start gap-1.5 rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-focus-ring"
      >
        <ItemKey item={item} />{" "}
        <span className="line-clamp-2 w-full break-words group-hover/link:underline">
          <ItemTitleText title={item.title} />
        </span>
      </Link>
      <div className="flex min-w-0 items-center gap-2">
        {item.priority && <PriorityBadge priority={item.priority} />}
        {item.type !== "task" && <Badge variant="outline">{TYPE_LABEL[item.type]}</Badge>}
        {notice || <span className="min-w-0 truncate text-xs text-muted-foreground">{describeNote(item)}</span>}
      </div>
      {action && <div className="absolute top-1.5 right-1.5 flex items-center gap-1">{action}</div>}
    </Item>
  );
}
