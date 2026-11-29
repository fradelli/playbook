// The project map: reads the `Phases` and `Map` tables of projects/<project>/OVERVIEW.md and places each
// epic. Every link comes from task `depends_on`. Used by build-roadmap-view.mjs and roadmap-check.mjs.
export const MAP_KINDS = ["product", "prerequisite"];

const cellText = (cell) => (cell ?? "").replace(/\s+/g, " ").trim().replace(/^\[([^\]]+)\]\([^)]*\)$/, "$1");

// The table rows under an exact `## <heading>`, without header and separator; null without the heading.
function sectionRows(markdown, heading) {
  const section = markdown
    .replace(/\r/g, "")
    .split(/^(?=## )/m)
    .find((part) => part.split("\n")[0].trim() === `## ${heading}`);
  if (section === undefined) return null;
  return section
    .split("\n")
    .filter((line) => line.trim().startsWith("|"))
    .map((line) => line.split("|").slice(1, -1).map(cellText))
    .slice(2);
}

// null when the file has no `## Map` section, so the project has no map.
export function parseMapTables(markdown) {
  const rows = sectionRows(markdown, "Map");
  if (!rows) return null;
  return {
    phases: (sectionRows(markdown, "Phases") ?? []).map(([id, name, milestone]) => ({ id, name, milestone })),
    rows: rows.map(([epic, area, phase, kind]) => ({ epic, area, phase, kind })),
  };
}

// Problems in the tables, given the epic IDs of the project.
export function mapProblems({ phases, rows }, epicIds) {
  const problems = [];
  const phaseIds = new Set();
  const seen = new Set();
  for (const { id, name } of phases) {
    if (!id || !name) problems.push("a row of Phases has no ID or name");
    if (phaseIds.has(id)) problems.push(`Phases lists ${id} twice`);
    phaseIds.add(id);
  }
  for (const { epic, area, phase, kind } of rows) {
    if (!epicIds.has(epic)) problems.push(`Map names ${epic}, which is not an epic of this project`);
    if (seen.has(epic)) problems.push(`Map lists ${epic} twice`);
    seen.add(epic);
    if (!phaseIds.has(phase)) problems.push(`Map puts ${epic} in the unknown phase ${phase}`);
    if (!MAP_KINDS.includes(kind)) problems.push(`Map gives ${epic} the unknown kind ${kind}`);
    if (kind === "product" && (!area || area === "—")) problems.push(`Map gives the product epic ${epic} no area`);
  }
  for (const epic of epicIds) if (!seen.has(epic)) problems.push(`Map does not place ${epic}`);
  return problems;
}

// Epic-to-epic links, one per pair and direction: `to` depends on `from`.
export function epicLinks(tasks) {
  const epicOf = new Map(tasks.map((task) => [task.id, task.epic]));
  const links = new Map();
  for (const task of tasks) {
    for (const dependency of task.dependsOn) {
      const from = epicOf.get(dependency);
      if (from && from !== task.epic) links.set(`${from}>${task.epic}`, { from, to: task.epic });
    }
  }
  return [...links.values()].sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to));
}

export function buildProjectMap(tables, projectId, epics, tasks) {
  if (!tables) return null;
  const byId = new Map(epics.map((epic) => [epic.id, epic]));
  const { phases } = tables;
  const position = new Map(phases.map((phase, index) => [phase.id, index]));
  // roadmap:check reports a wrong row; the page leaves it out instead of failing.
  const seen = new Set();
  const rows = tables.rows.filter((row) => {
    const valid =
      byId.get(row.epic)?.project === projectId && position.has(row.phase) && MAP_KINDS.includes(row.kind) && !seen.has(row.epic);
    if (valid) seen.add(row.epic);
    return valid;
  });
  const all = epicLinks(tasks);
  const stations = rows
    .filter((row) => row.kind === "product")
    .map((row) => ({ area: row.area, epic: row.epic, phase: row.phase }));
  const own = rows.filter((row) => row.kind === "prerequisite");
  const foreign = [...new Set(all.filter((link) => seen.has(link.to)).map((link) => link.from))].filter(
    (id) => byId.has(id) && byId.get(id).project !== projectId,
  );
  const shown = new Set([...seen, ...foreign]);
  const links = all.filter((link) => shown.has(link.from) && seen.has(link.to));
  const prerequisites = [...own.map((row) => row.epic), ...foreign];

  // Each prerequisite goes to the earliest phase that waits on it, directly or through another
  // prerequisite. One that nothing waits on stays in the phase of its own row.
  const column = new Map(stations.map((station) => [station.epic, position.get(station.phase)]));
  const settle = () => {
    for (let changed = true; changed; ) {
      changed = false;
      for (const id of prerequisites) {
        const waiting = links.filter((link) => link.from === id && column.has(link.to)).map((link) => column.get(link.to));
        const earliest = Math.min(...waiting, column.get(id) ?? Infinity);
        if (Number.isFinite(earliest) && earliest !== column.get(id)) {
          column.set(id, earliest);
          changed = true;
        }
      }
    }
  };
  settle();
  for (const row of own) if (!column.has(row.epic)) column.set(row.epic, position.get(row.phase));
  settle();

  return {
    lanes: [...new Set(stations.map((station) => station.area))],
    links,
    phases,
    prerequisites: prerequisites.map((epic) => ({ epic, phase: phases[column.get(epic)].id })),
    stations,
  };
}
