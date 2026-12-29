import { describe, expect, test } from "vitest";
import { ApiError } from "@/api/client";
import type { WorkItemSummary } from "@/api/work";
import { getResultDefaults } from "./change-forms.schema";
import { describeConflict, getFirstNeed, getNeedOf, getNeighbors, getRefusalText } from "./item-changes.utils";

const createItem = (changes: Partial<WorkItemSummary> = {}): WorkItemSummary => ({
  key: "KZ-1",
  type: "task",
  project: "kaizen",
  title: "Title",
  status: "ready",
  priority: "p1",
  epicKey: "KZ-E01",
  assignee: null,
  canStart: true,
  waitsFor: [],
  openConditions: 0,
  openDependents: 0,
  version: 1,
  ...changes,
});

describe("a change asks first", () => {
  const done = createItem({ status: "done", priority: null });

  test("for the result when the item ends, and for the priority when it opens again", () => {
    expect(getFirstNeed(createItem(), { kind: "status", status: "done" })).toBe("result");
    expect(getFirstNeed(done, { kind: "status", status: "ready" })).toBe("priority");
  });

  test("for nothing in any other case", () => {
    expect(getFirstNeed(done, { kind: "status", status: "cancelled" })).toBeNull();
    expect(getFirstNeed(createItem(), { kind: "status", status: "blocked" })).toBeNull();
    expect(getFirstNeed(createItem(), { kind: "priority", priority: "p0" })).toBeNull();
  });
});

test("a refusal names the items that cause it, or becomes a question", () => {
  expect(getRefusalText(new ApiError("dependencies_not_done", null, ["KZ-2", "KZ-3"]))).toContain("KZ-2, KZ-3");
  expect(getRefusalText(new ApiError("start_condition_open"))).toContain("stops the start");
  expect(getRefusalText(new Error("broken"))).toBe("Something went wrong. Try again.");
  expect(getNeedOf(new ApiError("block_reason_needed"))).toBe("block");
  expect(getNeedOf(new ApiError("other_priority"))).toBeNull();
});

test("a conflict says what the item is now", () => {
  expect(describeConflict(createItem({ status: "in_progress", assignee: "Ana" }))).toContain(
    "Now it is In progress, P1, assigned to Ana.",
  );
});

test("only an item of the same priority is a neighbor", () => {
  const [first, other, last] = [createItem(), createItem({ key: "KZ-2", priority: "p2" }), createItem({ key: "KZ-3" })];

  expect(getNeighbors([first, other, last], first)).toEqual({ previous: null, next: "KZ-3" });
  expect(getNeighbors([first, other, last], other)).toEqual({ previous: null, next: null });
});

test("the text of the template is not a result", () => {
  expect(getResultDefaults("Not started.")).toEqual({ result: "" });
  expect(getResultDefaults("It works.")).toEqual({ result: "It works." });
});
