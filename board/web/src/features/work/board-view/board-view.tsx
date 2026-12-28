import { useCallback } from "react";
import { getBoard, type WorkQuery } from "@/api/work";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { ViewSkeleton } from "../view-skeleton";
import { BoardColumn } from "./board-column";

type BoardViewProps = {
  /** The filters as JSON, so the view loads again only when one changes. */
  query: string;
  isFiltered: boolean;
  onShowAllFinished: () => void;
};

/** Shows where each story and task is. */
export function BoardView({ query, isFiltered, onShowAllFinished }: BoardViewProps) {
  const load = useCallback(() => getBoard(JSON.parse(query) as WorkQuery), [query]);
  const { data, error, isLoading, retry } = useRequest(load);

  if (error !== null) {
    return <LoadError subject="The work" onRetry={retry} />;
  }

  if (!data) {
    return <ViewSkeleton />;
  }

  return (
    // A person who uses only the keyboard scrolls the columns with the arrow keys.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div role="region" aria-label="Board" tabIndex={0} aria-busy={isLoading} className="flex flex-col gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-focus-ring aria-busy:opacity-60 md:flex-row md:items-start md:overflow-x-auto">
      {data.columns.map((column) => (
        <BoardColumn
          key={column.status}
          column={column}
          isFiltered={isFiltered}
          startsCollapsed={column.status === "planned" && data.columns.length > 1}
          onShowAll={onShowAllFinished}
        />
      ))}
    </div>
  );
}
