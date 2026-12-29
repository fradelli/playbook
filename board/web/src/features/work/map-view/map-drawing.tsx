import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@fradelli/ui/tooltip";
import { memo, useId, useMemo, useState } from "react";
import { Link } from "react-router";
import type { MapEpic, ProjectMap } from "@/api/work";
import { useItemAddress } from "../item-address";
import { PROJECT_LINE_COLOR, STATUS_LABEL } from "../work.constants";
import { wrapText } from "../work.utils";
import { describeStation, drawLink, findRelated, getStage, placeEpics, RADIUS, type Stage } from "./map-view.utils";

// No project has these colors, so a line of an area never looks like a prerequisite.
const AREA_COLORS = [
  "text-category-blue",
  "text-category-green",
  "text-category-yellow",
  "text-category-pink",
  "text-category-purple",
  "text-category-sage",
  "text-category-peach",
  "text-category-sky",
];

// The outline keeps a label readable where an arrow crosses it.
const LABEL = "stroke-surface stroke-4 [paint-order:stroke]";

type StationMarkProps = { stage: Stage; progress: number; x: number; y: number };

/** A dot when the epic is done, an arc as long as its progress while it is open, and an empty ring before it starts. */
function StationMark({ stage, progress, x, y }: StationMarkProps) {
  const ring = {
    done: "stroke-current stroke-3",
    under_way: "stroke-current stroke-3 [stroke-opacity:0.3]",
    blocked: "stroke-category-lilac stroke-3 [stroke-opacity:0.3]",
    not_started: "stroke-muted-foreground stroke-[1.5]",
    cancelled: "stroke-muted-foreground stroke-[1.5] [stroke-dasharray:3_3]",
  }[stage];

  return (
    <>
      <circle cx={x} cy={y} r={RADIUS} className={`fill-surface ${ring}`} />
      {stage === "done" && <circle cx={x} cy={y} r="5" className="fill-current" />}
      {(stage === "under_way" || stage === "blocked") && progress > 0 && (
        <circle
          cx={x}
          cy={y}
          r={RADIUS}
          pathLength="100"
          strokeDasharray={`${Math.round(progress * 100)} 100`}
          strokeLinecap="round"
          transform={`rotate(-90 ${x} ${y})`}
          className={`fill-none stroke-3 ${stage === "blocked" ? "stroke-category-lilac" : "stroke-current"}`}
        />
      )}
    </>
  );
}

type StationProps = {
  entry: MapEpic;
  x: number;
  y: number;
  color: string;
  description: readonly string[];
  /** How visible the station is, as a class. */
  visibility: string;
  onActivate: (key: string | null) => void;
};

/** One epic. It draws again only when its own look changes, and not with every move of the pointer. */
const Station = memo(function Station({ entry, x, y, color, description, visibility, onActivate }: StationProps) {
  const { epic } = entry;
  const getItemAddress = useItemAddress();
  const activate = () => onActivate(epic.key);
  const leave = () => onActivate(null);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            to={getItemAddress(epic.key)}
            aria-label={description.join(". ")}
            onPointerEnter={activate}
            onPointerLeave={leave}
            onFocus={activate}
            onBlur={leave}
            className={`group outline-none ${color} ${visibility}`}
          />
        }
      >
        <rect
          x={x - 70}
          y={y - RADIUS - 6}
          width="140"
          height="80"
          rx="8"
          className="fill-transparent stroke-transparent stroke-2 group-focus-visible:stroke-focus-ring"
        />
        <StationMark stage={getStage(epic)} progress={epic.total > 0 ? epic.done / epic.total : 0} x={x} y={y} />
        <text x={x} y={y + 28} textAnchor="middle" className={`fill-foreground font-mono text-xs font-semibold ${LABEL}`}>
          {epic.key}
        </text>
        {wrapText(epic.title, 22, 2).map((line, index) => (
          <text
            key={index}
            x={x}
            y={y + 43 + index * 15}
            textAnchor="middle"
            className={`fill-muted-foreground text-xs group-hover:fill-foreground ${LABEL}`}
          >
            {line}
          </text>
        ))}
      </TooltipTrigger>
      <TooltipContent>
        <span className="flex flex-col gap-0.5">
          {description.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      </TooltipContent>
    </Tooltip>
  );
});

/** Draws one line for each area and one column for each phase. An arrow goes from what ends first to what waits. */
export function MapDrawing({ map }: { map: ProjectMap }) {
  const arrowId = useId();
  const [active, setActive] = useState<string | null>(null);
  const { points, columns, lanes, lineStart, bandTop, width, height } = useMemo(() => placeEpics(map), [map]);
  const stations = useMemo(
    () =>
      map.epics.flatMap((entry) => {
        const point = points.get(entry.epic.key);
        const color = entry.area
          ? AREA_COLORS[map.areas.indexOf(entry.area) % AREA_COLORS.length]
          : PROJECT_LINE_COLOR[entry.epic.project];

        return point
          ? [
              {
                entry,
                ...point,
                color: color ?? "text-muted-foreground",
                description: describeStation(entry, map, STATUS_LABEL[entry.epic.status]),
              },
            ]
          : [];
      }),
    [map, points],
  );
  const links = useMemo(
    () => map.links.map((link) => ({ ...link, path: drawLink(points.get(link.from)!, points.get(link.to)!) })),
    [map, points],
  );
  const related = useMemo(() => findRelated(map.links, active), [map, active]);

  // An epic outside the filters stays readable. The others leave the way only while the pointer or the focus is on one.
  const getVisibility = ({ epic, passesFilters }: MapEpic) => {
    if (active === null) {
      return passesFilters ? "" : "opacity-50";
    }

    return related.has(epic.key) ? "" : "opacity-25";
  };

  return (
    <TooltipProvider>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="group"
        aria-label="Epics by area and phase"
        className="block"
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="context-stroke" />
          </marker>
        </defs>
        {columns.map((column, index) => (
          <g key={column.position}>
            {index % 2 === 0 && (
              <rect x={column.x} width={column.width} height={height} className="fill-surface-elevated opacity-50" />
            )}
            <text x={column.x + 12} y="26" className="fill-foreground font-heading text-sm font-semibold">
              {column.name}
            </text>
            {wrapText(column.milestone ?? "", Math.floor((column.width - 24) / 6.5), 3).map((line, position) => (
              <text key={position} x={column.x + 12} y={42 + position * 14} className="fill-muted-foreground text-xs">
                {line}
              </text>
            ))}
          </g>
        ))}
        {lanes.map(({ area, y }, index) => (
          <g key={area} className={AREA_COLORS[index % AREA_COLORS.length]}>
            <line x1={lineStart} y1={y} x2={width} y2={y} className="stroke-current stroke-3 opacity-35" />
            {wrapText(area, 18, 2).map((line, position) => (
              <text key={position} x="12" y={y + 4 + position * 15} className="fill-foreground text-xs font-semibold">
                {line}
              </text>
            ))}
          </g>
        ))}
        <line y1={bandTop} x2={width} y2={bandTop} className="stroke-border" />
        <text x="12" y={bandTop + 60} className="fill-foreground text-xs font-semibold">
          Prerequisites
        </text>
        {links.map(({ from, to, path }) => {
          const isActive = active !== null && (from === active || to === active);

          return (
            <path
              key={`${from} ${to}`}
              d={path}
              markerEnd={`url(#${arrowId})`}
              className={`fill-none ${isActive ? "stroke-primary stroke-2" : "stroke-muted-foreground [stroke-dasharray:4_4]"} ${
                isActive ? "" : active === null ? "opacity-40" : "opacity-10"
              }`}
            />
          );
        })}
        {stations.map((station) => (
          <Station
            key={station.entry.epic.key}
            {...station}
            visibility={getVisibility(station.entry)}
            onActivate={setActive}
          />
        ))}
      </svg>
    </TooltipProvider>
  );
}

const LEGEND: readonly { stage: Stage; progress: number; label: string }[] = [
  { stage: "done", progress: 1, label: "Done" },
  { stage: "under_way", progress: 0.6, label: "Under way, with its progress" },
  { stage: "blocked", progress: 0.3, label: "Blocked" },
  { stage: "not_started", progress: 0, label: "Nothing done yet" },
  { stage: "cancelled", progress: 0, label: "Cancelled" },
];

export function MapLegend() {
  return (
    <ul aria-label="Legend" className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {LEGEND.map(({ stage, progress, label }) => (
        <li key={stage} className="flex items-center gap-1.5">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className={AREA_COLORS[0]}>
            <StationMark stage={stage} progress={progress} x={14} y={14} />
          </svg>
          {label}
        </li>
      ))}
    </ul>
  );
}
