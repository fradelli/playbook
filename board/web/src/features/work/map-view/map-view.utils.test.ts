import { expect, test } from "vitest";
import type { MapEpic } from "@/api/work";
import { describeStation, findRelated, getStage, placeEpics } from "./map-view.utils";

const PHASES = [
  { position: 1, name: "Foundation", milestone: null },
  { position: 2, name: "Daily use", milestone: null },
];
const place = (key: string, area: string | null, phase: number | null): MapEpic => ({
  epic: { key, project: "kaizen", title: `Title of \`${key}\``, status: "in_progress", done: 1, total: 4 },
  area,
  phase,
  passesFilters: true,
});

test("an area is a line, a phase is a column, and the prerequisites come below", () => {
  const { points, columns, bandTop } = placeEpics({
    phases: PHASES,
    areas: ["Training", "Nutrition"],
    epics: [place("A", "Training", 1), place("B", "Training", 2), place("C", "Nutrition", 2), place("D", null, 2)],
  });
  const [a, b, c, d] = ["A", "B", "C", "D"].map((key) => points.get(key)!);

  expect(a!.y).toBe(b!.y);
  expect(c!.y).toBeGreaterThan(b!.y);
  expect(d!.y).toBeGreaterThan(bandTop);
  expect(a!.x).toBeLessThan(columns[1]!.x);
  expect(Math.min(b!.x, c!.x, d!.x)).toBeGreaterThan(columns[1]!.x);
});

test("no station covers another, and an epic without a phase has no station", () => {
  const epics = [1, 2, 3, 4, 5, 6, 7].map((number) => place(`P${number}`, null, 1));
  const { points, columns, width } = placeEpics({ phases: PHASES, areas: [], epics: [...epics, place("X", null, null)] });

  expect(points.size).toBe(7);
  expect(new Set([...points.values()].map(({ x, y }) => `${x} ${y}`)).size).toBe(7);
  expect(columns[1]!.x + columns[1]!.width).toBe(width);
});

test("a station is related to both sides of its links", () => {
  const links = [
    { from: "A", to: "B" },
    { from: "B", to: "C" },
    { from: "C", to: "D" },
  ];

  expect([...findRelated(links, "B")].toSorted()).toEqual(["A", "B", "C"]);
  expect(findRelated(links, null).size).toBe(0);
});

test("a planned epic with a done task is under way", () => {
  expect(getStage({ status: "planned", done: 0 })).toBe("not_started");
  expect(getStage({ status: "planned", done: 1 })).toBe("under_way");
  expect(getStage({ status: "blocked", done: 1 })).toBe("blocked");
});

test("the description has the place, the links, and the filters", () => {
  const map = { phases: PHASES, links: [{ from: "A", to: "B" }, { from: "B", to: "C" }] };

  expect(describeStation({ ...place("B", null, 2), passesFilters: false }, map, "In progress")).toEqual([
    "B · Title of B",
    "In progress, 1 of 4 done",
    "Daily use · Prerequisite",
    "Waits for A",
    "Holds C",
    "Outside the filters",
  ]);
});
