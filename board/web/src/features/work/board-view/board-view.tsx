import { useCallback, useEffect, useState } from "react";
import { type BoardColumn as Column, getBoard, type WorkBoard, type WorkItemStatus, type WorkQuery } from "@/api/work";
import { SortableLists } from "@/components/shared/sortable/sortable-lists";
import { useItemChanges } from "../item-changes/item-changes-context";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { ViewSkeleton } from "../view-skeleton";
import { HeldCard } from "./board-card";
import { BoardColumn } from "./board-column";
import { describePlace, findCard, getAllowedIndex, getChangeOfDrop, placeCard } from "./board-view.utils";

/** How long a card stays over a closed column before it opens. */
const OPEN_DELAY = 600;

/** The columns as the person arranged them, before the API answers. */
type Drag = {
  key: string;
  start: readonly Column[];
  columns: readonly Column[];
  /** Null while the person holds the card. After the drop, the answer that the new one replaces. */
  droppedOn: WorkBoard | null;
};

type BoardViewProps = {
  /** The filters as JSON, so the view loads again only when one changes. */
  query: string;
  isFiltered: boolean;
  onShowAllFinished: () => void;
};

/** Shows where each story and task is. */
export function BoardView({ query, isFiltered, onShowAllFinished }: BoardViewProps) {
  const { revision, moved, start, recoverFocus } = useItemChanges();
  const load = useCallback(() => getBoard(JSON.parse(query) as WorkQuery), [query]);
  const { data, error, isLoading, isStale, retry } = useRequest(load, revision);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [isPlannedOpen, setIsPlannedOpen] = useState(false);
  const [shown, setShown] = useState(moved);

  // The card that moved has another place, so the one that had the focus is gone.
  useEffect(recoverFocus, [data, recoverFocus]);

  const isArranged = drag !== null && (drag.droppedOn === null || drag.droppedOn === data);
  const columns = isArranged ? drag.columns : (data?.columns ?? []);
  const held = isArranged && drag.droppedOn === null ? drag.key : null;
  const canClosePlanned = columns.length > 1;
  const isOpen = (status: string) => status !== "planned" || !canClosePlanned || isPlannedOpen;
  const isOverClosed = held !== null && !isOpen(findCard(columns, held)?.column.status ?? "");

  // A card never disappears into a closed column.
  if (moved !== shown && (moved === null || findCard(data?.columns ?? [], moved)?.column.status === "planned")) {
    setShown(moved);

    if (moved !== null) {
      setIsPlannedOpen(true);
    }
  }

  useEffect(() => {
    if (!isOverClosed) {
      return;
    }

    const timer = setTimeout(() => setIsPlannedOpen(true), OPEN_DELAY);

    return () => clearTimeout(timer);
  }, [isOverClosed]);

  if (error !== null) {
    return <LoadError subject="The work" onRetry={retry} />;
  }

  if (!data) {
    return <ViewSkeleton />;
  }

  const drop = (key: string, isCanceled: boolean) => {
    if (!drag) {
      return;
    }

    const found = findCard(drag.columns, key);
    const change =
      found && !isCanceled ? getChangeOfDrop(drag.start, drag.columns, key, isOpen(found.column.status)) : null;

    if (!found || !change) {
      setDrag(null);

      return;
    }

    setDrag({ ...drag, droppedOn: data });
    start(found.item, change, (hasChanged) => {
      if (!hasChanged) {
        setDrag((current) => (current?.key === key ? null : current));
      }
    });
  };

  return (
    <SortableLists
      lists={columns.map(({ status }) => status)}
      layout={isPlannedOpen}
      onStart={(key) => setDrag({ key, start: columns, columns, droppedOn: null })}
      onMove={(key, place) =>
        setDrag((current) => {
          if (!current) {
            return current;
          }

          const status = place?.list as WorkItemStatus | undefined;
          const next =
            place && status
              ? placeCard(current.columns, key, status, getAllowedIndex(current.start, key, status, place.index))
              : current.start;

          return next === current.columns ? current : { ...current, columns: next };
        })
      }
      onEnd={drop}
      placeText={held === null ? "" : describePlace(columns, held)}
      renderHeld={(key) => {
        const item = findCard(columns, key)?.item;

        return item && <HeldCard item={item} />;
      }}
    >
      {/* A person who uses only the keyboard scrolls the columns with the arrow keys. */}
      <div
        role="region"
        aria-label="Board"
        data-board
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-busy={isLoading}
        data-stale={isStale}
        className="flex flex-col gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-focus-ring data-[stale=true]:opacity-60 md:flex-row md:items-start md:overflow-x-auto"
      >
        {columns.map((column) => (
          <BoardColumn
            key={column.status}
            column={column}
            isFiltered={isFiltered}
            isOpen={isOpen(column.status)}
            onToggle={
              column.status === "planned" && canClosePlanned ? () => setIsPlannedOpen((current) => !current) : undefined
            }
            held={held}
            onShowAll={onShowAllFinished}
          />
        ))}
      </div>
    </SortableLists>
  );
}
