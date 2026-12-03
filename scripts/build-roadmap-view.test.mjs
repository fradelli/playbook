import { readCatalog } from "./skill-check.mjs";
import { buildTaskPrompt } from "./roadmap-task-prompt.mjs";
import { acceptanceCriteria, homeSections } from "./roadmap-home.mjs";
import { attachOperations, parseOperations } from "./roadmap-operations.mjs";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, test } from "node:test";

import {
  buildRoadmapData,
  byPriority,
  computeTaskState,
  normalizePriority,
  parseActive,
  parseStatusIndex,
} from "./build-roadmap-view.mjs";
// The viewer parser has no imports and only erasable types, so Node.js runs it without the viewer packages.
import { parse, parseInline } from "../viewer/src/markdown/parse.ts";

const playbookRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
let root;

function write(path, content) {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

function task(id, dependsOn = "[]", extra = "") {
  const [prefix, epic] = id.split("-");
  return `---\nid: ${id}\nepic: ${prefix}-${epic}\nproject: x\nrepository: fradelli/x\ndepends_on: ${dependsOn}\n${extra}---\n\n# Task ${id}\n\n## Objective\n\nText.\n`;
}

describe("parseStatusIndex", () => {
  test("reads prefixed task and epic rows and skips headers", () => {
    const { epics, tasks } = parseStatusIndex(
      [
        "| ID | Status | Epic | Outcome |",
        "| --- | --- | --- | --- |",
        "| KZ-E01 | IN_PROGRESS | [Epic one](epics/E01-one/README.md) | Outcome |",
        "",
        "| ID | Status | Priority | Task | Depends on |",
        "| --- | --- | --- | --- | --- |",
        "| KZ-E01-T01 | DONE | — | [First](epics/E01-one/T01-first.md) | — |",
        "| KZ-E01-T02 | READY | P0 | Second | KZ-E01-T01, DS-E04-T01 |",
      ].join("\n"),
    );

    assert.equal(epics.get("KZ-E01").status, "IN_PROGRESS");
    assert.equal(epics.get("KZ-E01").title, "Epic one");
    assert.equal(tasks.get("KZ-E01-T01").status, "DONE");
    assert.equal(tasks.get("KZ-E01-T01").priority, "—");
    assert.equal(tasks.get("KZ-E01-T02").title, "Second");
    assert.equal(tasks.get("KZ-E01-T02").priority, "P0");
    assert.equal(tasks.get("KZ-E01-T02").dependencyText, "KZ-E01-T01, DS-E04-T01");
    assert.equal(tasks.size, 2);
  });

  test("reads a task row without the Priority column", () => {
    const { tasks } = parseStatusIndex("| KZ-E01-T01 | READY | [First](epics/E01-one/T01-first.md) | — |");

    assert.equal(tasks.get("KZ-E01-T01").title, "First");
    assert.equal(tasks.get("KZ-E01-T01").priority, null);
    assert.equal(tasks.get("KZ-E01-T01").dependencyText, "—");
  });
});

describe("priority", () => {
  test("keeps P0 to P3 and turns anything else into null", () => {
    assert.deepEqual(["P0", "P1", "P2", "P3", "—", null, undefined, "P4", "p1"].map(normalizePriority), [
      "P0",
      "P1",
      "P2",
      "P3",
      null,
      null,
      null,
      null,
      null,
    ]);
  });

  test("orders by priority, then by ID, with no priority last", () => {
    const tasks = [
      { id: "KZ-E01-T03", priority: null },
      { id: "KZ-E01-T02", priority: "P2" },
      { id: "KZ-E01-T04", priority: "P0" },
      { id: "KZ-E01-T01", priority: "P2" },
      { id: "DS-E01-T09", priority: "P3" },
    ];

    assert.deepEqual(
      tasks.sort(byPriority).map((task) => task.id),
      ["KZ-E01-T04", "KZ-E01-T01", "KZ-E01-T02", "DS-E01-T09", "KZ-E01-T03"],
    );
  });
});

describe("parseActive", () => {
  test("reads one block per active task and the empty block", () => {
    const blocks = parseActive(
      [
        "# Active task",
        "",
        "- **Task:** [KZ-E00-T13](epics/E00/T13.md) — Remove artifacts",
        "- **Status:** IN_PROGRESS",
        "- **Branch:** `claude/KZ-E00-T13-remove`",
        "- **Main input:** `epics/E00/T13.md`",
        "- **Next action:** remove the files.",
        "",
        "- **Task:** KZ-E00-T14 — Analyze",
        "- **Status:** IN_PROGRESS",
        "- **Branch:** `claude/KZ-E00-T14-analyze`",
        "- **Next action:** read the docs.",
        "",
        "## Resumption and parallel work",
        "",
        "- **Task:** KZ-E09-T01 — ignored after the heading",
      ].join("\n"),
    );

    assert.deepEqual(blocks, [
      { branch: "claude/KZ-E00-T13-remove", nextAction: "remove the files.", status: "IN_PROGRESS", task: "KZ-E00-T13" },
      { branch: "claude/KZ-E00-T14-analyze", nextAction: "read the docs.", status: "IN_PROGRESS", task: "KZ-E00-T14" },
    ]);
    assert.deepEqual(parseActive("- **Task:** No task selected\n- **Status:** —\n- **Next action:** wait.\n"), [
      { branch: null, nextAction: "wait.", status: null, task: null },
    ]);
  });
});

describe("computeTaskState", () => {
  const base = (id, status, dependsOn = []) => ({ dependsOn, external: [], id, status });

  test("computes waves, pending dependencies, unblocks, and readiness", () => {
    const state = computeTaskState([
      base("KZ-E01-T01", "DONE"),
      base("KZ-E01-T02", "READY", ["KZ-E01-T01"]),
      base("KZ-E01-T03", "PLANNED", ["KZ-E01-T02"]),
      base("KZ-E01-T04", "READY", ["KZ-E01-T03", "KZ-E01-T01"]),
      base("KZ-E01-T05", "CANCELLED", ["KZ-E01-T04"]),
      base("KZ-E01-T06", "IN_PROGRESS", ["KZ-E01-T03"]),
    ]);
    const byId = Object.fromEntries(state.map((item) => [item.id, item]));

    assert.deepEqual(
      state.map((item) => item.wave),
      ["done", "1", "2", "3", "done", "3"],
    );
    assert.equal(byId["KZ-E01-T02"].canStart, true);
    assert.equal(byId["KZ-E01-T04"].canStart, false);
    assert.deepEqual(byId["KZ-E01-T04"].pending, ["KZ-E01-T03"]);
    assert.equal(byId["KZ-E01-T04"].waiting, true);
    assert.equal(byId["KZ-E01-T06"].waiting, false);
    assert.deepEqual(byId["KZ-E01-T03"].unblocks, ["KZ-E01-T04", "KZ-E01-T06"]);
  });

  test("resolves dependencies across projects", () => {
    const state = computeTaskState([
      base("DS-E04-T01", "IN_PROGRESS"),
      base("DS-E04-T02", "DONE"),
      base("KZ-E10-T10", "READY", ["DS-E04-T01", "DS-E04-T02"]),
    ]);
    const kaizen = state.find((item) => item.id === "KZ-E10-T10");

    assert.deepEqual(kaizen.pending, ["DS-E04-T01"]);
    assert.deepEqual(kaizen.crossProjectPending, ["DS-E04-T01"]);
    assert.equal(kaizen.wave, "2");
    assert.equal(kaizen.canStart, false);
    assert.deepEqual(state[0].unblocks, ["KZ-E10-T10"]);
  });

  test("keeps cancelled prerequisites and unverified external conditions out of recommendations", () => {
    const tasks = [
      base("PB-E01-T01", "CANCELLED"),
      base("PB-E01-T02", "READY", ["PB-E01-T01"]),
      { ...base("PB-E01-T03", "READY"), external: ["Review is pending"] },
    ];
    attachOperations(tasks, []);
    const [cancelled, dependent, external] = computeTaskState(tasks);

    assert.deepEqual(dependent.pending, [cancelled.id]);
    assert.equal(dependent.canStart, false);
    assert.equal(external.canStart, false);
    assert.equal(external.waiting, true);
  });

  test("ranks eligible tasks by priority, open dependents, and numeric ID", () => {
    const ready = (number, priority) => ({ ...base(`PB-E01-T${number}`, "READY"), priority });
    const tasks = computeTaskState([
      ready(100, "P1"), ready(10, "P1"), ready(20, "P1"), ready(30, "P0"),
      base("PB-E01-T40", "PLANNED", ["PB-E01-T20"]),
      base("PB-E01-T50", "PLANNED", ["PB-E01-T20", "PB-E01-T10"]),
      base("PB-E01-T60", "CANCELLED", ["PB-E01-T10", "PB-E01-T100"]),
      base("PB-E01-T70", "PLANNED", ["PB-E01-T100"]),
    ]);
    assert.deepEqual(tasks.filter((task) => task.canStart).sort(byPriority).map((task) => task.id), [
      "PB-E01-T30", "PB-E01-T20", "PB-E01-T10", "PB-E01-T100",
    ]);
    const byId = new Map(tasks.map((task) => [task.id, task]));
    assert.equal(byId.get("PB-E01-T20").openDependentCount, 2);
    assert.equal(byId.get("PB-E01-T20").dependencyReleaseCount, 1);
    assert.equal(byId.get("PB-E01-T10").openDependentCount, 1);
    assert.equal(byId.get("PB-E01-T10").dependencyReleaseCount, 0);
  });

  test("survives a dependency cycle", () => {
    const state = computeTaskState([base("PB-E01-T01", "PLANNED", ["PB-E01-T02"]), base("PB-E01-T02", "PLANNED", ["PB-E01-T01"])]);
    assert.ok(state.every((item) => Number(item.wave) >= 1));
  });
});

const reviewCondition = {
  id: "review", taskId: "KZ-E10-T01", kind: "review", stage: "completion",
  state: "pending", reason: "Owner approves", action: "Request the owner's review",
  externalText: "Owner approves",
};
const operations = (...conditions) => JSON.stringify({ schemaVersion: 1, conditions });

test("validates operational conditions and exact legacy mappings", () => {
  const tasks = [{ id: reviewCondition.taskId, external: ["Owner approves"] }];
  assert.deepEqual(parseOperations(operations(reviewCondition), tasks), [reviewCondition]);
  for (const [patch, error] of [
    [{ taskId: "DS-E04-T01" }, /unknown task/],
    [{ id: "bad id" }, /invalid or duplicate/],
    [{ stage: "ready" }, /invalid kind, stage, or state/],
    [{ priority: "P0" }, /unsupported fields/],
    [{ externalText: "owner approves" }, /exactly once/],
    [{ updatedAt: "2026-02-30T00:00:00Z" }, /timestamp/],
    [{ state: "resolved" }, /require evidence/],
    [{ evidence: ["../outside.md"] }, /repository-relative/],
  ]) {
    assert.throws(() => parseOperations(operations({ ...reviewCondition, ...patch }), tasks), error);
  }
  assert.throws(() => parseOperations(operations(reviewCondition, reviewCondition), tasks), /duplicate condition id/);
  assert.throws(() => parseOperations(operations(reviewCondition, { ...reviewCondition, id: "second" }), tasks), /exactly once/);
  assert.throws(() => parseOperations('{"schemaVersion":2,"conditions":[]}', tasks), /schemaVersion 1/);
});

test("selects prompt actions from eligibility and canonical status", () => {
  const base = {
    id: "DS-E04-T01", title: "Publish", repository: "fradelli/design-system",
    path: "projects/design-system/epics/E04-release/T01-publish.md",
    objective: "Publish a release.", startConditions: [], completionConditions: [], pending: [],
  };
  const condition = { id: "review", state: "unknown", reason: "A revisão está pendente.", action: "Verifique a revisão." };
  for (const [status, patch, expected] of [
    ["READY", { canStart: true }, "start"],
    ["READY", { startConditions: [condition] }, "verify"],
    ["PLANNED", { pending: ["DS-E04-T02"] }, "verify"],
    ["PLANNED", {}, "review_readiness"],
    ["IN_PROGRESS", { startConditions: [condition] }, "resume"],
    ["BLOCKED", { startConditions: [condition] }, "investigate"],
    ["DONE", { startConditions: [condition] }, "review_evidence"],
    ["CANCELLED", {}, "review_evidence"],
  ]) {
    const task = Object.freeze({ ...base, status, ...patch });
    const prompt = buildTaskPrompt(task);
    assert.equal(prompt.intent, expected);
    assert.match(prompt.text, /roadmap atual antes de agir/);
    assert.match(prompt.text, /apenas com evidência suficiente/);
    assert.doesNotMatch(prompt.text, /Branch registrada|Responsável:|undefined/);
  }
  const { text } = buildTaskPrompt({ ...base, status: "READY", startConditions: [condition] });
  assert.match(text, /review \(estado desconhecido\)/);
  assert.match(text, /Verifique a revisão/);
  assert.match(text, /Copiar este prompt não resolve nenhuma condição/);
});

describe("home sections", () => {
  const condition = (id, kind, stage, state, owner) => ({
    id, taskId: "x", kind, stage, state, reason: id, action: id, ...(owner ? { owner: { kind: owner } } : {}),
  });
  const state = (rows) => {
    const tasks = rows.map(([id, status, dependsOn = [], conditions = []]) => ({ dependsOn, external: [], id, status, conditions }));
    return Object.fromEntries(computeTaskState(tasks).map((task) => [task.id, task]));
  };
  const members = (sections) => Object.keys(sections).filter((name) => sections[name]);

  test("puts an active task with a pending maintainer review in two sections", () => {
    const byId = state([["PB-E01-T01", "IN_PROGRESS", [], [condition("review", "review", "completion", "pending", "maintainer")]]]);
    const sections = homeSections(byId["PB-E01-T01"], { branch: "claude/PB-E01-T01-x", nextAction: "Review the PR." });
    assert.deepEqual(members(sections), ["attention", "inProgress", "waiting"]);
    assert.deepEqual(sections.attention, { conditions: ["review"] });
    assert.deepEqual(sections.inProgress, { branch: "claude/PB-E01-T01-x", nextAction: "Review the PR." });
    assert.deepEqual(homeSections(byId["PB-E01-T01"]).inProgress, { branch: null, nextAction: null });
  });

  test("never treats a missing owner, an agent, or an external kind as the maintainer", () => {
    const byId = state([
      ["PB-E01-T01", "READY", [], [condition("decision", "decision", "start", "pending")]],
      ["PB-E01-T02", "READY", [], [condition("check", "manual_validation", "start", "unknown", "agent")]],
      ["PB-E01-T03", "READY", [], [condition("vendor", "external", "start", "pending", "maintainer")]],
      ["PB-E01-T04", "READY", [], [condition("done", "review", "start", "resolved", "maintainer")]],
    ]);
    for (const id of ["PB-E01-T01", "PB-E01-T02", "PB-E01-T03"]) {
      const sections = homeSections(byId[id]);
      assert.equal(sections.attention, null, id);
      assert.equal(sections.next, null, id);
      assert.equal(sections.waiting.conditions.length, 1, id);
    }
    assert.deepEqual(members(homeSections(byId["PB-E01-T04"])), ["next"]);
  });

  test("recommends only eligible READY tasks and never promotes PLANNED ones", () => {
    const byId = state([
      ["PB-E01-T01", "DONE"],
      ["PB-E01-T02", "PLANNED", ["PB-E01-T01"]],
      ["PB-E01-T03", "READY", ["PB-E01-T01"]],
      ["PB-E01-T04", "READY", [], [condition("unknown", "external", "start", "unknown")]],
      ["PB-E01-T05", "READY", ["PB-E01-T03"]],
    ]);
    assert.deepEqual(members(homeSections(byId["PB-E01-T02"])), []);
    assert.deepEqual(homeSections(byId["PB-E01-T03"]).next, { openDependentCount: 1, dependencyReleaseCount: 1 });
    assert.deepEqual(members(homeSections(byId["PB-E01-T04"])), ["waiting"]);
    assert.deepEqual(homeSections(byId["PB-E01-T05"]).waiting, { pending: ["PB-E01-T03"], conditions: [], unknownCause: false });
    assert.deepEqual(members(homeSections(byId["PB-E01-T01"])), []);
  });

  test("shows a BLOCKED task without a recorded cause as waiting for an unknown reason", () => {
    const byId = state([
      ["PB-E01-T01", "BLOCKED"],
      ["PB-E01-T02", "BLOCKED", [], [condition("vendor", "external", "start", "pending")]],
      ["PB-E01-T03", "CANCELLED", [], [condition("review", "review", "start", "pending", "maintainer")]],
    ]);
    assert.deepEqual(homeSections(byId["PB-E01-T01"]).waiting, { pending: [], conditions: [], unknownCause: true });
    assert.equal(homeSections(byId["PB-E01-T02"]).waiting.unknownCause, false);
    assert.deepEqual(members(homeSections(byId["PB-E01-T03"])), []);
  });

  test("reads acceptance criteria and tells a missing section from an empty one", () => {
    const body = ["# T", "", "## Acceptance criteria", "", "- [ ] First `code`.", "- [x] Second.", "", "## Result", "", "- [ ] Not a criterion.", ""].join("\r\n");
    assert.deepEqual(acceptanceCriteria(body), [
      { checked: false, text: "First `code`." },
      { checked: true, text: "Second." },
    ]);
    assert.deepEqual(acceptanceCriteria(["# T", "", "## Acceptance criteria", "", "None yet.", ""].join("\n")), []);
    assert.equal(acceptanceCriteria(["# T", "", "## Objective", "", "Text.", ""].join("\n")), null);
  });
});

describe("buildRoadmapData", () => {
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "roadmap-view-"));
    write(
      "projects/design-system/README.md",
      "# Design system roadmap\n\n| DS-E04 | IN_PROGRESS | [Release](epics/E04-release/README.md) | Outcome |\n| DS-E04-T01 | IN_PROGRESS | [Publish](epics/E04-release/T01-publish.md) | — |\n",
    );
    write("projects/design-system/ACTIVE.md", "# Active task\n\n- **Task:** DS-E04-T01 — Publish\n- **Status:** IN_PROGRESS\n- **Next action:** publish.\n");
    write("projects/design-system/epics/E04-release/README.md", "# DS-E04 — Release\n");
    write("projects/design-system/epics/E04-release/T01-publish.md", task("DS-E04-T01"));
    write(
      "projects/kaizen/README.md",
      "# Kaizen roadmap\n\n| KZ-E10 | READY | [Adopt](epics/E10-adopt/README.md) | Outcome |\n| KZ-E10-T01 | READY | [Install](epics/E10-adopt/T01-install.md) | DS-E04-T01; Owner approves |\n",
    );
    write("projects/kaizen/ACTIVE.md", "# Active task\n\n- **Task:** No task selected\n- **Status:** —\n- **Next action:** wait.\n");
    write("projects/kaizen/epics/E10-adopt/README.md", "# KZ-E10 — Adopt\n");
    write(
      "projects/kaizen/epics/E10-adopt/T01-install.md",
      task("KZ-E10-T01", "[DS-E04-T01]", "external: [Owner approves]\n"),
    );
    write("standards/general/writing.md", "# Writing standard\n\nText.\n");
    write("README.md", "# Playbook\n");
  });

  afterEach(() => rmSync(root, { force: true, recursive: true }));

  test("publishes a cross-repository prompt with its actual checkpoint and snapshot time", () => {
    write("projects/design-system/ACTIVE.md", [
      "# Active task", "", "- **Task:** DS-E04-T01 — Publish", "- **Status:** IN_PROGRESS",
      "- **Branch:** codex/DS-E04-T01-publish", "- **Next action:** publish.",
    ].join("\n"));
    const snapshot = buildRoadmapData(root);
    const task = snapshot.tasks.find(({ id }) => id === "DS-E04-T01");
    assert.equal(task.prompt.intent, "resume");
    assert.ok(task.prompt.text.includes("Tarefa no playbook (fradelli/playbook): " + task.path));
    assert.match(task.prompt.text, /Repositório de execução: fradelli\/x/);
    assert.match(task.prompt.text, /Objetivo: Text\./);
    assert.match(task.prompt.text, /Próxima ação registrada: publish\./);
    assert.match(task.prompt.text, /Branch registrada: codex\/DS-E04-T01-publish/);
    assert.ok(task.prompt.text.includes(snapshot.generatedAt));
    assert.deepEqual(task.home.inProgress, { branch: "codex/DS-E04-T01-publish", nextAction: "publish." });
    assert.equal(task.acceptanceCriteria, null);
  });

  test("reads every project, its active blocks, and the standards", () => {
    const data = buildRoadmapData(root);

    assert.deepEqual(
      data.projects.map((project) => [project.id, project.name, project.prefix, project.total, project.epics]),
      [
        ["design-system", "Design system", "DS-", 1, 1],
        ["kaizen", "Kaizen", "KZ-", 1, 1],
      ],
    );
    assert.deepEqual(
      data.epics.map((epic) => [epic.id, epic.project, epic.status, epic.title]),
      [
        ["DS-E04", "design-system", "IN_PROGRESS", "Release"],
        ["KZ-E10", "kaizen", "READY", "Adopt"],
      ],
    );
    assert.deepEqual(
      data.active.map((block) => [block.project, block.task]),
      [
        ["design-system", "DS-E04-T01"],
        ["kaizen", null],
      ],
    );
    assert.ok(data.documents.some((document) => document.path === "standards/general/writing.md" && document.kind === "Standard"));
    assert.ok(data.documents.some((document) => document.path === "projects/kaizen/ACTIVE.md" && document.project === "kaizen"));
  });

  test("maps a legacy start condition once and keeps completion conditions separate", () => {
    write("projects/kaizen/epics/E10-adopt/T01-install.md", task("KZ-E10-T01", "[]", "external: [Owner approves]\n"));
    const current = () => buildRoadmapData(root).tasks.find(({ id }) => id === reviewCondition.taskId);
    assert.equal(current().canStart, false);
    assert.equal(current().startConditions[0].state, "unknown");
    write("projects/kaizen/operations.json", operations(reviewCondition));
    const mapped = current();
    assert.equal(mapped.canStart, true);
    assert.deepEqual(mapped.startConditions, []);
    assert.deepEqual(mapped.completionConditions, [reviewCondition]);
    assert.equal(mapped.completionConditionsMet, false);
    write("projects/kaizen/operations.json", operations({ ...reviewCondition, stage: "start", state: "resolved", evidence: ["docs/review.md"] }));
    assert.equal(current().canStart, true);
    assert.equal(current().startConditions.length, 1);
    write("projects/kaizen/operations.json", operations({ ...reviewCondition, state: "resolved" }));
    assert.throws(current, /projects\/kaizen\/operations.json: conditions\[0\]/);
  });

  test("carries the priority and orders tasks by it", () => {
    write(
      "projects/kaizen/README.md",
      [
        "# Kaizen roadmap",
        "",
        "| KZ-E10 | READY | [Adopt](epics/E10-adopt/README.md) | Outcome |",
        "| KZ-E10-T01 | READY | P2 | [Install](epics/E10-adopt/T01-install.md) | DS-E04-T01; Owner approves |",
        "| KZ-E10-T02 | READY | P0 | [Map](epics/E10-adopt/T02-map.md) | — |",
        "| KZ-E10-T03 | DONE | — | [Old](epics/E10-adopt/T03-old.md) | — |",
      ].join("\n"),
    );
    write("projects/kaizen/epics/E10-adopt/T02-map.md", task("KZ-E10-T02"));
    write("projects/kaizen/epics/E10-adopt/T03-old.md", task("KZ-E10-T03"));

    const data = buildRoadmapData(root);
    const ready = data.tasks.filter((item) => item.status === "READY");

    assert.deepEqual(data.priorityOrder, ["P0", "P1", "P2", "P3"]);
    assert.deepEqual(
      ready.map((item) => [item.id, item.priority]),
      [
        ["KZ-E10-T02", "P0"],
        ["KZ-E10-T01", "P2"],
      ],
    );
    assert.equal(data.tasks.find((item) => item.id === "KZ-E10-T03").priority, null);
    assert.equal(data.tasks.find((item) => item.id === "DS-E04-T01").priority, null);
  });

  test("builds the map from the tables and derives links from task dependencies", () => {
    write(
      "projects/kaizen/README.md",
      "# Kaizen roadmap\n\n| KZ-E01 | DONE | [Base](x) | Out |\n| KZ-E02 | READY | [Health](x) | Out |\n| KZ-E10 | READY | [Adopt](x) | Out |\n| KZ-E11 | READY | [Later](x) | Out |\n",
    );
    for (const epic of ["E01", "E02", "E11"]) write(`projects/kaizen/epics/${epic}-x/README.md`, `# KZ-${epic}\n`);
    write("projects/kaizen/epics/E01-x/T01-a.md", task("KZ-E01-T01"));
    write("projects/kaizen/epics/E02-x/T01-a.md", task("KZ-E02-T01"));
    write("projects/kaizen/epics/E11-x/T01-a.md", task("KZ-E11-T01", "[KZ-E01-T01, KZ-E10-T01]"));
    write(
      "projects/kaizen/OVERVIEW.md",
      "# O\n\n## Phases\n\n| Phase | Name | Milestone |\n| --- | --- | --- |\n| 1 | Base | A |\n| 2 | Use | B |\n| 3 | Later | C |\n\n## Map\n\n| Epic | Area | Phase | Kind |\n| --- | --- | --- | --- |\n| KZ-E01 | — | 1 | prerequisite |\n| KZ-E02 | — | 2 | prerequisite |\n| KZ-E10 | App | 2 | product |\n| KZ-E11 | App | 3 | product |\n\n## Next\n\n| KZ-E99 | App | 1 | product |\n",
    );

    const { map } = buildRoadmapData(root).projects.find((project) => project.id === "kaizen");

    assert.deepEqual(map.lanes, ["App"]);
    assert.deepEqual(map.phases.map((phase) => phase.name), ["Base", "Use", "Later"]);
    assert.deepEqual(map.stations.map((station) => [station.epic, station.phase]), [["KZ-E10", "2"], ["KZ-E11", "3"]]);
    assert.deepEqual(map.links, [
      { from: "DS-E04", to: "KZ-E10" },
      { from: "KZ-E01", to: "KZ-E11" },
      { from: "KZ-E10", to: "KZ-E11" },
    ]);
    // KZ-E01 moves to the phase that waits on it, KZ-E02 keeps its own, and DS-E04 is from another project.
    assert.deepEqual(map.prerequisites, [
      { epic: "KZ-E01", phase: "3" },
      { epic: "KZ-E02", phase: "2" },
      { epic: "DS-E04", phase: "2" },
    ]);
  });

  test("has no map without a Map table", () => {
    assert.ok(buildRoadmapData(root).projects.every((project) => project.map === null));
  });

  test("shows a task blocked by another project", () => {
    const kaizen = buildRoadmapData(root).tasks.find((item) => item.id === "KZ-E10-T01");

    assert.equal(kaizen.project, "kaizen");
    assert.equal(kaizen.repository, "fradelli/x");
    assert.equal(kaizen.path, "projects/kaizen/epics/E10-adopt/T01-install.md");
    assert.deepEqual(kaizen.external, ["Owner approves"]);
    assert.deepEqual(kaizen.crossProjectPending, ["DS-E04-T01"]);
    assert.equal(kaizen.waiting, true);
    assert.doesNotMatch(kaizen.markdown, /^---/);
  });

  test("reads this repository", () => {
    const data = buildRoadmapData(playbookRoot);
    const ids = new Set(data.tasks.map((item) => item.id));

    assert.ok(data.projects.length >= 4);
    assert.ok(data.tasks.every((item) => item.id.startsWith(data.projects.find((p) => p.id === item.project).prefix)));
    assert.ok(data.tasks.every((item) => item.dependsOn.every((id) => ids.has(id))));
    assert.ok(data.documents.some((document) => document.path.startsWith("standards/")));
    const { map } = data.projects.find((project) => project.id === "kaizen");
    assert.ok(map.links.some((link) => link.from === "DS-E04" && link.to === "KZ-E10"));
    assert.ok(map.prerequisites.some((item) => item.epic === "DS-E04"));
  });
});

test("indexes the available library without duplicating agents or removing project document routes", () => {
  const { documents } = buildRoadmapData(playbookRoot);
  const byPath = new Map(documents.map((document) => [document.path, document]));
  const contract = readFileSync(join(playbookRoot, "docs/agents/delivery-pipeline.md"), "utf8").replaceAll("\r\n", "\n");
  const available = readCatalog(contract).filter((entry) => entry.state === "available").map((entry) => entry.skill).sort();
  const skills = documents.filter((document) => document.section === "Skills");
  assert.deepEqual(skills.map(({ title }) => title).sort(), available);
  for (const { path, title, description, group, prompt, markdown } of skills) {
    assert.equal(path, "docs/agents/workflows/" + title + ".md");
    assert.ok(description && markdown && group);
    assert.match(prompt, /<[^>]+>/);
    assert.ok(prompt.includes(title) && prompt.includes(path));
  }

  const agents = documents.filter((document) => document.section === "Agents");
  assert.deepEqual(agents.map(({ title }) => title), ["Fradelli"]);
  assert.deepEqual(agents[0].usage.map(({ client }) => client), ["Codex", "Claude Code"]);
  for (const { path } of agents[0].usage) assert.ok(byPath.has(path));
  assert.match(byPath.get(".codex/agents/fradelli.toml").markdown, /developer_instructions/);

  assert.equal(byPath.get("templates/EPIC-TEMPLATE.md").title, "Epic template");
  assert.equal(byPath.get("templates/TASK-TEMPLATE.md").title, "Task template");
  for (const path of ["projects/playbook/README.md", "projects/playbook/ACTIVE.md", "projects/kaizen/OVERVIEW.md"]) {
    assert.equal(byPath.get(path).section, null);
  }
});

describe("viewer Markdown parser", () => {
  test("keeps document HTML as text and reads links, code, and headings", () => {
    const { blocks, headings } = parse("## Title\n\n<script>x</script> [a](b.md) `c`");

    assert.deepEqual(headings, [{ id: "title", level: 2, text: "Title" }]);
    assert.deepEqual(blocks[1], {
      type: "paragraph",
      content: [
        { type: "text", text: "<script>x</script> " },
        { type: "link", href: "b.md", children: [{ type: "text", text: "a" }] },
        { type: "text", text: " " },
        { type: "code", text: "c" },
      ],
    });
  });

  test("reads checklists, nested lists, and tables", () => {
    const { blocks } = parse("- [x] Done\n- [ ] Open\n  - Inside\n\n| A | B |\n| --- | --- |\n| 1 | **2** |");

    assert.equal(blocks[0].type, "list");
    assert.deepEqual(blocks[0].items.map((item) => item.check), [true, false]);
    assert.deepEqual(blocks[0].items[1].children.items[0].content, [{ type: "text", text: "Inside" }]);
    assert.deepEqual(blocks[1], {
      type: "table",
      head: [[{ type: "text", text: "A" }], [{ type: "text", text: "B" }]],
      rows: [[[{ type: "text", text: "1" }], [{ type: "strong", children: [{ type: "text", text: "2" }] }]]],
    });
  });

  test("keeps a link inside code as code, and code inside a link", () => {
    assert.deepEqual(parseInline("`[a](b)`"), [{ type: "code", text: "[a](b)" }]);
    assert.deepEqual(parseInline("[`a`](b)"), [{ type: "link", href: "b", children: [{ type: "code", text: "a" }] }]);
  });
});
