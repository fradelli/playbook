import { Alert, AlertDescription } from "@fradelli/ui/alert";
import { Button } from "@fradelli/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@fradelli/ui/sheet";
import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router";
import { ApiError } from "@/api/client";
import { getWorkItem, type Project } from "@/api/work";
import { getItemPageAddress } from "../item-address";
import { useItemChanges } from "../item-changes/item-changes-context";
import { ItemDetails } from "../item-details/item-details";
import { ItemDetailsSkeleton } from "../item-details/item-skeleton";
import { ItemTitleText } from "../item-row/item-title";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";

type ItemPanelProps = {
  /** Null closes the panel. */
  itemKey: string | null;
  projects: readonly Project[];
  onClose: () => void;
};

function PanelContent({ itemKey, projects }: { itemKey: string; projects: readonly Project[] }) {
  const title = useRef<HTMLHeadingElement>(null);
  const isFirstItem = useRef(true);
  const { revision } = useItemChanges();
  const load = useCallback(() => getWorkItem(itemKey), [itemKey]);
  const { data, error, isLoading, retry } = useRequest(load, revision);
  // After a change, the same item stays on the screen until the new one arrives.
  const item = isLoading && data?.summary.key !== itemKey.toUpperCase() ? null : data;

  // A link inside the panel disappears with the item that had it, so the focus goes to the title of the next one.
  useEffect(() => {
    if (!isFirstItem.current) {
      title.current?.focus();
    }

    isFirstItem.current = false;
  }, [itemKey]);

  return (
    <>
      <SheetHeader className="pr-10">
        <p className="font-mono text-xs text-muted-foreground">{itemKey}</p>
        <SheetTitle ref={title} tabIndex={-1} className="break-words outline-none">
          {item ? <ItemTitleText title={item.summary.title} /> : error === null ? "Loading" : "Item not shown"}
        </SheetTitle>
        {item && (
          <Button asChild variant="outline" className="self-start">
            <Link to={getItemPageAddress(item.summary.key)}>Open as a page</Link>
          </Button>
        )}
      </SheetHeader>
      {isLoading && !item && <ItemDetailsSkeleton />}
      {error instanceof ApiError && error.code === "work_item_not_found" ? (
        <Alert role="alert" variant="destructive">
          <AlertDescription>No item has the ID {itemKey}.</AlertDescription>
        </Alert>
      ) : (
        error !== null && <LoadError subject="The item" onRetry={retry} />
      )}
      {item && <ItemDetails key={item.summary.key} item={item} projects={projects} headingLevel={3} />}
    </>
  );
}

/** Shows one item over the page, so the list stays where it was. */
export function ItemPanel({ itemKey, projects, onClose }: ItemPanelProps) {
  const isOpen = itemKey !== null;

  // The sheet gives the focus back only to an HTML element, and an epic of the Map is a link of a drawing.
  useEffect(() => {
    const opener = document.activeElement;

    return () => {
      if (isOpen && opener instanceof SVGElement) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={(willOpen) => !willOpen && onClose()}>
      <SheetContent closeLabel="Close the item" className="w-full sm:max-w-2xl">
        {itemKey !== null && <PanelContent itemKey={itemKey} projects={projects} />}
      </SheetContent>
    </Sheet>
  );
}
