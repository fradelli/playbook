import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, test } from "node:test";

import { checkRoadmap, parseFrontmatter } from "./roadmap-check.mjs";

const SECTIONS = ["Objective", "Inputs", "Deliverables", "Subtasks", "Validation", "Acceptance criteria", "Result"];

function task({ id, epic, depends = [], external, sections = SECTIONS, project = "playbook" }) {
  const lines = ["---", `id: ${id}`, `epic: ${epic}`, `project: ${project}`, "repository: fradelli/playbook", `depends_on: [${depends.join(", ")}]`];
  if (external) lines.push(`external: [${external.join(", ")}]`);
  lines.push("---", "", `# ${id}`, "");
  for (const section of sections) {
    lines.push(`## ${section}`, "", section === "Acceptance criteria" ? "- [ ] Observable result." : "Text.", "");
  }
  return lines.join("\n");
}

// A valid playbook project: PB-E00-T01 (DONE) <- PB-E00-T02 (IN_PROGRESS, also waits on an external condition).
function validFiles() {
  return {
    "README.md": "# Root\n\n[Rules](CLAUDE.md)\n",
    "CLAUDE.md": "# Rules\n\nA path in code is not a link: `[x](missing.md)`.\n",
    "docs/guide.md": "# Guide\n\n[Rules](../CLAUDE.md)\n",
    "projects/playbook/README.md": [
      "# Playbook roadmap",
      "",
      "| ID | Status | Epic | Outcome |",
      "| --- | --- | --- | --- |",
      "| PB-E00 | IN_PROGRESS | [Foundation](epics/E00-foundation/README.md) | Outcome |",
      "",
      "| ID | Status | Priority | Task | Depends on |",
      "| --- | --- | --- | --- | --- |",
      "| PB-E00-T01 | DONE | — | [First](epics/E00-foundation/T01-first.md) | — |",
      "| PB-E00-T02 | IN_PROGRESS | P1 | [Second](epics/E00-foundation/T02-second.md) | PB-E00-T01, Owner approves |",
      "",
    ].join("\n"),
    "projects/playbook/ACTIVE.md": "# Active task\n\n- **Task:** [PB-E00-T02](epics/E00-foundation/T02-second.md) — Second\n- **Status:** IN_PROGRESS\n",
    "projects/playbook/epics/E00-foundation/README.md": [
      "# PB-E00 — Foundation",
      "",
      "| Task | Depends on | Outcome |",
      "| --- | --- | --- |",
      "| [PB-E00-T01](T01-first.md) | — | One |",
      "| PB-E00-T02 | PB-E00-T01, Owner approves | Two |",
      "",
    ].join("\n"),
    "projects/playbook/epics/E00-foundation/T01-first.md": task({ id: "PB-E00-T01", epic: "PB-E00" }),
    "projects/playbook/epics/E00-foundation/T02-second.md": task({
      id: "PB-E00-T02",
      epic: "PB-E00",
      depends: ["PB-E00-T01"],
      external: ["Owner approves"],
    }),
  };
}

let root;

function write(files) {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
}

function edit(path, from, to) {
  const full = join(root, path);
  const text = readFileSync(full, "utf8");
  assert.ok(text.includes(from), `fixture ${path} does not contain ${from}`);
  writeFileSync(full, text.replace(from, to));
}

const errorsOf = () => checkRoadmap(root).errors;
const expectError = (pattern) => {
  const errors = errorsOf();
  assert.ok(errors.some((error) => pattern.test(error)), `expected ${pattern}, got:\n${errors.join("\n") || "(no errors)"}`);
};

const T01 = "projects/playbook/epics/E00-foundation/T01-first.md";
const T02 = "projects/playbook/epics/E00-foundation/T02-second.md";
const INDEX = "projects/playbook/README.md";
const EPIC = "projects/playbook/epics/E00-foundation/README.md";
const ACTIVE = "projects/playbook/ACTIVE.md";

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "roadmap-check-"));
  write(validFiles());
});

afterEach(() => rmSync(root, { recursive: true, force: true }));

describe("valid roadmap", () => {
  test("has no errors", () => {
    assert.deepEqual(errorsOf(), []);
    assert.equal(checkRoadmap(root).taskCount, 2);
  });

  test("reads lists wrapped onto the next line", () => {
    const fields = parseFrontmatter("---\nid: X\ndepends_on:\n  [A, B]\n---\n");
    assert.equal(fields.depends_on, "[A, B]");
  });
});

describe("IDs", () => {
  test("rejects a task without the project prefix", () => {
    edit(T01, "id: PB-E00-T01", "id: DS-E00-T01");
    expectError(/does not use the PB- prefix/);
  });

  test("rejects a project value that does not match the folder", () => {
    edit(T01, "project: playbook", "project: kaizen");
    expectError(/project is kaizen, expected playbook/);
  });

  test("rejects duplicate IDs", () => {
    write({ "projects/playbook/epics/E00-foundation/T03-copy.md": task({ id: "PB-E00-T01", epic: "PB-E00" }) });
    expectError(/duplicate id PB-E00-T01/);
  });

  test("rejects an epic that does not match the folder", () => {
    edit(T01, "epic: PB-E00", "epic: PB-E01");
    expectError(/epic PB-E01 does not match/);
  });
});

describe("dependencies", () => {
  test("rejects an unknown dependency", () => {
    edit(T02, "depends_on: [PB-E00-T01]", "depends_on: [PB-E00-T01, PB-E09-T09]");
    expectError(/unknown dependency PB-E09-T09/);
  });

  test("rejects a cycle", () => {
    edit(T01, "depends_on: []", "depends_on: [PB-E00-T02]");
    edit(INDEX, "| PB-E00-T01 | DONE | — | [First](epics/E00-foundation/T01-first.md) | — |", "| PB-E00-T01 | DONE | — | [First](epics/E00-foundation/T01-first.md) | PB-E00-T02 |");
    edit(EPIC, "| [PB-E00-T01](T01-first.md) | — | One |", "| [PB-E00-T01](T01-first.md) | PB-E00-T02 | One |");
    expectError(/dependency cycle: PB-E00-T0\d -> PB-E00-T0\d -> PB-E00-T0\d/);
  });

  test("rejects index dependencies that differ from the frontmatter", () => {
    edit(INDEX, "PB-E00-T01, Owner approves |", "PB-E00-T01 |");
    expectError(/index dependencies "PB-E00-T01" differ/);
  });

  test("rejects epic order dependencies that differ from the frontmatter", () => {
    edit(EPIC, "| PB-E00-T02 | PB-E00-T01, Owner approves | Two |", "| PB-E00-T02 | — | Two |");
    expectError(/PB-E00-T02 dependencies "—" differ/);
  });

  test("rejects a READY task with an open dependency", () => {
    edit(INDEX, "| PB-E00-T01 | DONE | — |", "| PB-E00-T01 | PLANNED | P1 |");
    edit(INDEX, "| PB-E00-T02 | IN_PROGRESS |", "| PB-E00-T02 | READY |");
    edit(ACTIVE, "- **Task:** [PB-E00-T02](epics/E00-foundation/T02-second.md) — Second\n- **Status:** IN_PROGRESS", "- **Task:** No task selected\n- **Status:** —");
    expectError(/PB-E00-T02 is READY but PB-E00-T01 is PLANNED/);
  });
});

describe("sections and files", () => {
  test("rejects a missing section", () => {
    write({ [T01]: task({ id: "PB-E00-T01", epic: "PB-E00", sections: SECTIONS.filter((s) => s !== "Validation") }) });
    expectError(/missing section Validation/);
  });

  test("rejects sections out of order", () => {
    write({ [T01]: task({ id: "PB-E00-T01", epic: "PB-E00", sections: ["Inputs", "Objective", ...SECTIONS.slice(2)] }) });
    expectError(/section Inputs is out of order|section Objective is out of order/);
  });

  test("rejects a task missing from the index", () => {
    write({ "projects/playbook/epics/E00-foundation/T03-third.md": task({ id: "PB-E00-T03", epic: "PB-E00" }) });
    expectError(/PB-E00-T03 is missing from projects\/playbook\/README.md/);
  });

  test("rejects an index row without a task file", () => {
    edit(INDEX, "| PB-E00-T01 | DONE |", "| PB-E00-T03 | PLANNED | P2 | x | — |\n| PB-E00-T01 | DONE |");
    expectError(/PB-E00-T03 has no task file/);
  });

  test("rejects an unknown status", () => {
    edit(INDEX, "| PB-E00-T01 | DONE |", "| PB-E00-T01 | FINISHED |");
    expectError(/unknown status FINISHED/);
  });

  test("rejects a broken relative link", () => {
    edit("README.md", "[Rules](CLAUDE.md)", "[Rules](MISSING.md)");
    expectError(/README.md: broken link MISSING.md/);
  });

  test("rejects a broken relative link in docs", () => {
    edit("docs/guide.md", "[Rules](../CLAUDE.md)", "[Rules](CLAUDE.md)");
    expectError(/docs\/guide.md: broken link CLAUDE.md/);
  });
});

describe("priority", () => {
  test("rejects an open task without a priority", () => {
    edit(INDEX, "| PB-E00-T02 | IN_PROGRESS | P1 |", "| PB-E00-T02 | IN_PROGRESS | — |");
    expectError(/PB-E00-T02 is IN_PROGRESS and has no priority/);
  });

  test("rejects an unknown priority", () => {
    edit(INDEX, "| PB-E00-T02 | IN_PROGRESS | P1 |", "| PB-E00-T02 | IN_PROGRESS | P4 |");
    expectError(/PB-E00-T02 has an unknown priority P4/);
  });

  test("rejects a priority on a finished task", () => {
    edit(INDEX, "| PB-E00-T01 | DONE | — |", "| PB-E00-T01 | DONE | P2 |");
    expectError(/PB-E00-T01 is DONE, so its priority must be —, not P2/);
  });

  test("rejects a tasks table without the Priority column", () => {
    edit(INDEX, "| PB-E00-T02 | IN_PROGRESS | P1 |", "| PB-E00-T02 | IN_PROGRESS |");
    expectError(/PB-E00-T02 has no Priority column/);
  });

  test("rejects an open task that depends on an open task of a lower priority", () => {
    edit(INDEX, "| PB-E00-T01 | DONE | — |", "| PB-E00-T01 | PLANNED | P2 |");
    expectError(/PB-E00-T02 is P1 but depends on PB-E00-T01, which is P2/);
  });

  test("accepts an open task that depends on an open task of a higher priority", () => {
    edit(INDEX, "| PB-E00-T01 | DONE | — |", "| PB-E00-T01 | IN_PROGRESS | P0 |");
    edit(ACTIVE, "- **Status:** IN_PROGRESS\n", "- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E00-T02-second`\n\n");
    write({ [ACTIVE]: readFileSync(join(root, ACTIVE), "utf8") + "- **Task:** PB-E00-T01\n- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E00-T01-first`\n" });
    assert.deepEqual(errorsOf(), []);
  });
});

describe("IN_PROGRESS and ACTIVE.md", () => {
  const T01_ACTIVE = "- **Task:** [PB-E00-T01](epics/E00-foundation/T01-first.md) — First\n- **Status:** IN_PROGRESS\n";
  const startT01 = () => edit(INDEX, "| PB-E00-T01 | DONE | — |", "| PB-E00-T01 | IN_PROGRESS | P1 |");

  test("accepts two IN_PROGRESS tasks listed in ACTIVE with their branches", () => {
    startT01();
    edit(ACTIVE, "- **Status:** IN_PROGRESS\n", "- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E00-T02-second`\n\n");
    write({ [ACTIVE]: readFileSync(join(root, ACTIVE), "utf8") + T01_ACTIVE + "- **Branch:** `claude/PB-E00-T01-first`\n" });
    assert.deepEqual(errorsOf(), []);
  });

  test("accepts four IN_PROGRESS tasks listed in ACTIVE with their branches", () => {
    startT01();
    const extra = ["T03", "T04"];
    for (const task_ of extra) {
      edit(INDEX, "| PB-E00-T02 | IN_PROGRESS |", `| PB-E00-${task_} | IN_PROGRESS | P1 | [X](epics/E00-foundation/${task_}-x.md) | — |\n| PB-E00-T02 | IN_PROGRESS |`);
      edit("projects/playbook/epics/E00-foundation/README.md", "| PB-E00-T02 |", `| PB-E00-${task_} | — | X |\n| PB-E00-T02 |`);
      write({ [`projects/playbook/epics/E00-foundation/${task_}-x.md`]: task({ id: `PB-E00-${task_}`, epic: "PB-E00" }) });
    }
    edit(ACTIVE, "- **Status:** IN_PROGRESS\n", "- **Status:** IN_PROGRESS\n- **Branch:** `claude/PB-E00-T02-second`\n\n");
    const blocks = ["T01", ...extra]
      .map((task) => `- **Task:** PB-E00-${task} — X\n- **Status:** IN_PROGRESS\n- **Branch:** \`claude/PB-E00-${task}-x\`\n\n`)
      .join("");
    write({ [ACTIVE]: readFileSync(join(root, ACTIVE), "utf8") + blocks });
    assert.deepEqual(errorsOf(), []);
  });

  test("rejects an IN_PROGRESS task missing from ACTIVE", () => {
    startT01();
    expectError(/PB-E00-T01 is IN_PROGRESS but not listed/);
  });

  test("rejects parallel tasks without a Branch", () => {
    startT01();
    write({ [ACTIVE]: readFileSync(join(root, ACTIVE), "utf8") + "\n" + T01_ACTIVE });
    expectError(/PB-E00-T02 needs a Branch when more than one task is active/);
  });

  test("rejects a task listed twice in ACTIVE", () => {
    const text = readFileSync(join(root, ACTIVE), "utf8");
    write({ [ACTIVE]: text + "\n" + text.split("\n\n")[1] });
    expectError(/PB-E00-T02 is listed twice/);
  });

  test("ignores Task fields below the first section heading", () => {
    write({ [ACTIVE]: readFileSync(join(root, ACTIVE), "utf8") + "\n## Resumption and parallel work\n\n" + T01_ACTIVE });
    assert.deepEqual(errorsOf(), []);
  });

  test("rejects an ACTIVE status that differs from the index", () => {
    edit(ACTIVE, "- **Status:** IN_PROGRESS", "- **Status:** DONE");
    expectError(/PB-E00-T02 is DONE here and IN_PROGRESS in the index/);
  });

  test("rejects 'No task selected' while a task is IN_PROGRESS", () => {
    edit(ACTIVE, "- **Task:** [PB-E00-T02](epics/E00-foundation/T02-second.md) — Second\n- **Status:** IN_PROGRESS", "- **Task:** No task selected\n- **Status:** —");
    expectError(/says no task selected, but PB-E00-T02 is IN_PROGRESS/);
  });
});

describe("writing rules on open tasks", () => {
  const withoutCriteria = (text) => text.replace("- [ ] Observable result.", "Text.");

  test("rejects an open task without acceptance criteria", () => {
    edit(T02, "- [ ] Observable result.", "Text.");
    expectError(/T02-second.md: open task has no acceptance criteria checkbox/);
  });

  test("rejects an open task with a section outside the allowed list", () => {
    edit(T02, "## Result", "## Known context\n\nText.\n\n## Result");
    expectError(/open task has a section outside the allowed list/);
  });

  test("accepts the allowed optional sections", () => {
    edit(T02, "## Result", "## Out of scope\n\nText.\n\n## Risks\n\nText.\n\n## Result");
    edit(T02, "## Inputs", "## Context\n\nText.\n\n## Inputs");
    assert.deepEqual(errorsOf(), []);
  });

  test("rejects a placeholder in an open task", () => {
    edit(T02, "## Result\n\nText.", "## Result\n\nNot recorded in the original version of this task.");
    expectError(/open task has a "Not recorded in the original version" placeholder/);
  });

  test("ignores writing rules on done tasks", () => {
    write({ [T01]: withoutCriteria(readFileSync(join(root, T01), "utf8")).replace("## Result", "## Known context\n\nNot recorded in the original version of this task.\n\n## Result") });
    assert.deepEqual(errorsOf(), []);
  });

  test("accepts known violations listed in the baseline", () => {
    edit(T02, "- [ ] Observable result.", "Text.");
    write({ "scripts/writing-baseline.json": JSON.stringify({ "PB-E00-T02": ["acceptance-criteria"] }) });
    assert.deepEqual(errorsOf(), []);
  });

  test("rejects a baseline entry that is no longer needed", () => {
    write({ "scripts/writing-baseline.json": JSON.stringify({ "PB-E00-T02": ["placeholder"] }) });
    expectError(/remove "placeholder" from PB-E00-T02/);
  });

  const OVERVIEW = "projects/playbook/OVERVIEW.md";
  const BY_AREA = "# Overview\n\n## Map by area\n\n| A | B | C |\n| --- | --- | --- |\n| x | y | z |\n";
  const overview = (...rows) =>
    `${BY_AREA}\n## Phases\n\n| Phase | Name | Milestone |\n| --- | --- | --- |\n| 1 | Base | Ready |\n\n## Map\n\n| Epic | Area | Phase | Kind |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`;

  test("accepts a valid map, and an overview without a map", () => {
    write({ [OVERVIEW]: overview("| PB-E00 | Core | 1 | product |") });
    assert.deepEqual(errorsOf(), []);
    write({ [OVERVIEW]: BY_AREA });
    assert.deepEqual(errorsOf(), []);
  });

  test("rejects a map that names a missing epic", () => {
    write({ [OVERVIEW]: overview("| PB-E00 | Core | 1 | product |", "| PB-E77 | Core | 1 | product |") });
    expectError(/OVERVIEW\.md: Map names PB-E77, which is not an epic/);
  });

  test("rejects a map that repeats an epic", () => {
    write({ [OVERVIEW]: overview("| PB-E00 | Core | 1 | product |", "| PB-E00 | Core | 1 | product |") });
    expectError(/Map lists PB-E00 twice/);
  });

  test("rejects a map with an unknown phase, an unknown kind, or no area", () => {
    write({ [OVERVIEW]: overview("| PB-E00 | Core | 9 | product |") });
    expectError(/Map puts PB-E00 in the unknown phase 9/);
    write({ [OVERVIEW]: overview("| PB-E00 | Core | 1 | other |") });
    expectError(/Map gives PB-E00 the unknown kind other/);
    write({ [OVERVIEW]: overview("| PB-E00 | — | 1 | product |") });
    expectError(/product epic PB-E00 no area/);
  });

  test("rejects a map that leaves an epic out", () => {
    write({ [OVERVIEW]: overview() });
    expectError(/Map does not place PB-E00/);
  });
});
