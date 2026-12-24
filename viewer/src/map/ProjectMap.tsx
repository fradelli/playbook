// Draws the project map as SVG and handles its highlight. The generator decides lanes, columns, and links.
// The SVG drawing is an approved exception: the design system has no map component. Each station shows
// its details in the design system Tooltip. A station has a full ring and a center dot when its epic is done, shows an arc as long as
// its progress while under way or blocked, and stays gray before it starts (PB-E03-T18).
import { Card, CardContent } from "@fradelli/ui/card";
import type { ColorSwatchColor } from "@fradelli/ui/color-swatch";
import { cn } from "@fradelli/ui/cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "@fradelli/ui/tooltip";
import { memo, useCallback, useMemo, useState, type CSSProperties } from "react";
import type { Epic, ProjectMap as MapData, Status } from "../data/types";
import { PROJECT_COLOR, STATUS_LABEL } from "../lib/roadmap";

const GUTTER = 148;
const SLOT = 152;
const LANE = 104;
const HEAD = 84;
const PREREQUISITE_ROW = 92;
const MAX_PREREQUISITE_ROWS = 3;
const RADIUS = 11;
const LANE_COLORS = 8;
// The pointer target of a station: its ring, ID, and two title lines, narrower than a slot so targets never overlap.
const HIT_WIDTH = 136;
const HIT_HEIGHT = 78;

type Point = { lane: number | null; x: number; y: number };

// The tokens behind the design system palette names, the same ones ColorSwatch paints. Prerequisites have no
// area, so their station takes the color of their project.
const PALETTE_TOKEN: Record<ColorSwatchColor, string> = {
  neutral: "var(--fd-color-muted-foreground)",
  purple: "var(--fd-color-category-purple-solid)",
  blue: "var(--fd-color-category-blue-solid)",
  cyan: "var(--fd-color-category-cyan-solid)",
  green: "var(--fd-color-category-green-solid)",
  yellow: "var(--fd-color-category-yellow-solid)",
  orange: "var(--fd-color-category-orange-solid)",
  red: "var(--fd-color-category-red-solid)",
  pink: "var(--fd-color-category-pink-solid)",
  lilac: "var(--fd-color-category-lilac-solid)",
  sage: "var(--fd-color-category-sage-solid)",
  peach: "var(--fd-color-category-peach-solid)",
  sky: "var(--fd-color-category-sky-solid)",
  rose: "var(--fd-color-category-rose-solid)",
  coral: "var(--fd-color-category-coral-solid)",
  lime: "var(--fd-color-category-lime-solid)",
  indigo: "var(--fd-color-category-indigo-solid)",
  magenta: "var(--fd-color-category-magenta-solid)",
};

// How a station draws its epic. Done, blocked, and cancelled follow the epic status. Any other epic counts as under way
// once it is in progress or has a done task, because an epic status can lag behind its tasks.
type Stage = "done" | "under-way" | "blocked" | "not-started" | "cancelled";
function stageOf(status: Status, progress: number): Stage {
  if (status === "DONE") return "done";
  if (status === "CANCELLED") return "cancelled";
  if (status === "BLOCKED") return "blocked";
  return status === "IN_PROGRESS" || progress > 0 ? "under-way" : "not-started";
}

// The ring, the fill, and the progress arc of one station.
function StationMark({ stage, progress, x, y }: { stage: Stage; progress: number; x: number; y: number }) {
  const arc = stage === "under-way" || stage === "blocked";
  return (
    <>
      <circle className={`map-ring stage-${stage}`} cx={x} cy={y} r={RADIUS} />
      {stage === "done" ? <circle className="map-dot" cx={x} cy={y} r={5} /> : null}
      {arc && progress > 0 ? (
        <circle
          className={`map-arc stage-${stage}`}
          cx={x}
          cy={y}
          r={RADIUS}
          pathLength={100}
          strokeDasharray={`${Math.round(progress * 100)} 100`}
          transform={`rotate(-90 ${x} ${y})`}
        />
      ) : null}
    </>
  );
}

// Breaks a title into at most `limit` lines of about `width` characters.
function wrap(text: string, width: number, limit: number): string[] {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines[lines.length - 1];
    if (line && `${line} ${word}`.length > width) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  if (lines.length <= limit) return lines;
  return [...lines.slice(0, limit - 1), `${lines[limit - 1].slice(0, width - 1)}…`];
}

function TextLines({ lines, x, y, className }: { lines: string[]; x: number; y: number; className: string }) {
  return (
    <>
      {lines.map((line, position) => (
        <text key={position} className={className} x={x} y={y + position * 14}>
          {line}
        </text>
      ))}
    </>
  );
}

// Places every node: stations on their lane, prerequisites in rows inside their column of the band.
function layout(map: MapData) {
  const cell = (area: string, phase: string) => map.stations.filter((station) => station.area === area && station.phase === phase);
  const bandTop = HEAD + map.lanes.length * LANE;
  const nodes = new Map<string, Point>();
  const columns: (MapData["phases"][number] & { width: number; x: number })[] = [];
  let x = GUTTER;
  let bandRows = 1;

  for (const phase of map.phases) {
    const waiting = map.prerequisites.filter((item) => item.phase === phase.id);
    const slots = Math.max(1, ...map.lanes.map((lane) => cell(lane, phase.id).length), Math.ceil(waiting.length / MAX_PREREQUISITE_ROWS));
    const width = slots * SLOT;
    map.lanes.forEach((lane, row) => {
      const stations = cell(lane, phase.id);
      stations.forEach((station, position) => {
        nodes.set(station.epic, { lane: row, x: x + ((position + 0.5) * width) / stations.length, y: HEAD + row * LANE + 38 });
      });
    });
    waiting.forEach((item, position) => {
      const row = Math.floor(position / slots);
      bandRows = Math.max(bandRows, row + 1);
      nodes.set(item.epic, { lane: null, x: x + ((position % slots) + 0.5) * SLOT, y: bandTop + 56 + row * PREREQUISITE_ROW });
    });
    columns.push({ ...phase, width, x });
    x += width;
  }
  return { bandTop, columns, height: bandTop + 36 + bandRows * PREREQUISITE_ROW, nodes, width: x };
}

// A curve from a dependency to the epic that waits on it, trimmed at both rings.
function linkPath(from: Point, to: Point): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend = Math.min(48, length / 4);
  const control = { x: (from.x + to.x) / 2 + (dy / length) * bend, y: (from.y + to.y) / 2 - (dx / length) * bend };
  const trim = (point: Point, gap: number) => {
    const distance = Math.hypot(control.x - point.x, control.y - point.y) || 1;
    return `${(point.x + ((control.x - point.x) / distance) * gap).toFixed(1)} ${(point.y + ((control.y - point.y) / distance) * gap).toFixed(1)}`;
  };
  return `M ${trim(from, RADIUS + 3)} Q ${control.x.toFixed(1)} ${control.y.toFixed(1)} ${trim(to, RADIUS + 6)}`;
}

// Highlights an epic with its direct neighbors, or a prerequisite with the epics that wait on it.
function related(map: MapData, id: string | null, prerequisites: Set<string>) {
  const links = new Set<number>();
  const nodes = new Set<string>(id ? [id] : []);
  if (!id) return { links, nodes };
  map.links.forEach(({ from, to }, position) => {
    if (from === id || (to === id && !prerequisites.has(id))) {
      links.add(position);
      nodes.add(from).add(to);
    }
  });
  return { links, nodes };
}

type StationProps = {
  id: string;
  point: Point;
  title: string;
  status: Epic["status"];
  progress: number;
  color?: string;
  label: string[];
  on: boolean;
  onPointChange: (id: string, pointed: boolean) => void;
  onFocusChange: (id: string, focused: boolean) => void;
};

// One station with its tooltip. Memoized, so a hover renders again only the stations whose highlight changes.
const Station = memo(function Station({ id, point, title, status, progress, color, label, on, onPointChange, onFocusChange }: StationProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            id={`map-${id}`}
            className={cn("map-node fd-focus-managed", point.lane !== null && `lane-${point.lane % LANE_COLORS}`, on && "on")}
            href={`#/epic/${id}`}
            style={color ? ({ "--lane": color } as CSSProperties) : undefined}
            aria-label={label.join(". ")}
            onPointerEnter={() => onPointChange(id, true)}
            onPointerLeave={() => onPointChange(id, false)}
            onFocus={() => onFocusChange(id, true)}
            onBlur={() => onFocusChange(id, false)}
          />
        }
      >
        {/* The pointer target: the whole station, so moving from the ring to its title does not leave the epic. */}
        <rect className="map-hit" x={point.x - HIT_WIDTH / 2} y={point.y - RADIUS - 4} width={HIT_WIDTH} height={HIT_HEIGHT} />
        <StationMark stage={stageOf(status, progress)} progress={progress} x={point.x} y={point.y} />
        <text className="map-id" x={point.x} y={point.y + 28}>
          {id}
        </text>
        <TextLines lines={wrap(title.replaceAll("`", ""), 23, 2)} x={point.x} y={point.y + 43} className="map-title" />
      </TooltipTrigger>
      <TooltipContent surface="glass">
        <span className="flex flex-col gap-0.5">
          {label.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      </TooltipContent>
    </Tooltip>
  );
});

export function ProjectMap({
  map,
  epicsById,
  projectName,
}: {
  map: MapData;
  epicsById: Map<string, Epic>;
  projectName: (id: string) => string;
}) {
  const [pointed, setPointed] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const { bandTop, columns, height, nodes, width } = useMemo(() => layout(map), [map]);
  const prerequisites = useMemo(() => new Set(map.prerequisites.map((item) => item.epic)), [map]);
  // Everything a station shows except its highlight; it changes only with the data, never on hover.
  const stations = useMemo(() => {
    const phaseName = new Map(
      [...map.stations, ...map.prerequisites].map((item) => [item.epic, map.phases.find((phase) => phase.id === item.phase)?.name ?? ""]),
    );
    return [...map.stations, ...map.prerequisites].flatMap(({ epic: id }) => {
      const point = nodes.get(id);
      const epic = epicsById.get(id);
      if (!point || !epic) return [];
      const needs = map.links.filter((link) => link.to === id).map((link) => link.from);
      const needed = map.links.filter((link) => link.from === id).map((link) => link.to);
      const label = [
        `${id} · ${epic.title}`,
        STATUS_LABEL[epic.status],
        epic.total ? `${Math.round(epic.progress * 100)}% of tasks done` : "no tasks yet",
        phaseName.get(id) ?? "",
        point.lane === null ? `prerequisite of ${projectName(epic.project)}` : map.lanes[point.lane],
        needs.length ? `depends on ${needs.join(", ")}` : null,
        needed.length ? `needed by ${needed.join(", ")}` : null,
      ].filter((line): line is string => Boolean(line));
      const color = point.lane === null ? PALETTE_TOKEN[PROJECT_COLOR[epic.project] ?? "neutral"] : undefined;
      return [{ id, point, title: epic.title, status: epic.status, progress: epic.progress, color, label }];
    });
  }, [map, nodes, epicsById, projectName]);
  const paths = useMemo(
    () => map.links.map(({ from, to }) => {
      const start = nodes.get(from);
      const end = nodes.get(to);
      return start && end ? linkPath(start, end) : null;
    }),
    [map, nodes],
  );
  const current = pointed ?? focused;
  const on = useMemo(() => related(map, current, prerequisites), [map, current, prerequisites]);
  // Leaving or blurring a station clears the highlight only if no other station took it in between.
  const onPointChange = useCallback((id: string, point: boolean) => setPointed((value) => (point ? id : value === id ? null : value)), []);
  const onFocusChange = useCallback((id: string, focus: boolean) => setFocused((value) => (focus ? id : value === id ? null : value)), []);

  return (
    <Card size="sm" surface="solid" className="mb-3 min-w-0">
      <CardContent className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Project map, scrolls sideways">
        <svg
          className={cn("map", current && "focusing")}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label="Epics by area and phase"
        >
          <defs>
            <marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" />
            </marker>
          </defs>
          {columns.map((column, position) => (
            <g key={column.id}>
              {position % 2 ? null : <rect className="map-column" x={column.x} y={0} width={column.width} height={height} />}
              <text className="map-phase" x={column.x + 12} y={26}>
                {column.name}
              </text>
              <TextLines lines={wrap(column.milestone ?? "", Math.floor((column.width - 24) / 6), 3)} x={column.x + 12} y={42} className="map-muted" />
            </g>
          ))}
          <line className="map-band" x1={0} y1={bandTop} x2={width} y2={bandTop} />
          <text className="map-lane-name" x={12} y={bandTop + 60}>
            Prerequisites
          </text>
          {map.lanes.map((lane, row) => {
            const y = HEAD + row * LANE + 38;
            return (
              <g key={lane} className={`map-lane lane-${row % LANE_COLORS}`}>
                <line x1={GUTTER} y1={y} x2={width} y2={y} />
                <TextLines lines={wrap(lane, 18, 2)} x={12} y={y + 4} className="map-lane-name" />
              </g>
            );
          })}
          {map.links.map(({ from, to }, position) =>
            paths[position] ? (
              <path key={`${from}-${to}`} className={cn("map-link", on.links.has(position) && "on")} d={paths[position]} markerEnd="url(#map-arrow)" />
            ) : null,
          )}
          {stations.map((station) => (
            <Station key={station.id} {...station} on={on.nodes.has(station.id)} onPointChange={onPointChange} onFocusChange={onFocusChange} />
          ))}
        </svg>
      </CardContent>
    </Card>
  );
}

const LEGEND: { stage: Stage; progress: number; label: string }[] = [
  { stage: "done", progress: 1, label: "Done" },
  { stage: "under-way", progress: 0.6, label: "Under way, arc = share of tasks done" },
  { stage: "blocked", progress: 0.3, label: "Blocked" },
  { stage: "not-started", progress: 0, label: "No task done yet" },
  { stage: "cancelled", progress: 0, label: "Cancelled" },
];

// The shapes the map draws, in the color of the first area. Prerequisites take the color of their project.
export function MapLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Map legend">
      {LEGEND.map(({ stage, progress, label }) => (
        <li key={stage} className="inline-flex items-center gap-1.5">
          <svg className="lane-0" width={28} height={28} viewBox="0 0 28 28" aria-hidden="true">
            <StationMark stage={stage} progress={progress} x={14} y={14} />
          </svg>
          {label}
        </li>
      ))}
      <li className="inline-flex items-center">Color: the area, or the project of a prerequisite</li>
    </ul>
  );
}
