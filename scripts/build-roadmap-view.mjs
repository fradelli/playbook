// Builds the data of the local roadmap viewer (viewer/) from the files on disk.
// Sources: every projects/<project>/README.md (status), ACTIVE.md (active tasks), epics and tasks,
// plus the project profiles, the brands, and the Markdown documents in standards/ and at the repository root. All computation lives here;
// the page only draws. viewer/server.mjs calls buildRoadmapData on every change.
// Usage: node scripts/build-roadmap-view.mjs [repository root]   prints the data as JSON.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PROJECT_PREFIXES, parseFrontmatter } from "./roadmap-check.mjs";
import { byPriority, computeTaskState, priorityOrder } from "./roadmap-task-state.mjs";
import { attachOperations } from "./roadmap-operations.mjs";
import { buildTaskPrompt } from "./roadmap-task-prompt.mjs";
import { acceptanceCriteria, homeSections } from "./roadmap-home.mjs";
import { readOperations } from "./read-roadmap-operations.mjs";
import { readCatalog } from "./skill-check.mjs";
import { readBrands, readProfile } from "./project-profiles.mjs";
import { buildProjectMap, parseMapTables } from "./roadmap-map.mjs";

export const statusOrder = ["PLANNED", "READY", "IN_PROGRESS", "BLOCKED", "DONE", "CANCELLED"];
export { byPriority, computeTaskState, priorityOrder };
const TASK_ID = /^[A-Z]{2}-E\d{2}-T\d{2}$/;
const EPIC_ID = /^[A-Z]{2}-E\d{2}$/;
const documentRoots = ["README.md", "AGENTS.md", "CLAUDE.md", "standards", "templates", "brands"];
const catalogPath = "docs/agents/delivery-pipeline.md";
const workflowRoot = "docs/agents/workflows";
const rulesPath = "docs/agents/rules.md";
const agentPaths = [".claude/agents/fradelli.md", ".codex/agents/fradelli.toml"];
// Watch the parent directories so a newly added workflow can appear without restarting.
export const documentWatchRoots = [...documentRoots, "docs/agents", ".claude/agents", ".codex/agents"];

const toPosix = (path) => path.split(sep).join("/");

function walk(directory, predicate) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) return walk(path, predicate);
      return entry.isFile() && predicate(entry.name) ? [path] : [];
    });
}

function parseList(source) {
  return (source ?? "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((item) => item.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function stripFrontmatter(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

function firstHeading(markdown) {
  return markdown.match(/^# (.+?)\s*$/m)?.[1] ?? "";
}

const tableCells = (line) =>
  line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());

const linkText = (cell) => cell.match(/^\[(.+?)\]\(.*\)$/)?.[1] ?? cell;

export function parseStatusIndex(markdown) {
  const tasks = new Map();
  const epics = new Map();

  for (const line of markdown.split(/\r?\n/)) {
    const cells = tableCells(line);
    if (cells.length < 4 || !statusOrder.includes(cells[1])) continue;

    if (TASK_ID.test(cells[0])) {
      // Tasks table: ID | Status | Priority | Task | Depends on. A row without Priority still reads.
      const [priority, title, dependencyText] = cells.length >= 5 ? cells.slice(2, 5) : [null, ...cells.slice(2, 4)];
      tasks.set(cells[0], { status: cells[1], priority, title: linkText(title), dependencyText });
    } else if (EPIC_ID.test(cells[0])) {
      epics.set(cells[0], { status: cells[1], title: linkText(cells[2]), result: cells[3] });
    }
  }

  return { epics, tasks };
}

// ACTIVE.md lists one block of fields per active task, before the first "## " heading.
export function parseActive(markdown) {
  const head = markdown.replace(/\r/g, "").split(/^## /m)[0];
  return head
    .split(/^(?=- \*\*Task:\*\* )/m)
    .filter((block) => block.startsWith("- **Task:** "))
    .map((block) => {
      const field = (name) =>
        block.match(new RegExp(`^- \\*\\*${name}:\\*\\*\\s*(.*)$`, "m"))?.[1]?.trim() || null;
      const status = field("Status");
      const branch = field("Branch");
      return {
        branch: branch ? branch.replace(/^`|`$/g, "") : null,
        nextAction: field("Next action"),
        status: statusOrder.includes(status) ? status : null,
        task: field("Task")?.match(/\b([A-Z]{2}-E\d{2}-T\d{2})\b/)?.[1] ?? null,
      };
    });
}

// "P0" to "P3" from the index, or null for "—", a missing column, or an unknown value.
export const normalizePriority = (value) => (priorityOrder.includes(value) ? value : null);

function countByStatus(tasks) {
  return Object.fromEntries(statusOrder.map((status) => [status, tasks.filter((task) => task.status === status).length]));
}

function profileFields(repositoryRoot, project) {
  const { profile, error } = readProfile(repositoryRoot, project);
  return { profile, profileError: error };
}

function readProject(repositoryRoot, project, prefix) {
  const folder = `projects/${project}`;
  const read = (path) => readFileSync(resolve(repositoryRoot, path), "utf8");
  const readmeText = existsSync(resolve(repositoryRoot, `${folder}/README.md`)) ? read(`${folder}/README.md`) : "";
  const activeText = existsSync(resolve(repositoryRoot, `${folder}/ACTIVE.md`)) ? read(`${folder}/ACTIVE.md`) : "";
  const overviewText = existsSync(resolve(repositoryRoot, `${folder}/OVERVIEW.md`)) ? read(`${folder}/OVERVIEW.md`) : "";
  const index = parseStatusIndex(readmeText);
  const epicDirectory = resolve(repositoryRoot, folder, "epics");
  const epics = [];
  const tasks = [];

  const epicFolders = existsSync(epicDirectory)
    ? readdirSync(epicDirectory, { withFileTypes: true }).filter((entry) => entry.isDirectory())
    : [];

  for (const entry of epicFolders) {
    const id = `${prefix}${entry.name.slice(0, 3)}`;
    const readmePath = `${folder}/epics/${entry.name}/README.md`;
    const readme = existsSync(resolve(repositoryRoot, readmePath)) ? read(readmePath) : "";
    epics.push({
      id,
      markdown: readme,
      path: readmePath,
      project,
      result: index.epics.get(id)?.result ?? "",
      status: index.epics.get(id)?.status ?? "PLANNED",
      title: index.epics.get(id)?.title ?? firstHeading(readme).replace(/^[A-Z]{2}-E\d{2}\s*[—-]\s*/, ""),
    });

    for (const file of walk(resolve(epicDirectory, entry.name), (name) => /^T\d{2}-.+\.md$/.test(name))) {
      const text = readFileSync(file, "utf8");
      const fields = parseFrontmatter(text) ?? {};
      const body = stripFrontmatter(text);
      if (!fields.id) continue;
      tasks.push({
        dependsOn: parseList(fields.depends_on),
        epic: fields.epic ?? id,
        external: parseList(fields.external),
        id: fields.id,
        markdown: body,
        objective: body.split(/^## Objective[ \t]*\r?\n/m)[1]?.split(/^## /m)[0].trim() || null,
        path: toPosix(relative(repositoryRoot, file)),
        priority: normalizePriority(index.tasks.get(fields.id)?.priority),
        project,
        repository: fields.repository ?? null,
        status: index.tasks.get(fields.id)?.status ?? "PLANNED",
        title: firstHeading(body) || index.tasks.get(fields.id)?.title || fields.id,
      });
    }
  }

  attachOperations(tasks, readOperations(repositoryRoot, project, tasks));
  return {
    active: parseActive(activeText),
    epics,
    mapTables: parseMapTables(overviewText),
    project: {
      id: project,
      name: firstHeading(readmeText).replace(/\s+roadmap$/i, "") || project,
      path: `${folder}/README.md`,
      prefix,
      ...profileFields(repositoryRoot, project),
    },
    tasks,
  };
}

function documentKind(path) {
  if (path.startsWith("standards/")) return "Standard";
  if (path.startsWith("templates/")) return "Template";
  if (path.startsWith("brands/")) return "Brand";
  if (path.startsWith("projects/")) return "Project";
  return "Repository";
}

const documentTitles = {
  "templates/BUSINESS-RULES-AREA-TEMPLATE.md": "Business rules area template",
  "templates/BUSINESS-RULES-INDEX-TEMPLATE.md": "Business rules index template",
  "templates/EPIC-TEMPLATE.md": "Epic template",
  "templates/TASK-TEMPLATE.md": "Task template",
};

const skillInput = {
  "write-brief": "<idea>",
  "clarify-decisions": "<decision or open question>",
  "define-rules": "<product rule or scenario>",
  "plan-task": "<approved brief>",
  "refine-task": "<task ID>",
  "update-roadmap": "<task ID and requested roadmap update>",
  "review-delivery": "<task ID or pull request and observed friction>",
};

function readSkillFamilies(catalog) {
  const section = catalog.split(/^## Skill families$/m)[1]?.split(/^## /m)[0] ?? "";
  return new Map(section.split("\n").flatMap((line) => {
    const [family, list] = tableCells(line);
    return list?.match(/`[a-z][a-z0-9-]*`/g)?.map((name) => [name.slice(1, -1), family]) ?? [];
  }));
}

function libraryEntries(root) {
  const read = (path) => readFileSync(resolve(root, path), "utf8");
  const exists = (path) => existsSync(resolve(root, path));
  const entries = new Map();
  const add = (path, details) => {
    if (exists(path)) entries.set(path, details);
  };

  add(rulesPath, { kind: "Guide", section: "Guides" });
  add(catalogPath, { kind: "Guide", section: "Guides" });
  if (exists(catalogPath)) {
    const catalog = read(catalogPath).replaceAll("\r\n", "\n");
    const families = readSkillFamilies(catalog);
    const order = [...new Set(families.values())];
    const rank = (skill) => {
      const index = order.indexOf(families.get(skill));
      return index === -1 ? order.length : index;
    };
    const skills = readCatalog(catalog).sort((a, b) => rank(a.skill) - rank(b.skill) || a.skill.localeCompare(b.skill));
    for (const { skill, role, state } of skills) {
      if (state !== "available" || !/^[a-z][a-z0-9-]*$/.test(skill)) continue;
      const path = `${workflowRoot}/${skill}.md`;
      const input = skillInput[skill] ?? "<request>";
      add(path, {
        title: skill,
        kind: "Skill",
        section: "Skills",
        group: families.get(skill) ?? "Other skills",
        description: role,
        prompt: `Use the repository skill \`${skill}\` for ${input}. Follow \`${path}\`.`,
      });
    }
  }

  const related = agentPaths.filter(exists);
  if (related.length) {
    const [primary] = related;
    add(primary, {
      title: "Fradelli",
      kind: "Agent",
      section: "Agents",
      description: "Find the current stage of a task and run its delivery workflow.",
      usage: [
        ...(exists(agentPaths[1]) ? [{ client: "Codex", instruction: "Delegate <task ID or idea> to the Fradelli agent.", path: agentPaths[1] }] : []),
        ...(exists(agentPaths[0]) ? [{ client: "Claude Code", instruction: "/fradelli <task ID or idea>", path: agentPaths[0] }] : []),
      ],
    });
    for (const path of related.slice(1)) add(path, { title: "Fradelli Codex definition", kind: "Agent", section: null });
  }
  return entries;
}

export function buildRoadmapData(repositoryRoot = process.cwd()) {
  const projects = [];
  const epics = [];
  const rawTasks = [];
  const active = [];
  const mapTables = new Map();

  for (const [project, prefix] of Object.entries(PROJECT_PREFIXES)) {
    if (!existsSync(resolve(repositoryRoot, "projects", project))) continue;
    const result = readProject(repositoryRoot, project, prefix);
    projects.push(result.project);
    mapTables.set(project, result.mapTables);
    epics.push(...result.epics);
    rawTasks.push(...result.tasks);
    active.push(...result.active.map((block) => ({ ...block, project })));
  }

  epics.sort((a, b) => a.id.localeCompare(b.id));
  const generatedAt = new Date().toISOString();
  const checkpoints = new Map(active.map((block) => [block.task, block]));
  const tasks = computeTaskState(rawTasks).sort(byPriority).map((task) => ({
    ...task,
    acceptanceCriteria: acceptanceCriteria(task.markdown),
    home: homeSections(task, checkpoints.get(task.id)),
    prompt: buildTaskPrompt(task, { checkpoint: checkpoints.get(task.id), generatedAt }),
  }));

  for (const epic of epics) {
    const own = tasks.filter((task) => task.epic === epic.id);
    const counted = own.filter((task) => task.status !== "CANCELLED");
    epic.counts = countByStatus(own);
    epic.total = own.length;
    epic.progress = counted.length ? counted.filter((task) => task.status === "DONE").length / counted.length : 0;
  }

  for (const project of projects) {
    const own = tasks.filter((task) => task.project === project.id);
    project.counts = countByStatus(own);
    project.total = own.length;
    project.epics = epics.filter((epic) => epic.project === project.id).length;
    project.map = buildProjectMap(mapTables.get(project.id), project.id, epics, tasks);
  }

  const documentPaths = [
    ...documentRoots.flatMap((root) => {
      const absolute = resolve(repositoryRoot, root);
      if (!existsSync(absolute)) return [];
      return root.endsWith(".md") ? [absolute] : walk(absolute, (name) => name.endsWith(".md"));
    }),
    ...projects.flatMap((project) =>
      ["README.md", "ACTIVE.md", "OVERVIEW.md"]
        .map((name) => resolve(repositoryRoot, "projects", project.id, name))
        .filter(existsSync),
    ),
  ];
  const entries = libraryEntries(repositoryRoot);
  const documents = [...new Set([...documentPaths, ...[...entries.keys()].map((path) => resolve(repositoryRoot, path))])].map((file) => {
    const path = toPosix(relative(repositoryRoot, file));
    const source = readFileSync(file, "utf8");
    const kind = documentKind(path);
    return {
      folder: path.split("/").slice(0, -1).join("/") || ".",
      kind,
      markdown: path.endsWith(".toml") ? ["```toml", source.trimEnd(), "```"].join("\n") : source,
      path,
      project: path.match(/^projects\/([^/]+)\//)?.[1] ?? null,
      title: documentTitles[path] ?? (firstHeading(source) || path),
      section: { Project: null, Standard: "Standards", Template: "Templates", Brand: "Brands", Repository: "Guides" }[kind],
      ...entries.get(path),
    };
  });

  let commit = null;
  try {
    commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      cwd: repositoryRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    // Outside a Git repository the page leaves the commit out.
  }

  return {
    active,
    brands: readBrands(repositoryRoot),
    commit,
    counts: countByStatus(tasks),
    documents,
    epics,
    generatedAt,
    priorityOrder,
    projects,
    repositoryUrl: pathToFileURL(resolve(repositoryRoot)).href,
    statusOrder,
    tasks,
  };
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  process.stdout.write(`${JSON.stringify(buildRoadmapData(resolve(process.argv[2] ?? ".")), null, 2)}\n`);
}
