// Validates the roadmap rules in CLAUDE.md (section "Validation") for every project.
// Usage: node scripts/roadmap-check.mjs [repository root]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brokenLinks } from "./markdown-links.mjs";
import { checkProfiles } from "./project-profiles.mjs";
import { checkBusinessRules } from "./business-rules-check.mjs";
import { mapProblems, parseMapTables } from "./roadmap-map.mjs";

import { isDependencySatisfied, priorityOrder } from "./roadmap-task-state.mjs";

import { readOperations } from "./read-roadmap-operations.mjs";

export const PROJECT_PREFIXES = {
  "design-system": "DS-",
  kaizen: "KZ-",
  suna: "SU-",
  playbook: "PB-",
  portfolio: "PF-",
};

export const REQUIRED_SECTIONS = [
  "Objective",
  "Inputs",
  "Deliverables",
  "Subtasks",
  "Validation",
  "Acceptance criteria",
  "Result",
];

// Optional task sections allowed by standards/general/writing.md.
export const OPTIONAL_SECTIONS = [
  "Context",
  "Decisions",
  "Authorization",
  "Expected behavior",
  "Out of scope",
  "Risks",
  "Rollback",
];

// Writing rules checked on open tasks; ids are the keys used in scripts/writing-baseline.json.
export const WRITING_RULES = {
  "acceptance-criteria": "has no acceptance criteria checkbox",
  "optional-sections": "has a section outside the allowed list",
  placeholder: 'has a "Not recorded in the original version" placeholder',
};

const STATES = new Set(["PLANNED", "READY", "IN_PROGRESS", "BLOCKED", "DONE", "CANCELLED"]);
const FINAL_STATES = new Set(["DONE", "CANCELLED"]);
// Priority levels from CLAUDE.md, section "Priority"; the index of each level is its rank (P0 first).
export const PRIORITIES = priorityOrder;
const NO_PRIORITY = "—";
const TASK_ID = /^[A-Z]{2}-E\d{2}-T\d{2}$/;
const EPIC_ID = /^[A-Z]{2}-E\d{2}$/;
// Folders whose Markdown links are checked. `docs/` holds legacy documents until PB-E00-T03.
const LINKED_FOLDERS = ["projects", "standards", "templates", "brands"];
const ROOT_DOCUMENTS = ["README.md", "CLAUDE.md", "AGENTS.md"];

function markdownFiles(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return path.endsWith(".md") ? [path] : [];
  });
}

const normalize = (text) => text.replace(/\s+/g, " ").trim();
// A table cell may hold a plain ID or a Markdown link whose text is the ID.
const cellText = (cell) => normalize(cell ?? "").replace(/^\[([^\]]+)\]\([^)]*\)$/, "$1");
const tableCells = (line) => line.split("|").slice(1, -1);

function parseList(value) {
  const inner = value?.match(/^\[(.*)\]$/s)?.[1];
  if (inner === undefined) return null;
  return inner
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseFrontmatter(text) {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)?.[1];
  if (block === undefined) return null;
  const fields = {};
  // Values may wrap onto indented continuation lines (Prettier does this for long lists).
  for (const entry of block.split(/\r?\n(?=\S)/)) {
    const match = entry.match(/^([a-z_]+):\s*([\s\S]*)$/);
    if (match) fields[match[1]] = normalize(match[2]);
  }
  return fields;
}

function readTables(text) {
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith("|"))
    .map(tableCells)
    .filter((cells) => cells.length >= 3 && !/^\s*-+\s*$/.test(cells[0]));
}

// ACTIVE.md lists one block of fields per active task, before the first "## " heading.
function readActive(text) {
  const body = text.replace(/\r/g, "").split(/^## /m)[0];
  return body
    .split(/^(?=- \*\*Task:\*\* )/m)
    .slice(1)
    .map((block) => {
      const field = (name) => block.match(new RegExp(`^- \\*\\*${name}:\\*\\* (.*)$`, "m"))?.[1]?.trim();
      const task = field("Task");
      return {
        task: task?.match(/\b([A-Z]{2}-E\d{2}-T\d{2})\b/)?.[1] ?? null,
        noTask: task === "No task selected",
        status: field("Status"),
        branch: field("Branch"),
      };
    });
}

export function writingRulesBroken(text) {
  const body = text.replace(/\r/g, "");
  const rules = [];
  const criteria = body.split(/^## Acceptance criteria$/m)[1]?.split(/^## /m)[0] ?? "";
  if (!/^\s*[-*] \[[ x]\] \S/m.test(criteria)) rules.push("acceptance-criteria");
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  if (headings.some((heading) => !REQUIRED_SECTIONS.includes(heading) && !OPTIONAL_SECTIONS.includes(heading))) {
    rules.push("optional-sections");
  }
  if (/Not recorded in the original version/.test(body)) rules.push("placeholder");
  return rules;
}

function findCycles(dependencies) {
  const cycles = [];
  const state = new Map();
  const stack = [];
  const visit = (id) => {
    state.set(id, "visiting");
    stack.push(id);
    for (const next of dependencies.get(id) ?? []) {
      if (!dependencies.has(next)) continue;
      if (state.get(next) === "visiting") cycles.push([...stack.slice(stack.indexOf(next)), next].join(" -> "));
      else if (!state.has(next)) visit(next);
    }
    stack.pop();
    state.set(id, "done");
  };
  for (const id of dependencies.keys()) if (!state.has(id)) visit(id);
  return cycles;
}

export function checkRoadmap(root) {
  const errors = [];
  const at = (path) => relative(root, path).replaceAll("\\", "/");

  // Relative links.
  const linked = [
    ...ROOT_DOCUMENTS.map((name) => join(root, name)).filter(existsSync),
    ...LINKED_FOLDERS.flatMap((folder) => markdownFiles(join(root, folder))),
  ];
  for (const file of linked) {
    for (const target of brokenLinks(file)) errors.push(`${at(file)}: broken link ${target}`);
  }

  // Business rules: format of each projects/<project>/business-rules/ folder and rule anchors.
  errors.push(...checkBusinessRules(root, PROJECT_PREFIXES, linked));

  // Project profiles and brands, which the project pages of the viewer show.
  errors.push(...checkProfiles(root, Object.keys(PROJECT_PREFIXES)));

  // Project indexes.
  const index = new Map(); // task ID -> { project, status, priority, dependsOn }
  const epicIndex = new Map(); // epic ID -> { project, status }
  for (const [project, prefix] of Object.entries(PROJECT_PREFIXES)) {
    const path = join(root, "projects", project, "README.md");
    if (!existsSync(path)) continue;
    for (const cells of readTables(readFileSync(path, "utf8"))) {
      const id = cellText(cells[0]);
      const status = normalize(cells[1]);
      if (!TASK_ID.test(id) && !EPIC_ID.test(id)) continue;
      if (!id.startsWith(prefix)) errors.push(`${at(path)}: ${id} does not use the ${prefix} prefix`);
      if (!STATES.has(status)) errors.push(`${at(path)}: ${id} has an unknown status ${status}`);
      if (EPIC_ID.test(id)) {
        if (epicIndex.has(id)) errors.push(`${at(path)}: ${id} is listed twice`);
        epicIndex.set(id, { project, status });
        continue;
      }
      if (index.has(id)) errors.push(`${at(path)}: ${id} is listed twice`);
      // Tasks table: ID | Status | Priority | Task | Depends on.
      const hasPriority = cells.length >= 5;
      const priority = hasPriority ? normalize(cells[2]) : null;
      if (!hasPriority) errors.push(`${at(path)}: ${id} has no Priority column`);
      else if (FINAL_STATES.has(status)) {
        if (priority !== NO_PRIORITY) errors.push(`${at(path)}: ${id} is ${status}, so its priority must be ${NO_PRIORITY}, not ${priority}`);
      } else if (!priority || priority === NO_PRIORITY) errors.push(`${at(path)}: ${id} is ${status} and has no priority`);
      else if (!PRIORITIES.includes(priority)) errors.push(`${at(path)}: ${id} has an unknown priority ${priority}`);
      index.set(id, { project, status, priority, dependsOn: normalize(cells[hasPriority ? 4 : 3]) });
    }
  }

  // Project maps: the Phases and Map tables of OVERVIEW.md, when the project has them.
  for (const project of Object.keys(PROJECT_PREFIXES)) {
    const path = join(root, "projects", project, "OVERVIEW.md");
    const tables = existsSync(path) ? parseMapTables(readFileSync(path, "utf8")) : null;
    if (!tables) continue;
    const epicIds = new Set([...epicIndex].filter(([, epic]) => epic.project === project).map(([id]) => id));
    for (const problem of mapProblems(tables, epicIds)) errors.push(`${at(path)}: ${problem}`);
  }

  // Task files.
  const tasks = new Map(); // ID -> { project, file, depends }
  const writingViolations = new Map(); // open task ID -> { file, rules }
  for (const [project, prefix] of Object.entries(PROJECT_PREFIXES)) {
    const epicsDirectory = join(root, "projects", project, "epics");
    for (const file of markdownFiles(epicsDirectory).filter((path) => /^T\d{2}-/.test(basename(path)))) {
      const text = readFileSync(file, "utf8");
      const fields = parseFrontmatter(text);
      if (!fields) {
        errors.push(`${at(file)}: missing frontmatter`);
        continue;
      }
      const id = fields.id;
      if (!id || !TASK_ID.test(id)) {
        errors.push(`${at(file)}: invalid id ${id ?? "(missing)"}`);
        continue;
      }
      if (tasks.has(id)) errors.push(`${at(file)}: duplicate id ${id}, also in ${at(tasks.get(id).file)}`);
      if (!id.startsWith(prefix)) errors.push(`${at(file)}: ${id} does not use the ${prefix} prefix`);
      if (fields.project !== project) errors.push(`${at(file)}: project is ${fields.project ?? "(missing)"}, expected ${project}`);
      if (!fields.repository) errors.push(`${at(file)}: missing repository`);
      const epicFolder = basename(dirname(file)).match(/^(E\d{2})-/)?.[1];
      if (fields.epic !== `${prefix}${epicFolder}` || !id.startsWith(`${fields.epic}-`)) {
        errors.push(`${at(file)}: epic ${fields.epic ?? "(missing)"} does not match the folder or the id`);
      }
      if (!id.endsWith(basename(file).slice(0, 3))) errors.push(`${at(file)}: file name does not match ${id}`);

      const depends = parseList(fields.depends_on ?? "[]");
      const external = fields.external === undefined ? [] : parseList(fields.external);
      if (depends === null) errors.push(`${at(file)}: depends_on is not a list`);
      if (external === null) errors.push(`${at(file)}: external is not a list`);
      tasks.set(id, { id, project, file, depends: depends ?? [], external: (external ?? []).map((entry) => entry.replace(/^["']|["']$/g, "")) });

      let previous = -1;
      for (const section of REQUIRED_SECTIONS) {
        const position = text.search(new RegExp(`\\r?\\n## ${section}\\r?\\n`));
        if (position < 0) errors.push(`${at(file)}: missing section ${section}`);
        else if (position < previous) errors.push(`${at(file)}: section ${section} is out of order`);
        if (position >= 0) previous = position;
      }

      const row = index.get(id);
      if (row && !FINAL_STATES.has(row.status)) {
        const rules = writingRulesBroken(text);
        if (rules.length > 0) writingViolations.set(id, { file, rules });
      }

      const expected = [...(depends ?? []), ...(external ?? [])].join(", ") || "—";
      if (!row) errors.push(`${at(file)}: ${id} is missing from projects/${project}/README.md`);
      else if (row.dependsOn !== expected) {
        errors.push(`${at(file)}: index dependencies "${row.dependsOn}" differ from frontmatter "${expected}"`);
      }

      const epicReadme = join(dirname(file), "README.md");
      if (!existsSync(epicReadme)) errors.push(`${at(file)}: epic folder has no README.md`);
      else {
        const orderRow = readTables(readFileSync(epicReadme, "utf8")).find((cells) => cellText(cells[0]) === id);
        if (!orderRow) errors.push(`${at(epicReadme)}: ${id} is missing from the Order table`);
        else if (normalize(orderRow[1]) !== expected) {
          errors.push(`${at(epicReadme)}: ${id} dependencies "${normalize(orderRow[1])}" differ from frontmatter "${expected}"`);
        }
      }
    }
  }

  for (const [id, row] of index) {
    if (!tasks.has(id)) errors.push(`projects/${row.project}/README.md: ${id} has no task file`);
  }

  // Writing rules: open tasks follow standards/general/writing.md, except known debt in the baseline.
  for (const project of Object.keys(PROJECT_PREFIXES)) {
    try {
      readOperations(root, project, [...tasks.values()].filter((task) => task.project === project));
    } catch (error) {
      errors.push(error.message);
    }
  }

  const baselinePath = join(root, "scripts", "writing-baseline.json");
  const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {};
  for (const [id, { file, rules }] of writingViolations) {
    for (const rule of rules) {
      if (!baseline[id]?.includes(rule)) errors.push(`${at(file)}: open task ${WRITING_RULES[rule]} (standards/general/writing.md)`);
    }
  }
  for (const [id, rules] of Object.entries(baseline)) {
    for (const rule of rules) {
      if (!writingViolations.get(id)?.rules.includes(rule)) {
        errors.push(`scripts/writing-baseline.json: remove "${rule}" from ${id}; the task no longer breaks it or is no longer open`);
      }
    }
  }

  // Dependencies, cycles, priorities, and READY tasks. An open task never waits on an open task of a lower priority.
  const allIds = new Set([...tasks.keys(), ...index.keys()]);
  const rank = (row) => (row && !FINAL_STATES.has(row.status) ? PRIORITIES.indexOf(row.priority) : -1);
  const dependencyGraph = new Map();
  for (const [id, task] of tasks) {
    dependencyGraph.set(id, task.depends);
    const own = index.get(id);
    for (const dependency of task.depends) {
      if (!allIds.has(dependency)) errors.push(`${at(task.file)}: unknown dependency ${dependency}`);
      const other = index.get(dependency);
      if (rank(own) >= 0 && rank(other) > rank(own)) {
        errors.push(`${at(task.file)}: ${id} is ${own.priority} but depends on ${dependency}, which is ${other.priority}`);
      }
    }
    if (index.get(id)?.status === "READY") {
      for (const dependency of task.depends) {
        const status = index.get(dependency)?.status;
        if (status && !isDependencySatisfied(status)) errors.push(`${at(task.file)}: ${id} is READY but ${dependency} is ${status}`);
      }
    }
  }
  for (const cycle of findCycles(dependencyGraph)) errors.push(`dependency cycle: ${cycle}`);

  // Every IN_PROGRESS task is listed in ACTIVE.md with the index status.
  for (const project of Object.keys(PROJECT_PREFIXES)) {
    const inProgress = [...index].filter(([, row]) => row.project === project && row.status === "IN_PROGRESS").map(([id]) => id);
    const activePath = join(root, "projects", project, "ACTIVE.md");
    if (!existsSync(join(root, "projects", project, "README.md"))) continue;
    if (!existsSync(activePath)) {
      errors.push(`projects/${project}/ACTIVE.md: missing`);
      continue;
    }
    const entries = readActive(readFileSync(activePath, "utf8"));
    if (entries.length === 0) {
      errors.push(`projects/${project}/ACTIVE.md: Task must name a task ID or say "No task selected"`);
      continue;
    }
    if (entries.some((entry) => entry.noTask)) {
      if (entries.length > 1) errors.push(`projects/${project}/ACTIVE.md: "No task selected" must be the only Task entry`);
      if (inProgress.length > 0) errors.push(`projects/${project}/ACTIVE.md: says no task selected, but ${inProgress.join(", ")} is IN_PROGRESS`);
      continue;
    }
    const listed = new Set();
    for (const entry of entries) {
      if (!entry.task) {
        errors.push(`projects/${project}/ACTIVE.md: Task must name a task ID or say "No task selected"`);
        continue;
      }
      if (listed.has(entry.task)) errors.push(`projects/${project}/ACTIVE.md: ${entry.task} is listed twice`);
      listed.add(entry.task);
      const row = index.get(entry.task);
      if (!row) errors.push(`projects/${project}/ACTIVE.md: ${entry.task} is not in the index`);
      else if (row.status !== entry.status) {
        errors.push(`projects/${project}/ACTIVE.md: ${entry.task} is ${entry.status} here and ${row.status} in the index`);
      }
      if (entries.length > 1 && !entry.branch) {
        errors.push(`projects/${project}/ACTIVE.md: ${entry.task} needs a Branch when more than one task is active`);
      }
    }
    for (const id of inProgress) {
      if (!listed.has(id)) errors.push(`projects/${project}/ACTIVE.md: ${id} is IN_PROGRESS but not listed`);
    }
  }

  return { errors, taskCount: tasks.size };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
  const { errors, taskCount } = checkRoadmap(root);
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    console.error(`\nroadmap:check failed with ${errors.length} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`roadmap:check passed: ${taskCount} tasks.`);
  }
}
