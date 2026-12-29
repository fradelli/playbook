import { describe, expect, test } from "vitest";
import type { WorkItemSummary } from "@/api/work";
import { createLinkResolver, describeNote, describeReadiness, isItemKey, wrapText } from "./work.utils";

test.each([
  ["KZ-E06-T36", true],
  [" kz-e06 ", true],
  ["PB-12", true],
  ["KZ-", false],
  ["training plan", false],
])("isItemKey(%j) is %j", (text, expected) => {
  expect(isItemKey(text)).toBe(expected);
});

describe("createLinkResolver", () => {
  const resolve = createLinkResolver(
    "projects/kaizen/epics/E06-training/T36-add-editor.md",
    [
      { slug: "kaizen", prefix: "KZ", name: "Kaizen" },
      { slug: "suna", prefix: "SU", name: "Suna" },
    ],
    (key) => `/items/${key}`,
  );

  test.each([
    ["T04-show-history.md", "/items/KZ-E06-T04"],
    ["README.md", "/items/KZ-E06"],
    ["../../../suna/epics/E01-pwa/T01-map.md#risks", "/items/SU-E01-T01"],
    ["../../README.md", "https://github.com/fradelli/playbook/blob/main/projects/kaizen/README.md"],
    ["../../../other/epics/E01-a/T01-b.md", "https://github.com/fradelli/playbook/blob/main/projects/other/epics/E01-a/T01-b.md"],
    ["https://example.com/a?b=1", "https://example.com/a?b=1"],
  ])("opens %s", (href, expected) => {
    expect(resolve(href)).toBe(expected);
  });

  test.each(["javascript:alert(1)", "http://example.com", "data:text/html,a", "#risks", "https://["])(
    "makes no link of %s",
    (href) => {
      expect(resolve(href)).toBeNull();
    },
  );
});

const item: WorkItemSummary = {
  key: "KZ-1",
  type: "task",
  project: "kaizen",
  title: "One",
  status: "ready",
  canStart: true,
  waitsFor: [],
  openConditions: 0,
  openDependents: 0,
  version: 1,
  priority: "p2",
  epicKey: "KZ-9",
  assignee: null,
};

test("describeNote says what an item waits for and who has it", () => {
  expect(describeNote(item)).toBe("");
  expect(describeNote({ ...item, waitsFor: ["KZ-2"], openConditions: 2, assignee: "Ana" })).toBe(
    "Waits for KZ-2 · 2 open conditions · Assigned to Ana",
  );
});

test("describeReadiness says what holds an open item", () => {
  expect(describeReadiness(item)).toBe("It can start now.");
  expect(describeReadiness({ ...item, openConditions: 1 })).toBe("It can start, and has 1 open condition before it ends.");
  expect(describeReadiness({ ...item, canStart: false, waitsFor: ["KZ-2", "KZ-3"] })).toBe("It waits for KZ-2, KZ-3.");
  expect(describeReadiness({ ...item, canStart: false, waitsFor: ["KZ-2", "KZ-3", "KZ-4", "KZ-5"] })).toBe(
    "It waits for KZ-2, KZ-3, KZ-4 and 1 more.",
  );
  expect(describeReadiness({ ...item, canStart: false, status: "done" })).toBeNull();
});

test("a long text is cut in the last line, and inline code loses its marks", () => {
  expect(wrapText("Add `x`", 34, 2)).toEqual(["Add x"]);
  expect(wrapText("one two three four", 9, 2)).toEqual(["one two", "three fo…"]);
  expect(wrapText("one two three four", 9, 3)).toEqual(["one two", "three", "four"]);
  expect(wrapText("incomprehensibilities", 9, 2)).toEqual(["incompre…"]);
});
