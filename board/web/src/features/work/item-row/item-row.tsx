import { Badge } from "@fradelli/ui/badge";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup } from "@fradelli/ui/item";
import { StatusBadge } from "@fradelli/ui/status-badge";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import type { WorkItemSummary } from "@/api/work";
import { useItemAddress } from "../item-address";
import { STATUS_LABEL, STATUS_TONE, TYPE_LABEL } from "../work.constants";
import { count, describeWaitsFor } from "../work.utils";
import { ItemTitleText } from "./item-title";

function describeWait(item: WorkItemSummary): string {
  const keys = describeWaitsFor(item);
  const { openConditions } = item;

  return [keys && `Waits for ${keys}`, openConditions > 0 && count(openConditions, "open condition")]
    .filter(Boolean)
    .join(" · ");
}

type ItemRowProps = Omit<ComponentProps<typeof Item>, "children"> & {
  item: WorkItemSummary;
  /** For a list where every item has the same status. */
  hideStatus?: boolean;
  /** What the list says about the item besides the usual. */
  children?: ReactNode;
  /** A control after the badges. */
  action?: ReactNode;
};

/** One item in a list, with what a person needs to choose it. */
export function ItemRow({ item, hideStatus = false, children, action, ...row }: ItemRowProps) {
  const getItemAddress = useItemAddress();
  const wait = describeWait(item);

  return (
    <Item {...row} role="listitem" variant="outline" size="sm" data-item-key={item.key}>
      <ItemContent className="min-w-0 basis-64">
        <Link
          to={getItemAddress(item.key)}
          // The browser would drag the address instead of the card.
          draggable={false}
          className="rounded-sm text-sm break-words hover:underline focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <span className="font-mono text-xs text-muted-foreground">{item.key}</span>{" "}
          <ItemTitleText title={item.title} />
        </Link>
        {(wait || item.assignee) && (
          <ItemDescription className="line-clamp-none break-words">
            {[wait, item.assignee && `Assigned to ${item.assignee}`].filter(Boolean).join(" · ")}
          </ItemDescription>
        )}
        {children}
      </ItemContent>
      <ItemActions className={action ? "grow flex-wrap" : "flex-wrap"}>
        {item.canStart && <Badge variant="success">Can start</Badge>}
        {item.type !== "task" && <Badge variant="outline">{TYPE_LABEL[item.type]}</Badge>}
        {item.priority && <Badge variant="secondary">{item.priority.toUpperCase()}</Badge>}
        {!hideStatus && <StatusBadge label={STATUS_LABEL[item.status]} tone={STATUS_TONE[item.status]} />}
        {action}
      </ItemActions>
    </Item>
  );
}

type ItemRowsProps = { items: readonly WorkItemSummary[]; hideStatus?: boolean };

export function ItemRows({ items, hideStatus }: ItemRowsProps) {
  return (
    <ItemGroup className="gap-2">
      {items.map((item) => (
        <ItemRow key={item.key} item={item} hideStatus={hideStatus} />
      ))}
    </ItemGroup>
  );
}
