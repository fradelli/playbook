import type { EpicProgress, ProjectMap } from "@/api/work";

const GUTTER = 148;
const SLOT = 152;
const LANE = 104;
const HEAD = 84;
const PREREQUISITE_ROW = 92;
const MAX_PREREQUISITE_ROWS = 3;
export const RADIUS = 11;

type Point = { x: number; y: number };
type Column = ProjectMap["phases"][number] & { x: number; width: number };

/** Puts the epics with an area on the line of the area, and the prerequisites in rows below every area. */
export function placeEpics({ phases, areas, epics }: Pick<ProjectMap, "phases" | "areas" | "epics">) {
  const bandTop = HEAD + areas.length * LANE;
  const points = new Map<string, Point>();
  const columns: Column[] = [];
  let left = GUTTER;
  let rows = 1;

  for (const phase of phases) {
    const inPhase = epics.filter((entry) => entry.phase === phase.position);
    const lanes = areas.map((area) => inPhase.filter((entry) => entry.area === area));
    const prerequisites = inPhase.filter((entry) => !entry.area);
    const slots = Math.max(
      1,
      ...lanes.map((lane) => lane.length),
      Math.ceil(prerequisites.length / MAX_PREREQUISITE_ROWS),
    );
    const width = slots * SLOT;

    for (const [lane, stations] of lanes.entries()) {
      for (const [index, { epic }] of stations.entries()) {
        points.set(epic.key, { x: left + ((index + 0.5) * width) / stations.length, y: HEAD + lane * LANE + 38 });
      }
    }

    for (const [index, { epic }] of prerequisites.entries()) {
      const row = Math.floor(index / slots);
      rows = Math.max(rows, row + 1);
      points.set(epic.key, { x: left + ((index % slots) + 0.5) * SLOT, y: bandTop + 56 + row * PREREQUISITE_ROW });
    }

    columns.push({ ...phase, x: left, width });
    left += width;
  }

  return {
    points,
    columns,
    lanes: areas.map((area, index) => ({ area, y: HEAD + index * LANE + 38 })),
    lineStart: GUTTER,
    bandTop,
    width: left,
    height: bandTop + 36 + rows * PREREQUISITE_ROW,
  };
}

/** Draws a curve between two rings, and stops before each one. */
export function drawLink(from: Point, to: Point): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend = Math.min(48, length / 4);
  const middle = { x: (from.x + to.x) / 2 + (dy / length) * bend, y: (from.y + to.y) / 2 - (dx / length) * bend };
  const leave = (point: Point, gap: number) => {
    const distance = Math.hypot(middle.x - point.x, middle.y - point.y) || 1;
    const move = (start: number, end: number) => (start + ((end - start) / distance) * gap).toFixed(1);

    return `${move(point.x, middle.x)} ${move(point.y, middle.y)}`;
  };

  return `M ${leave(from, RADIUS + 3)} Q ${middle.x.toFixed(1)} ${middle.y.toFixed(1)} ${leave(to, RADIUS + 6)}`;
}

/** Finds an epic, what it waits for, and what waits for it. */
export function findRelated(links: ProjectMap["links"], key: string | null): ReadonlySet<string> {
  const related = new Set(key === null ? [] : [key]);

  for (const { from, to } of links) {
    if (from === key || to === key) {
      related.add(from).add(to);
    }
  }

  return related;
}

/** How a station looks. An epic without a done task has an empty ring. */
export type Stage = "done" | "under_way" | "blocked" | "not_started" | "cancelled";

export function getStage({ status, done }: Pick<EpicProgress, "status" | "done">): Stage {
  if (status === "done" || status === "cancelled" || status === "blocked") {
    return status;
  }

  return status === "in_progress" || done > 0 ? "under_way" : "not_started";
}

/** Says everything about a station, one fact in each line. */
export function describeStation(
  { epic, area, phase, passesFilters }: ProjectMap["epics"][number],
  { phases, links }: Pick<ProjectMap, "phases" | "links">,
  statusLabel: string,
): string[] {
  const waitsFor = links.filter((link) => link.to === epic.key).map((link) => link.from);
  const holds = links.filter((link) => link.from === epic.key).map((link) => link.to);

  return [
    `${epic.key} · ${epic.title.replaceAll("`", "")}`,
    epic.total > 0 ? `${statusLabel}, ${epic.done} of ${epic.total} done` : statusLabel,
    [phases.find(({ position }) => position === phase)?.name, area ?? "Prerequisite"].filter(Boolean).join(" · "),
    waitsFor.length > 0 && `Waits for ${waitsFor.join(", ")}`,
    holds.length > 0 && `Holds ${holds.join(", ")}`,
    !passesFilters && "Outside the filters",
  ].filter((line) => line !== false);
}
