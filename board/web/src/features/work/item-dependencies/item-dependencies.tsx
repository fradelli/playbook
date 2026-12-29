import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";
import { useCallback, useId, useState } from "react";
import { Link } from "react-router";
import { getWorkItemDependencies, type WorkItemDependencies } from "@/api/work";
import { SelectField } from "@/components/shared/select-field/select-field";
import { useItemAddress } from "../item-address";
import { LoadError } from "../load-error";
import { useRequest } from "../use-request";
import { STATUS_LABEL } from "../work.constants";
import { count, wrapText } from "../work.utils";
import { NODE, placeItems } from "./item-dependencies.utils";

const LEVELS = ["1", "2", "3", "4", "5", "6"] as const;

function Drawing({ center, data }: { center: string; data: WorkItemDependencies }) {
  const arrowId = useId();
  const getItemAddress = useItemAddress();
  const { positions, width, height } = placeItems(data);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="group"
      aria-label={`Dependencies around ${center}`}
      className="text-muted-foreground"
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
      </defs>
      {data.dependencies.map(({ from, to }) => {
        const start = positions.get(from)!;
        const end = positions.get(to)!;
        const [x1, y1, y2] = [start.x + NODE.width, start.y + NODE.height / 2, end.y + NODE.height / 2];

        return (
          <path
            key={`${from} ${to}`}
            d={`M${x1},${y1} C${x1 + 24},${y1} ${end.x - 24},${y2} ${end.x},${y2}`}
            fill="none"
            stroke="currentColor"
            markerEnd={`url(#${arrowId})`}
          />
        );
      })}
      {data.items.map((item) => {
        const { x, y } = positions.get(item.key)!;
        const state = item.canStart ? "Can start" : STATUS_LABEL[item.status];

        return (
          <Link
            key={item.key}
            to={getItemAddress(item.key)}
            aria-label={`${item.key}, ${item.title}, ${state}`}
            aria-current={item.key === center ? "true" : undefined}
            className="group outline-none"
          >
            <rect
              x={x}
              y={y}
              width={NODE.width}
              height={NODE.height}
              rx="8"
              className="fill-surface-elevated stroke-border stroke-[1.5] group-hover:stroke-focus-ring group-focus-visible:stroke-focus-ring group-focus-visible:stroke-3 group-aria-[current=true]:stroke-primary group-aria-[current=true]:stroke-3"
            />
            <text x={x + 12} y={y + 24} className="fill-foreground font-mono text-xs font-semibold">
              {item.key}
            </text>
            {wrapText(item.title, 34, 2).map((line, position) => (
              <text key={position} x={x + 12} y={y + 44 + position * 16} className="fill-foreground text-xs">
                {line}
              </text>
            ))}
            <text x={x + 12} y={y + 86} className="fill-muted-foreground text-xs">
              {state}
            </text>
          </Link>
        );
      })}
    </svg>
  );
}

/** Draws what an item waits for and what waits for it. */
export function ItemDependencies({ itemKey }: { itemKey: string }) {
  const [levels, setLevels] = useState<(typeof LEVELS)[number]>("1");
  const load = useCallback(() => getWorkItemDependencies(itemKey, Number(levels)), [itemKey, levels]);
  const { data, error, isLoading, retry } = useRequest(load);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <SelectField
          label="Levels"
          value={levels}
          options={LEVELS.map((level) => ({ value: level, label: level }))}
          onChange={setLevels}
        />
        <p role="status" className="text-xs text-muted-foreground">
          {data &&
            !isLoading &&
            `${count(data.items.length, "item")}. An arrow goes from what ends first to what waits.${
              data.omitted > 0 ? ` More levels show ${count(data.omitted, "other dependency", "other dependencies")}.` : ""
            }`}
        </p>
      </div>
      {error !== null && <LoadError subject="The dependencies" onRetry={retry} />}
      {!data && error === null && (
        <LoadingRegion label="Loading the dependencies">
          <Skeleton className="h-36 w-full" />
        </LoadingRegion>
      )}
      {data && (
        // A person who uses only the keyboard scrolls the drawing with the arrow keys.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div role="region" aria-label="Drawing of the dependencies" tabIndex={0} className="max-h-[70vh] overflow-auto rounded-md border border-border focus-visible:outline-2 focus-visible:outline-focus-ring">
          <Drawing center={itemKey} data={data} />
        </div>
      )}
    </div>
  );
}
