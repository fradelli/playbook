import { expect, test } from "vitest";
import type { WorkItemSummary, WorkList } from "@/api/work";
import { groupItems } from "./item-groups.utils";

const create = (key: string, changes: Partial<WorkItemSummary>): WorkItemSummary => ({
  key,
  type: "task",
  project: "suna",
  title: key,
  status: "planned",
  canStart: false,
  waitsFor: [],
  openConditions: 0,
  openDependents: 0, version: 1,
  priority: null,
  epicKey: null,
  assignee: null,
  ...changes,
});

const list: WorkList = {
  items: [
    create("SU-2", { epicKey: "SU-1", status: "ready" }),
    create("KZ-2", { epicKey: "KZ-1", project: "kaizen" }),
    create("SU-3", { epicKey: "SU-1" }),
    create("KZ-1", { type: "epic", project: "kaizen" }),
  ],
  epics: ["KZ-1", "SU-1", "SU-9"].map((key) => ({
    key,
    title: `Epic ${key}`,
    project: "kaizen",
    status: "planned",
    done: 0,
    total: 1,
  })),
  hiddenFinished: 0,
};

const read = (grouping: Parameters<typeof groupItems>[1]) =>
  groupItems(list, grouping, [{ slug: "suna", prefix: "SU", name: "A Suna" }]).map(
    ({ title, items }) => `${title}: ${items.map((item) => item.key).join(" ")}`,
  );

test("groups by epic, and an epic is the title of its group instead of a row", () => {
  expect(read("epic")).toEqual(["Epic KZ-1: KZ-2", "Epic SU-1: SU-2 SU-3", "Epic SU-9: "]);
});

test("groups by status in the order of the work, and by the name of the project", () => {
  expect(read("status")).toEqual(["Planned: KZ-2 SU-3 KZ-1", "Ready: SU-2"]);
  expect(read("project")).toEqual(["A Suna: SU-2 SU-3", "kaizen: KZ-2 KZ-1"]);
});
