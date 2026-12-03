import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, test } from "node:test";
import { fileURLToPath } from "node:url";

import { schemaErrors } from "./json-schema.mjs";
import { TEMPLATE_SECTIONS, checkMap, checkRepository, checkSkills, checkFradelli, codexAgentErrors, readCatalog } from "./skill-check.mjs";

const PLAYBOOK = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTRACT = "docs/agents/delivery-pipeline.md";
const WORKFLOW = "docs/agents/workflows/start-task.md";
const CLAUDE = ".claude/skills/start-task/SKILL.md";
const CODEX = ".agents/skills/start-task/SKILL.md";
const MAP = "docs/agents/repository-map.json";

let root;

const path = (name) => join(root, name);

function write(files) {
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(path(name)), { recursive: true });
    writeFileSync(path(name), content);
  }
}

function edit(name, from, to) {
  const text = readFileSync(path(name), "utf8");
  assert.ok(text.includes(from), `${name} does not include ${from}`);
  writeFileSync(path(name), text.replace(from, to));
}

function entryPoint(skill, links = ["docs/agents/rules.md", `docs/agents/workflows/${skill}.md`]) {
  return [
    "---",
    `name: ${skill}`,
    "description: Opens a delivery with a known baseline.",
    "---",
    "",
    "# Entry point",
    "",
    ...links.map((link) => `Read [the document](../../../${link}).`),
    "",
  ].join("\n");
}

function catalog(...rows) {
  return ["# Contract", "", "## Skill catalog", "", "| Skill | Role | Owns | State | Task |", "| --- | --- | --- | --- | --- |", ...rows, "", "## Check", "", "Text.", ""].join("\n");
}

const START_ROW = "| `start-task` | Open a delivery | The baseline | available | PB-E05-T04 |";
const FINISH_ROW = "| `finish-task` | Close a delivery | The result | planned | PB-E05-T04 |";

function validFradelli() {
  return {
    ".claude/agents/fradelli.md": "---\nname: fradelli\ndescription: Orchestrate tasks.\nmodel: inherit\n---\n\nFollow the shared workflow.\n",
    ".codex/agents/fradelli.toml": 'name = "fradelli"\ndescription = "Orchestrate tasks."\ndeveloper_instructions = """Follow the shared workflow."""\n',
    ".claude/skills/fradelli/SKILL.md": "---\nname: fradelli\ndescription: Run the agent.\ncontext: fork\nagent: fradelli\nbackground: false\n---\nHandle $ARGUMENTS.\n",
    "docs/agents/workflows/fradelli.md": ["# Fradelli", "", ...TEMPLATE_SECTIONS.flatMap((section) => [`## ${section}`, "", "Text.", ""])].join("\n"),
  };
}

function validSkills() {
  return {
    ...validFradelli(),
    [CONTRACT]: catalog(START_ROW, FINISH_ROW),
    "docs/agents/rules.md": "# Rules\n",
    [WORKFLOW]: ["# Start a task", "", ...TEMPLATE_SECTIONS.flatMap((section) => [`## ${section}`, "", "Text.", ""])].join("\n"),
    [CLAUDE]: entryPoint("start-task"),
    [CODEX]: entryPoint("start-task"),
  };
}

function appMap() {
  return {
    repository: "fradelli/example-app",
    project: "kaizen",
    prefix: "KZ",
    kind: "app",
    baseBranch: "develop",
    install: "pnpm install --frozen-lockfile",
    gates: [
      { name: "lint", command: "pnpm lint", classes: ["feature", "fix"] },
      { name: "integration", command: "pnpm test:integration", classes: ["feature"], requires: ["PostgreSQL"] },
    ],
    changeTypes: [
      {
        name: "interface",
        paths: ["src/components/**"],
        rules: [{ path: "docs/ui.md", sections: ["UI"] }, { path: "fradelli/playbook: docs/engineering/code-semantics.md" }],
        skill: "build-interface",
      },
    ],
    changelog: { kind: "file", path: "CHANGELOG.md", classes: ["feature", "fix"] },
    humanReview: [{ paths: ["prisma/migrations/**"], reason: "Changes stored data" }],
    generated: [{ paths: ["src/generated/**"], command: "pnpm db:generate" }],
    neverRead: [".env", ".env.*"],
  };
}

function packageMap() {
  return { ...appMap(), repository: "fradelli/example-package", project: "design-system", prefix: "DS", kind: "package", changelog: { kind: "changeset", command: "npm run changeset", classes: ["feature"] } };
}

function apiMap() {
  return { ...appMap(), repository: "fradelli/example-api", project: "suna", prefix: "SU", kind: "api", changelog: { kind: "none" }, humanReview: [], generated: [] };
}

const expectError = (errors, pattern) => assert.ok(errors.some((error) => pattern.test(error)), `no error matches ${pattern}:\n${errors.join("\n")}`);
const expectSkillError = (pattern) => expectError(checkSkills(root).errors, pattern);

function mapErrors(map) {
  write({ "map.json": typeof map === "string" ? map : JSON.stringify(map) });
  return checkMap(PLAYBOOK, path("map.json"), "map.json").errors;
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "skill-check-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("skills", () => {
  beforeEach(() => write(validSkills()));

  test("accepts a catalog with a complete available skill and a planned one", () => {
    assert.deepEqual(checkSkills(root), { errors: [], available: ["start-task"] });
  });

  test("accepts files with Windows line endings", () => {
    for (const name of [CONTRACT, WORKFLOW, CLAUDE, CODEX]) write({ [name]: readFileSync(path(name), "utf8").replaceAll("\n", "\r\n") });
    assert.deepEqual(checkSkills(root).errors, []);
  });

  test("rejects a playbook without the contract or with an empty catalog", () => {
    write({ [CONTRACT]: "# Contract\n" });
    expectSkillError(/catalog is missing or empty/);
    rmSync(path(CONTRACT));
    expectSkillError(/delivery-pipeline\.md: missing/);
  });

  test("rejects a missing entry point of each agent", () => {
    for (const name of [CLAUDE, CODEX]) {
      rmSync(path(name));
      expectSkillError(new RegExp(`^${name.replaceAll(".", "\\.")}: missing entry point`));
      write(validSkills());
    }
  });

  test("rejects a missing workflow", () => {
    rmSync(path(WORKFLOW));
    expectSkillError(/start-task\.md: missing workflow/);
  });

  test("rejects an entry point that is planned or outside the catalog", () => {
    write({ ".claude/skills/finish-task/SKILL.md": entryPoint("finish-task"), ".agents/skills/other-skill/SKILL.md": entryPoint("other-skill") });
    expectSkillError(/^\.claude\/skills\/finish-task: the catalog does not mark it as available/);
    expectSkillError(/^\.agents\/skills\/other-skill: it is not in the catalog/);
  });

  test("rejects a workflow that is planned or outside the catalog", () => {
    write({ "docs/agents/workflows/finish-task.md": "# Finish\n", "docs/agents/workflows/other-skill.md": "# Other\n" });
    expectSkillError(/workflows\/finish-task\.md: the catalog does not mark it as available/);
    expectSkillError(/workflows\/other-skill\.md: it is not in the catalog/);
  });

  test("rejects each missing template section", () => {
    for (const section of TEMPLATE_SECTIONS) {
      edit(WORKFLOW, `## ${section}\n`, `### ${section}\n`);
      expectSkillError(new RegExp(`missing section ${section}$`));
      write(validSkills());
    }
  });

  test("rejects an unknown, repeated, empty, or misplaced section", () => {
    edit(WORKFLOW, "## Standards\n", "## Extra\n\nText.\n\n## Standards\n");
    expectSkillError(/section Extra is not in the template/);
    write(validSkills());
    edit(WORKFLOW, "## Standards\n", "## Role\n\nText.\n\n## Standards\n");
    expectSkillError(/section Role is repeated/);
    write(validSkills());
    edit(WORKFLOW, "## Output\n\nText.\n", "## Output\n");
    expectSkillError(/section Output is empty/);
    write(validSkills());
    edit(WORKFLOW, "## Role\n", "## Temporary\n");
    edit(WORKFLOW, "## Use when\n", "## Role\n");
    edit(WORKFLOW, "## Temporary\n", "## Use when\n");
    expectSkillError(/sections are out of order/);
  });

  test("does not read headings inside code blocks as sections", () => {
    edit(WORKFLOW, "## Output\n\nText.\n", "## Output\n\n```md\n## Example\n```\n\nText.\n");
    assert.deepEqual(checkSkills(root).errors, []);
  });

  test("rejects an entry point with wrong frontmatter", () => {
    edit(CLAUDE, "name: start-task", "name: begin-task");
    expectSkillError(/name is begin-task, expected start-task/);
    write(validSkills());
    edit(CODEX, "description: Opens a delivery with a known baseline.\n", "");
    expectSkillError(/missing description/);
    write({ [CODEX]: "# No frontmatter\n" });
    expectSkillError(/missing frontmatter/);
  });

  test("rejects entry points with different descriptions", () => {
    edit(CODEX, "known baseline", "baseline");
    expectSkillError(/start-task: the entry points have different descriptions/);
  });

  test("rejects an entry point that holds a procedure", () => {
    for (const procedure of ["## Steps\n", "1. Do this.\n"]) {
      edit(CLAUDE, "# Entry point\n", `# Entry point\n\n${procedure}`);
      expectSkillError(/holds a procedure/);
      write(validSkills());
    }
  });

  test("rejects an entry point that does not link to the rules or to its workflow", () => {
    write({ [CLAUDE]: entryPoint("start-task", ["docs/agents/rules.md"]), [CODEX]: entryPoint("start-task", [WORKFLOW]) });
    expectSkillError(/^\.claude.*does not link to docs\/agents\/workflows\/start-task\.md/);
    expectSkillError(/^\.agents.*does not link to docs\/agents\/rules\.md/);
  });

  test("rejects a broken link in the contract, in a workflow, and in an entry point", () => {
    for (const name of [CONTRACT, WORKFLOW, CLAUDE]) {
      writeFileSync(path(name), `${readFileSync(path(name), "utf8")}\n[Missing](missing.md)\n`);
      expectSkillError(new RegExp(`${name.replaceAll(".", "\\.")}: broken link missing\\.md`));
      write(validSkills());
    }
  });

  test("rejects local absolute paths, in code blocks too", () => {
    const paths = ["C:\\Users\\someone\\x", "d:/work/x", "/home/someone/x", "/Users/someone/x", "/c/Users/someone/x", "/mnt/c/Users/someone/x", "~/notes.md", "\\\\server\\share"];
    for (const local of paths) {
      for (const text of [`Read ${local}.`, `Read \`${local}\`.`, `\`\`\`sh\ncat ${local}\n\`\`\``]) {
        edit(WORKFLOW, "## Output\n\nText.\n", `## Output\n\n${text}\n`);
        expectSkillError(/local absolute path/);
        write(validSkills());
      }
    }
  });

  test("accepts addresses and repository paths", () => {
    const text = "See https://example.com/home/x, `docs/home/x.md`, `src/Users/x.ts`, `../home/x`, `origin/main`, `a:b`, `/update-roadmap`, and a \\| cell.";
    edit(WORKFLOW, "## Output\n\nText.\n", `## Output\n\n${text}\n`);
    assert.deepEqual(checkSkills(root).errors, []);
  });

  test("rejects the agent in the skill catalog", () => {
    write({ [CONTRACT]: catalog(START_ROW.replace("start-task", "fradelli")) });
    expectSkillError(/fradelli is not a verb and an object/);
  });

  test("rejects an invalid catalog", () => {
    const cases = [
      [catalog(START_ROW, START_ROW), /start-task is listed twice/],
      [catalog(START_ROW, FINISH_ROW.replace("The result", "The baseline")), /two skills own "The baseline"/],
      [catalog(START_ROW.replace("available", "done")), /unknown state done/],
      [catalog(START_ROW, FINISH_ROW.replace("finish-task", "finish")), /finish is not a verb and an object/],
      [catalog(START_ROW, FINISH_ROW.replace("PB-E05-T04", "soon")), /finish-task needs the task that delivers it/],
      [catalog(START_ROW, FINISH_ROW.replace("Close a delivery", "")), /finish-task needs a role/],
    ];
    for (const [text, pattern] of cases) {
      write({ [CONTRACT]: text });
      expectSkillError(pattern);
    }
  });
});

describe("native agent routing", () => {
  beforeEach(() => write(validSkills()));

  test("accepts native definitions and a Claude-only command adapter", () => {
    assert.deepEqual(checkFradelli(root, { requireAdapter: true, requireWorkflow: true }), []);
  });

  test("rejects each missing native definition even when the command exists", () => {
    for (const name of [".claude/agents/fradelli.md", ".codex/agents/fradelli.toml"]) {
      rmSync(path(name));
      expectSkillError(/missing native Fradelli agent/);
      write(validSkills());
    }
  });

  test("rejects a missing shared orchestrator workflow", () => {
    rmSync(path("docs/agents/workflows/fradelli.md"));
    expectSkillError(/fradelli.md: missing workflow/);
  });

  test("rejects a command that no longer delegates or drops its request", () => {
    const adapter = ".claude/skills/fradelli/SKILL.md";
    for (const [from, to, error] of [
      ["context: fork", "context: inline", /context must be fork/],
      ["agent: fradelli", "agent: Explore", /agent must be fradelli/],
      ["background: false", "background: true", /background must be false/],
      ["$ARGUMENTS", "nothing", /request arguments/],
    ]) {
      edit(adapter, from, to);
      expectSkillError(error);
      write(validSkills());
    }
    rmSync(path(adapter));
    expectSkillError(/missing Claude command adapter/);
  });

  test("rejects reintroducing the redundant Codex adapter", () => {
    write({ ".agents/skills/fradelli/SKILL.md": entryPoint("fradelli") });
    expectSkillError(/redundant Codex routing skill/);
  });

  test("rejects malformed or expanded Codex profiles", () => {
    const label = ".codex/agents/fradelli.toml";
    const good = validFradelli()[label];
    for (const [text, error] of [
      [good.replace('name = "fradelli"', 'name = "other"'), /name must be fradelli/],
      [good.replace('description = "Orchestrate tasks."', ''), /missing description/],
      [good.replace('Follow the shared workflow.', ''), /nonempty triple-quoted/],
      [good.replace('developer_instructions', 'instructions'), /developer_instructions/],
      [good + 'model = "other"\n', /developer_instructions/],
      [good + 'model = "other"\nignored = """Text"""\n', /developer_instructions/],
      [good.replace('Follow the shared workflow.', String.raw`Follow \wrong.`), /instruction escapes/],
      [good.replace('Orchestrate tasks.', String.raw`Orchestrate \/ tasks.`), /unsupported field/],
      ['model = "other"\n' + good, /unsupported field/],
      ['name = "fradelli"\n' + good, /repeated name/],
      [good.replace('"Orchestrate tasks."', '"Unclosed'), /unsupported field/],
    ]) expectError(codexAgentErrors(text, label), error);
  });

  test("checks Claude instructions, inherited model and relative links", () => {
    const label = ".claude/agents/fradelli.md";
    edit(label, "model: inherit", "model: other");
    expectSkillError(/model must inherit/);
    write(validSkills());
    edit(label, "model: inherit", "model: inherit\npermissionMode: bypassPermissions");
    expectSkillError(/unsupported permissionMode/);
    write(validSkills());
    edit(label, "Follow the shared workflow.", "");
    expectSkillError(/missing agent instructions/);
    write(validSkills());
    edit(label, "Follow the shared workflow.", "Read [missing](missing.md).");
    expectSkillError(/broken link/);
  });
});

describe("repository maps", () => {
  test("accepts a map of an app, of a package, and of an API", () => {
    for (const map of [appMap(), packageMap(), apiMap()]) assert.deepEqual(mapErrors(map), []);
  });

  test("accepts the example in the contract", () => {
    const example = readFileSync(join(PLAYBOOK, CONTRACT), "utf8").match(/```json\r?\n([\s\S]*?)```/)[1];
    assert.deepEqual(mapErrors(example), []);
  });

  test("rejects a missing file and invalid JSON", () => {
    expectError(checkMap(PLAYBOOK, path("none.json"), "none.json").errors, /none\.json: missing repository map/);
    expectError(mapErrors("{"), /invalid JSON/);
    expectError(mapErrors("[]"), /map must be an object/);
  });

  test("rejects each missing required field", () => {
    for (const field of ["repository", "project", "prefix", "kind", "baseBranch", "gates", "changeTypes", "changelog", "humanReview", "generated", "neverRead"]) {
      const map = appMap();
      delete map[field];
      expectError(mapErrors(map), new RegExp(`map needs ${field}$`));
    }
  });

  test("rejects invalid values", () => {
    const type = (change) => ({ ...appMap(), changeTypes: [{ ...appMap().changeTypes[0], ...change }] });
    const gate = (change) => ({ ...appMap(), gates: [{ ...appMap().gates[0], ...change }] });
    const cases = [
      [{ ...appMap(), status: "done" }, /unknown field status/],
      [{ ...appMap(), kind: "library" }, /map\.kind must be one of/],
      [{ ...appMap(), repository: "example" }, /map\.repository has an invalid value/],
      [{ ...appMap(), baseBranch: "" }, /map\.baseBranch is too short/],
      [{ ...appMap(), gates: [] }, /map\.gates needs at least 1/],
      [gate({ classes: ["chore"] }), /classes\[0\] must be one of/],
      [gate({ classes: ["fix", "fix"] }), /classes repeats an item/],
      [gate({ name: "Lint Check" }), /name has an invalid value/],
      [gate({ extra: true }), /unknown field extra/],
      [type({ rules: [] }), /rules needs at least 1/],
      [type({ paths: ["../other/**"] }), /paths\[0\] has an invalid value/],
      [type({ paths: ["/etc/x"] }), /paths\[0\] has an invalid value/],
      [type({ rules: [{ path: "fradelli/playbook: ../x.md" }] }), /path has an invalid value/],
      [type({ rules: [{ path: "fradelli/playbook: /x.md" }] }), /path has an invalid value/],
      [{ ...appMap(), changelog: { kind: "file", classes: ["fix"] } }, /changelog needs path/],
      [{ ...appMap(), changelog: { kind: "changeset", classes: ["fix"] } }, /changelog needs command/],
      [{ ...appMap(), changelog: { kind: "none", path: "CHANGELOG.md" } }, /path is not allowed here/],
    ];
    for (const [map, pattern] of cases) expectError(mapErrors(map), pattern);
  });

  test("rejects a local absolute path in any field", () => {
    expectError(mapErrors({ ...appMap(), install: "node C:\\tools\\install.js" }), /local absolute path/);
    expectError(mapErrors({ ...appMap(), install: "sh ~/install.sh" }), /local absolute path/);
    expectError(mapErrors({ ...appMap(), neverRead: ["C:/Users/someone/.env"] }), /neverRead\[0\] has an invalid value/);
  });

  test("rejects repeated names, a prefix of another project, and an unknown skill", () => {
    const { gates, changeTypes } = appMap();
    expectError(mapErrors({ ...appMap(), gates: [gates[0], { ...gates[1], name: "lint" }] }), /gate lint is repeated/);
    expectError(mapErrors({ ...appMap(), changeTypes: [changeTypes[0], { ...changeTypes[0], paths: ["x"] }] }), /change type interface is repeated/);
    expectError(mapErrors({ ...appMap(), prefix: "DS" }), /prefix DS does not belong to kaizen/);
    expectError(mapErrors({ ...appMap(), changeTypes: [{ ...changeTypes[0], skill: "build-anything" }] }), /build-anything, which is not in the catalog/);
  });
});

describe("repositories", () => {
  const SHARED = [".claude/skills/fradelli/SKILL.md", ".agents/skills/fradelli/SKILL.md"];
  const check = () => checkRepository(PLAYBOOK, root).errors;

  beforeEach(() =>
    write({
      [MAP]: JSON.stringify(appMap()),
      "docs/ui.md": "# UI\n",
      "CHANGELOG.md": "# Changelog\n",
      [SHARED[0]]: entryPoint("fradelli", []),
      [SHARED[1]]: entryPoint("fradelli", []),
      ".claude/skills/local-skill/SKILL.md": "Local.\n",
    }),
  );

  test("accepts native adapters without requiring a local playbook workflow", () => {
    for (const file of SHARED) rmSync(path(file));
    const native = validFradelli();
    delete native["docs/agents/workflows/fradelli.md"];
    write(native);
    assert.deepEqual(check(), []);
    rmSync(path(".codex/agents/fradelli.toml"));
    expectError(check(), /missing native Fradelli agent/);
  });

  test("reports legacy adapters without claiming native delegation", () => {
    assert.match(checkRepository(PLAYBOOK, root).warnings[0], /Legacy Fradelli/);
  });

  test("accepts a map with its documents and both entry points, next to local skills", () => {
    assert.deepEqual(check(), []);
  });

  test("rejects a missing map, entry point, rule document, or changelog", () => {
    for (const [name, pattern] of [
      [MAP, /missing repository map/],
      [SHARED[0], /^\.claude.*missing entry point/],
      [SHARED[1], /^\.agents.*missing entry point/],
      ["docs/ui.md", /docs\/ui\.md does not exist/],
      ["CHANGELOG.md", /CHANGELOG\.md does not exist/],
    ]) {
      const text = readFileSync(path(name), "utf8");
      rmSync(path(name));
      expectError(check(), pattern);
      write({ [name]: text });
    }
  });

  test("rejects an entry point with a procedure, a broken link, or a local absolute path", () => {
    for (const [line, pattern] of [
      ["## Steps", /holds a procedure/],
      ["[Missing](missing.md)", /broken link missing\.md/],
      ["Read C:/playbook/x.md", /local absolute path/],
    ]) {
      write({ [SHARED[0]]: `${entryPoint("fradelli", [])}${line}\n` });
      expectError(check(), pattern);
    }
  });
});

describe("schema validator", () => {
  test("rejects a schema keyword that it does not check", () => {
    assert.throws(() => schemaErrors({ properties: { a: { maxLength: 3 } } }, {}), /unsupported schema keyword maxLength/);
    assert.throws(() => schemaErrors({ $defs: { a: { oneOf: [] } } }, {}), /unsupported schema keyword oneOf/);
    assert.throws(() => schemaErrors({ type: "number" }, 1), /unsupported schema type number/);
    assert.throws(() => schemaErrors({ additionalProperties: {} }, {}), /unsupported additionalProperties/);
    assert.throws(() => schemaErrors({ $ref: "#/$defs/missing" }, {}), /unknown \$ref/);
  });

  test("applies then only when if matches", () => {
    const schema = { if: { properties: { kind: { const: "file" } } }, then: { required: ["path"] } };
    assert.deepEqual(schemaErrors(schema, { kind: "none" }), []);
    assert.deepEqual(schemaErrors(schema, { kind: "file" }), ["value needs path"]);
  });

  test("does not read inherited names as fields", () => {
    assert.deepEqual(schemaErrors({ required: ["toString"] }, {}), ["value needs toString"]);
    assert.deepEqual(schemaErrors({ additionalProperties: false, properties: {} }, { constructor: 1 }), ["value has the unknown field constructor"]);
  });
});

describe("this playbook", () => {
  test("its skills pass the check, with update-roadmap available", () => {
    const { errors, available } = checkSkills(PLAYBOOK);
    assert.deepEqual(errors, []);
    assert.ok(available.includes("update-roadmap"));
  });

  test("every stage skill is in the catalog, and no stage repeats a skill or an output", () => {
    const contract = readFileSync(join(PLAYBOOK, CONTRACT), "utf8").replaceAll("\r\n", "\n");
    const stages = contract
      .split(/^## Stages$/m)[1]
      .split(/^## /m)[0]
      .split("\n")
      .filter((line) => /^\| [^|]+ \| `/.test(line))
      .map((line) => line.split("|").map((cell) => cell.trim()));
    const skills = stages.map((cells) => cells[2].replaceAll("`", ""));
    const outputs = stages.map((cells) => cells[4]);
    const known = readCatalog(contract).map((entry) => entry.skill);
    assert.ok(stages.length > 0);
    assert.deepEqual(skills.filter((skill) => !known.includes(skill)), []);
    assert.equal(new Set(skills).size, skills.length);
    assert.equal(new Set(outputs).size, outputs.length);
  });

  test("the command fails with the errors and passes without them", () => {
    const run = (...args) => spawnSync(process.execPath, [join(PLAYBOOK, "scripts", "skill-check.mjs"), ...args], { encoding: "utf8" });
    write({ "good.json": JSON.stringify(appMap()), "bad.json": "{}" });
    assert.equal(run().status, 0);
    assert.equal(run(path("good.json")).status, 0);
    const bad = run(path("bad.json"));
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /skill:check failed with \d+ error/);
    assert.equal(run(path("none.json")).status, 1);
  });
});
