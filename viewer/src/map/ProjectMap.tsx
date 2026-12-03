// Draws the project map as SVG and handles its highlight. The generator decides lanes, columns, and links.
// The SVG drawing is an approved exception: the design system has no map component. Each station shows
// its details in the design system Tooltip.
import { Card, CardContent } from "@fradelli/ui/card";
import { cn } from "@fradelli/ui/cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "@fradelli/ui/tooltip";
import { useState } from "react";
import type { Epic, ProjectMap as MapData } from "../data/types";
import { STATUS_LABEL } from "../lib/roadmap";

const GUTTER = 148;
const SLOT = 152;
const LANE = 104;
const HEAD = 84;
const PREREQUISITE_ROW = 92;
const MAX_PREREQUISITE_ROWS = 3;
const RADIUS = 11;
const LANE_COLORS = 8;

type Point = { lane: number | null; x: number; y: number };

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
  const { bandTop, columns, height, nodes, width } = layout(map);
  const prerequisites = new Set(map.prerequisites.map((item) => item.epic));
  const phaseName = new Map(
    [...map.stations, ...map.prerequisites].map((item) => [item.epic, map.phases.find((phase) => phase.id === item.phase)?.name ?? ""]),
  );
  const current = pointed ?? focused;
  const on = related(map, current, prerequisites);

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
          onPointerLeave={() => setPointed(null)}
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
          {map.links.map(({ from, to }, position) => {
            const start = nodes.get(from);
            const end = nodes.get(to);
            if (!start || !end) return null;
            return (
              <path
                key={`${from}-${to}`}
                className={cn("map-link", on.links.has(position) && "on")}
                d={linkPath(start, end)}
                markerEnd="url(#map-arrow)"
              />
            );
          })}
          {[...map.stations, ...map.prerequisites].map(({ epic: id }) => {
            const point = nodes.get(id);
            const epic = epicsById.get(id);
            if (!point || !epic) return null;
            const needs = map.links.filter((link) => link.to === id).map((link) => link.from);
            const needed = map.links.filter((link) => link.from === id).map((link) => link.to);
            const label = [
              `${id} · ${epic.title}`,
              STATUS_LABEL[epic.status],
              phaseName.get(id) ?? "",
              point.lane === null ? `prerequisite of ${projectName(epic.project)}` : map.lanes[point.lane],
              needs.length ? `depends on ${needs.join(", ")}` : null,
              needed.length ? `needed by ${needed.join(", ")}` : null,
            ].filter((line): line is string => Boolean(line));
            return (
              <Tooltip key={id}>
                <TooltipTrigger
                  render={
                    <a
                      id={`map-${id}`}
                      className={cn("map-node fd-focus-managed", point.lane === null ? "prerequisite" : `lane-${point.lane % LANE_COLORS}`, on.nodes.has(id) && "on")}
                      href={`#/epic/${id}`}
                      aria-label={label.join(". ")}
                      onPointerEnter={() => setPointed(id)}
                      onFocus={() => setFocused(id)}
                      onBlur={() => setFocused((value) => (value === id ? null : value))}
                    />
                  }
                >
                  <circle className="map-ring" cx={point.x} cy={point.y} r={RADIUS} />
                  <circle className={`map-dot dot-${epic.status}`} cx={point.x} cy={point.y} r={5} />
                  <text className="map-id" x={point.x} y={point.y + 28}>
                    {id}
                  </text>
                  <TextLines lines={wrap(epic.title.replaceAll("`", ""), 23, 2)} x={point.x} y={point.y + 43} className="map-title" />
                </TooltipTrigger>
                <TooltipContent>
                  <span className="flex flex-col gap-0.5">
                    {label.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </svg>
      </CardContent>
    </Card>
  );
}
