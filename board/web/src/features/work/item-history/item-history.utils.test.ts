import { expect, test } from "vitest";
import { describeFieldChange } from "./item-history.utils";

test("each change of the history is one short line", () => {
  expect(describeFieldChange({ field: "status", from: "in_progress", to: "blocked" })).toBe("Status: In progress → Blocked");
  expect(describeFieldChange({ field: "priority", from: "p1", to: null })).toBe("Priority: P1 → none");
  expect(describeFieldChange({ field: "assignee", from: null, to: "Ana" })).toBe("Assignee: nobody → Ana");
  expect(describeFieldChange({ field: "order", from: null, to: "before KZ-1" })).toBe("Order: before KZ-1");
  expect(describeFieldChange({ field: "order", from: null, to: "after all" })).toBe("Order: last in its priority");
  expect(describeFieldChange({ field: "result", from: "Old", to: "New" })).toBe("Result: changed");
  expect(describeFieldChange({ field: "next_action", from: "Old", to: null })).toBe("Next action: removed");
  expect(describeFieldChange({ field: "condition", from: null, to: "No server" })).toBe("Blocked by: No server");
});
