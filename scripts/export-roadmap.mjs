// Writes the roadmap Markdown to a JSON file that the board imports (board/README.md, "Import the roadmap").
// The data comes from buildRoadmapData, so there is no second Markdown parser.
// Usage: node scripts/export-roadmap.mjs <file>   run it at the repository root.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildRoadmapData } from "./build-roadmap-view.mjs";
import { parseMapTables } from "./roadmap-map.mjs";

const toLf = (text) => text.replace(/\r\n?/g, "\n");
const optional = (text) => (text ? toLf(text) : null);

function git(root, ...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

function readCommit(root) {
  const commit = git(root, "rev-parse", "HEAD");
  return git(root, "status", "--porcelain", "--", "projects") ? `${commit}-dirty` : commit;
}

// The phases of a project in order, and the place of each epic as the tables say it. The board moves the
// prerequisites when it draws the Map. roadmap:check reports a wrong row, and here it gives no place.
function readMap(root, project) {
  const path = resolve(root, "projects", project, "OVERVIEW.md");
  const tables = existsSync(path) ? parseMapTables(readFileSync(path, "utf8")) : null;
  if (!tables) return { phases: [], places: new Map() };
  const positions = new Map(tables.phases.map(({ id }, index) => [id, index + 1]));
  const places = new Map();
  for (const { epic, area, phase, kind } of tables.rows) {
    if (places.has(epic) || !positions.has(phase)) continue;
    places.set(epic, { area: kind === "product" ? area : null, phase: positions.get(phase) });
  }
  return { phases: tables.phases.map(({ name, milestone }) => ({ name, milestone: milestone || null })), places };
}

const exportCondition = (condition) => ({
  id: condition.id,
  kind: condition.kind,
  stage: condition.stage,
  state: condition.state,
  reason: toLf(condition.reason),
  action: toLf(condition.action),
  responsible: condition.owner ? [condition.owner.kind, condition.owner.label].filter(Boolean).join(": ") : null,
  evidence: condition.evidence ?? [],
  updatedAt: condition.updatedAt ?? null,
});

export function exportRoadmap(root = process.cwd(), commit = readCommit(root)) {
  const data = buildRoadmapData(root);
  const checkpoints = new Map(data.active.filter((block) => block.task).map((block) => [block.task, block]));
  const maps = new Map(data.projects.map(({ id }) => [id, readMap(root, id)]));
  const readSource = (path) => toLf(readFileSync(resolve(root, path), "utf8"));

  return {
    schemaVersion: 2,
    commit,
    projects: data.projects.map(({ id, prefix, name }) => ({
      slug: id,
      prefix: prefix.replace(/-$/, ""),
      name,
      phases: maps.get(id).phases,
    })),
    epics: data.epics.map((epic) => ({
      id: epic.id,
      project: epic.project,
      title: epic.title,
      status: epic.status.toLowerCase(),
      result: toLf(epic.result),
      area: maps.get(epic.project).places.get(epic.id)?.area ?? null,
      phase: maps.get(epic.project).places.get(epic.id)?.phase ?? null,
      path: epic.path,
      markdown: toLf(epic.markdown),
      source: readSource(epic.path),
    })),
    tasks: data.tasks.map((task) => ({
      id: task.id,
      epic: task.epic,
      project: task.project,
      repository: task.repository,
      title: task.title,
      status: task.status.toLowerCase(),
      priority: task.priority?.toLowerCase() ?? null,
      dependsOn: task.dependsOn,
      conditions: task.conditions.map(exportCondition),
      branch: optional(checkpoints.get(task.id)?.branch),
      nextAction: optional(checkpoints.get(task.id)?.nextAction),
      path: task.path,
      markdown: toLf(task.markdown),
      source: readSource(task.path),
    })),
    notes: data.active
      .filter((block) => !block.task && block.nextAction)
      .map(({ project, nextAction }) => ({ project, nextAction: toLf(nextAction) })),
  };
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const [target] = process.argv.slice(2);
  if (!target) {
    console.error("Usage: node scripts/export-roadmap.mjs <file>");
    process.exit(1);
  }
  const roadmap = exportRoadmap();
  mkdirSync(dirname(resolve(target)), { recursive: true });
  writeFileSync(target, `${JSON.stringify(roadmap, null, 2)}\n`);
  console.log(`${roadmap.epics.length} epics and ${roadmap.tasks.length} tasks of ${roadmap.commit} in ${target}`);
}
