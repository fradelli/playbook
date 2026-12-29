import { describe, expect, test } from "vitest";
import type { BoardColumn, WorkItemPriority, WorkItemStatus, WorkItemSummary } from "@/api/work";
import { describePlace, findCard, getAllowedIndex, getChangeOfDrop, getPriorityAt, placeCard } from "./board-view.utils";

const createColumn = (status: WorkItemStatus, ...cards: [string, WorkItemPriority | null][]): BoardColumn => ({
  status,
  total: cards.length,
  items: cards.map(
    ([key, priority]): WorkItemSummary => ({
      key,
      type: "task",
      project: "kaizen",
      title: key,
      status,
      priority,
      epicKey: null,
      assignee: null,
      canStart: false,
      waitsFor: [],
      openConditions: 0,
      openDependents: 0,
      version: 1,
    }),
  ),
});

const start = [
  createColumn("ready", ["a", "p1"], ["b", "p1"], ["c", "p2"]),
  createColumn("in_progress", ["d", "p1"], ["e", "p1"], ["f", "p3"]),
  createColumn("blocked"),
  createColumn("done", ["g", null], ["h", null]),
];

const drop = (key: string, status: WorkItemStatus, index: number, isPlaced = true) =>
  getChangeOfDrop(start, placeCard(start, key, status, getAllowedIndex(start, key, status, index)), key, isPlaced);

test("a card leaves one column and enters another at its place", () => {
  const end = placeCard(start, "c", "in_progress", 1);

  expect(end[0]).toMatchObject({ total: 2, items: [{ key: "a" }, { key: "b" }] });
  expect(end[1]).toMatchObject({ total: 4, items: [{ key: "d" }, { key: "c" }, { key: "e" }, { key: "f" }] });
  expect(placeCard(end, "c", "in_progress", 1)).toBe(end);
});

describe("a drop", () => {
  test("in the same column changes only the order", () => {
    expect(drop("a", "ready", 1)).toEqual({ kind: "order", side: "after", nextTo: "b" });
    expect(drop("b", "ready", 0)).toEqual({ kind: "order", side: "before", nextTo: "a" });
    expect(drop("a", "ready", 0)).toBeNull();
  });

  test("between two cards takes their priority only when the place asks for it", () => {
    expect(drop("c", "in_progress", 1)).toEqual({
      kind: "order",
      side: "after",
      nextTo: "d",
      status: "in_progress",
      priority: "p1",
    });
    expect(drop("a", "ready", 2)).toEqual({ kind: "order", side: "after", nextTo: "c", priority: "p2" });
    expect(drop("a", "in_progress", 0)).toEqual({ kind: "order", side: "before", nextTo: "d", status: "in_progress" });
  });

  test("where no card has its priority changes only the status", () => {
    expect(drop("c", "in_progress", 2)).toEqual({ kind: "status", status: "in_progress" });
    expect(drop("a", "blocked", 0)).toEqual({ kind: "status", status: "blocked" });
    expect(drop("c", "in_progress", 0, false)).toEqual({ kind: "status", status: "in_progress" });
  });

  test("on finished items has no place, and an item that opens again takes the priority around it", () => {
    expect(findCard(placeCard(start, "a", "done", getAllowedIndex(start, "a", "done", 2)), "a")?.index).toBe(0);
    expect(drop("a", "done", 2)).toEqual({ kind: "status", status: "done" });
    expect(drop("g", "done", 1)).toBeNull();
    expect(drop("g", "ready", 3)).toEqual({ kind: "order", side: "after", nextTo: "c", status: "ready", priority: "p2" });
    expect(drop("g", "blocked", 0)).toEqual({ kind: "status", status: "blocked" });
  });
});

test("the place says which priority the card takes", () => {
  const end = placeCard(start, "f", "ready", 1);

  expect(getPriorityAt(findCard(end, "f")!.item, end[0]!, 1)).toBe("p1");
  expect(describePlace(end, "f")).toBe("f in Ready, place 2 of 4. Becomes P1.");
  expect(describePlace(start, "f")).toBe("f in In progress, place 3 of 3.");
});
