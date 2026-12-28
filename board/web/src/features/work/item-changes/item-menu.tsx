import { Button } from "@fradelli/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@fradelli/ui/dropdown-menu";
import { EllipsisVertical } from "@fradelli/ui/lucide-icons";
import type { WorkItemSummary } from "@/api/work";
import { PRIORITY_LABEL, STATUS_LABEL, STATUSES } from "../work.constants";
import { isFinished } from "../work.utils";
import { getNeighbors, PRIORITIES } from "./item-changes.utils";
import { useItemChanges } from "./item-changes-context";

type ItemMenuProps = {
  item: WorkItemSummary;
  /** The items of the column, to move this one up or down among them. */
  items: readonly WorkItemSummary[];
};

/** Every change that dragging makes, for the keyboard and for a touch screen. */
export function ItemMenu({ item, items }: ItemMenuProps) {
  const { start } = useItemChanges();
  const { previous, next } = getNeighbors(items, item);
  const level = item.priority?.toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label={`Change ${item.key}`} className="ml-auto">
            <EllipsisVertical aria-hidden="true" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Move to</DropdownMenuLabel>
          {STATUSES.filter((status) => status !== item.status).map((status) => (
            <DropdownMenuItem key={status} onClick={() => start(item, { kind: "status", status })}>
              {STATUS_LABEL[status]}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        {!isFinished(item) && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Priority</DropdownMenuLabel>
              {PRIORITIES.filter((priority) => priority !== item.priority).map((priority) => (
                <DropdownMenuItem key={priority} onClick={() => start(item, { kind: "priority", priority })}>
                  {PRIORITY_LABEL[priority]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </>
        )}
        {level && !isFinished(item) && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Order in {level}</DropdownMenuLabel>
              <DropdownMenuItem
                disabled={!previous}
                onClick={() => start(item, { kind: "order", side: "before", nextTo: previous })}
              >
                Move up
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!next}
                onClick={() => start(item, { kind: "order", side: "after", nextTo: next })}
              >
                Move down
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => start(item, { kind: "order", side: "before", nextTo: null })}>
                Move to the top
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => start(item, { kind: "order", side: "after", nextTo: null })}>
                Move to the bottom
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
