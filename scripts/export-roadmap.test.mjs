import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import { exportRoadmap } from "./export-roadmap.mjs";

const files = {
  "projects/kaizen/README.md": [
    "# Kaizen roadmap",
    "",
    "| ID | Status | Epic | Result |",
    "| --- | --- | --- | --- |",
    "| KZ-E01 | READY | [First epic](epics/E01-x/README.md) | Half |",
    "| KZ-E02 | PLANNED | [Second epic](epics/E02-y/README.md) | None |",
    "",
    "| ID | Status | Priority | Task | Depends on |",
    "| --- | --- | --- | --- | --- |",
    "| KZ-E01-T01 | DONE | — | [First](epics/E01-x/T01-a.md) | — |",
    "| KZ-E01-T02 | IN_PROGRESS | P1 | [Second](epics/E01-x/T02-b.md) | KZ-E01-T01 |",
  ].join("\r\n"),
  "projects/kaizen/OVERVIEW.md": [
    "# Kaizen",
    "",
    "## Phases",
    "",
    "| Phase | Name | Milestone |",
    "| --- | --- | --- |",
    "| a | Foundation | It opens |",
    "| b | Daily use | |",
    "",
    "## Map",
    "",
    "| Epic | Area | Phase | Kind |",
    "| --- | --- | --- | --- |",
    "| KZ-E01 | Training | b | product |",
    "| KZ-E02 | — | a | prerequisite |",
  ].join("\r\n"),
  "projects/kaizen/epics/E02-y/README.md": "# KZ-E02 — Second epic\n",
  "projects/kaizen/ACTIVE.md": [
    "# Active task",
    "",
    "- **Task:** KZ-E01-T02 — Second",
    "- **Status:** IN_PROGRESS",
    "- **Branch:** `claude/x`",
    "- **Next action:** Write it.",
    "",
    "- **Task:** No task selected",
    "- **Next action:** Look at the logs.",
  ].join("\n"),
  "projects/kaizen/operations.json": JSON.stringify({
    schemaVersion: 1,
    conditions: [{
      id: "kz-server",
      taskId: "KZ-E01-T02",
      kind: "review",
      stage: "completion",
      state: "pending",
      reason: "Needs a server",
      action: "Buy it",
      owner: { kind: "external", label: "Shop" },
      updatedAt: "2026-12-20T10:00:00Z",
    }],
  }),
  "projects/kaizen/epics/E01-x/README.md": "# KZ-E01 — First epic\r\n\r\n## Closing criteria\r\n\r\n- [ ] Works.\r\n",
  "projects/kaizen/epics/E01-x/T01-a.md":
    "---\nid: KZ-E01-T01\nepic: KZ-E01\nproject: kaizen\nrepository: fradelli/kaizen\ndepends_on: []\n---\n\n# First\n",
  "projects/kaizen/epics/E01-x/T02-b.md":
    "---\r\nid: KZ-E01-T02\r\nepic: KZ-E01\r\nproject: kaizen\r\nrepository: fradelli/kaizen\r\ndepends_on: [KZ-E01-T01]\r\n---\r\n\r\n# Second\r\n\r\n## Objective\r\n\r\nGoal.\r\n",
};

test("writes every field that the board imports, with LF and lower case values", (context) => {
  const root = mkdtempSync(join(tmpdir(), "export-roadmap-"));
  context.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }

  const roadmap = exportRoadmap(root, "abc");
  const [first, second] = roadmap.tasks.toSorted((a, b) => a.id.localeCompare(b.id));

  assert.equal(roadmap.commit, "abc");
  assert.deepEqual(roadmap.projects.find(({ slug }) => slug === "kaizen"), {
    slug: "kaizen",
    prefix: "KZ",
    name: "Kaizen",
    phases: [{ name: "Foundation", milestone: "It opens" }, { name: "Daily use", milestone: null }],
  });
  assert.deepEqual(roadmap.projects.find(({ slug }) => slug === "suna")?.phases ?? [], []);
  assert.deepEqual(roadmap.epics.map(({ id, area, phase }) => [id, area, phase]), [["KZ-E01", "Training", 2], ["KZ-E02", null, 1]]);
  assert.deepEqual(
    [roadmap.epics[0].id, roadmap.epics[0].title, roadmap.epics[0].status, roadmap.epics[0].result],
    ["KZ-E01", "First epic", "ready", "Half"],
  );
  assert.deepEqual([first.status, first.priority, first.branch, first.nextAction], ["done", null, null, null]);
  assert.deepEqual(
    [second.status, second.priority, second.branch, second.nextAction, second.dependsOn],
    ["in_progress", "p1", "claude/x", "Write it.", ["KZ-E01-T01"]],
  );
  assert.deepEqual(second.conditions, [{
    id: "kz-server",
    kind: "review",
    stage: "completion",
    state: "pending",
    reason: "Needs a server",
    action: "Buy it",
    responsible: "external: Shop",
    evidence: [],
    updatedAt: "2026-12-20T10:00:00Z",
  }]);
  assert.equal(second.source, files["projects/kaizen/epics/E01-x/T02-b.md"].replaceAll("\r\n", "\n"));
  assert.deepEqual(roadmap.notes, [{ project: "kaizen", nextAction: "Look at the logs." }]);
  assert.doesNotMatch(JSON.stringify(roadmap), /\\r/);
});

test("exports the real roadmap without an empty field", () => {
  const { epics, tasks } = exportRoadmap(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "abc");
  assert.ok(epics.length > 0 && tasks.length > 0);
  for (const item of [...epics, ...tasks]) {
    assert.ok(item.id && item.title && item.markdown && item.source, item.path);
  }
});
