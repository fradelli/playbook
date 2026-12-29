import { Badge } from "@fradelli/ui/badge";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup } from "@fradelli/ui/item";
import { StatusBadge } from "@fradelli/ui/status-badge";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import type { WorkItemSummary } from "@/api/work";
import { useItemAddress } from "../item-address";
import { STATUS_LABEL, STATUS_TONE, TYPE_LABEL } from "../work.constants";
import { describeNote } from "../work.utils";
import { ItemKey } from "./item-key";
import { ItemTitleText } from "./item-title";
import { PriorityBadge } from "./priority-badge";

type ItemRowProps = Omit<ComponentProps<typeof Item>, "children"> & {
  item: WorkItemSummary;
  /** What the list says about the item besides the usual. */
  children?: ReactNode;
};

/** One item in a list, with what a person needs to choose it. */
export function ItemRow({ item, children, ...row }: ItemRowProps) {
  const getItemAddress = useItemAddress();
  const note = describeNote(item);

  return (
    <Item {...row} role="listitem" variant="outline" size="sm" data-item-key={item.key}>
      <ItemContent className="min-w-0 basis-64">
        <Link
          to={getItemAddress(item.key)}
          className="rounded-sm text-sm break-words hover:underline focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <ItemKey item={item} />{" "}
          <ItemTitleText title={item.title} />
        </Link>
        {note && <ItemDescription className="line-clamp-none break-words">{note}</ItemDescription>}
        {children}
      </ItemContent>
      <ItemActions className="flex-wrap">
        {item.type !== "task" && <Badge variant="outline">{TYPE_LABEL[item.type]}</Badge>}
        {item.priority && <PriorityBadge priority={item.priority} />}
        <StatusBadge label={STATUS_LABEL[item.status]} tone={STATUS_TONE[item.status]} />
      </ItemActions>
    </Item>
  );
}

type ItemRowsProps = { items: readonly WorkItemSummary[] };

export function ItemRows({ items }: ItemRowsProps) {
  return (
    <ItemGroup className="gap-2">
      {items.map((item) => (
        <ItemRow key={item.key} item={item} />
      ))}
    </ItemGroup>
  );
}
