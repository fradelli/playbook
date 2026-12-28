import { expect, test } from "vitest";
import { placeItems, splitTitle } from "./item-dependencies.utils";

const place = (keys: string[], links: [string, string][]) =>
  placeItems({
    items: keys.map((key) => ({
      key,
      type: "task",
      project: "kaizen",
      title: key,
      status: "planned",
      canStart: false,
      waitsFor: [],
      openConditions: 0,
      openDependents: 0, version: 1,
      priority: null,
      epicKey: null,
      assignee: null,
    })),
    dependencies: links.map(([from, to]) => ({ from, to })),
  });

test("an item stays at the right of everything that it waits for", () => {
  const { positions, width } = place(["KZ-10", "KZ-2", "KZ-1"], [["KZ-2", "KZ-1"], ["KZ-1", "KZ-10"], ["KZ-2", "KZ-10"]]);

  expect(["KZ-2", "KZ-1", "KZ-10"].map((key) => positions.get(key)?.x)).toEqual([24, 324, 624]);
  expect(width).toBe(900);
});

test("items of one column do not overlap, and a cycle ends", () => {
  expect(new Set([...place(["KZ-1", "KZ-2"], []).positions.values()].map(({ y }) => y)).size).toBe(2);
  expect(place(["KZ-1", "KZ-2"], [["KZ-1", "KZ-2"], ["KZ-2", "KZ-1"]]).positions.size).toBe(2);
});

test("a long title takes two lines and an ellipsis", () => {
  expect(splitTitle("Add `x`")).toEqual(["Add x"]);
  expect(splitTitle("one two three four", 9)).toEqual(["one two", "three fo…"]);
  expect(splitTitle("incomprehensibilities", 9)).toEqual(["incompre…"]);
});
