// Draws the project map as SVG and handles its highlight. The generator decides lanes, columns, and links.
import { escapeHtml as h } from "./markdown.js";

const GUTTER = 148;
const SLOT = 152;
const LANE = 104;
const HEAD = 84;
const PREREQUISITE_ROW = 92;
const MAX_PREREQUISITE_ROWS = 3;
const RADIUS = 11;
const LANE_COLORS = 8;

// Breaks a title into at most `limit` lines of about `width` characters.
function wrap(text, width, limit) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines.at(-1);
    if (line && `${line} ${word}`.length > width) lines.push(word);
    else lines[lines.length - 1] = line ? `${line} ${word}` : word;
  }
  if (lines.length <= limit) return lines;
  return [...lines.slice(0, limit - 1), `${lines[limit - 1].slice(0, width - 1)}…`];
}

const textLines = (lines, x, y, className) =>
  lines.map((line, position) => `<text class="${className}" x="${x}" y="${y + position * 14}">${h(line)}</text>`).join("");

// Places every node: stations on their lane, prerequisites in rows inside their column of the band.
function layout(map) {
  const cell = (area, phase) => map.stations.filter((station) => station.area === area && station.phase === phase);
  const bandTop = HEAD + map.lanes.length * LANE;
  const nodes = new Map();
  const columns = [];
  let x = GUTTER;
  let bandRows = 1;

  for (const phase of map.phases) {
    const waiting = map.prerequisites.filter((item) => item.phase === phase.id);
    const slots = Math.max(
      1,
      ...map.lanes.map((lane) => cell(lane, phase.id).length),
      Math.ceil(waiting.length / MAX_PREREQUISITE_ROWS),
    );
    const width = slots * SLOT;
    map.lanes.forEach((lane, row) => {
      const stations = cell(lane, phase.id);
      stations.forEach((station, position) => {
        nodes.set(station.epic, { lane: row, x: x + ((position + 0.5) * width) / stations.length, y: HEAD + row * LANE + 38 });
      });
    });
    waiting.forEach((item, position) => {
      const row = Math.floor(position / slots);
      bandRows = Math.max(bandRows, row + 1);
      nodes.set(item.epic, { lane: null, x: x + ((position % slots) + 0.5) * SLOT, y: bandTop + 56 + row * PREREQUISITE_ROW });
    });
    columns.push({ ...phase, width, x });
    x += width;
  }
  return { bandTop, columns, height: bandTop + 36 + bandRows * PREREQUISITE_ROW, nodes, width: x };
}

// A curve from a dependency to the epic that waits on it, trimmed at both rings.
function linkPath(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend = Math.min(48, length / 4);
  const control = { x: (from.x + to.x) / 2 + (dy / length) * bend, y: (from.y + to.y) / 2 - (dx / length) * bend };
  const trim = (point, gap) => {
    const distance = Math.hypot(control.x - point.x, control.y - point.y) || 1;
    return `${(point.x + ((control.x - point.x) / distance) * gap).toFixed(1)} ${(point.y + ((control.y - point.y) / distance) * gap).toFixed(1)}`;
  };
  return `M ${trim(from, RADIUS + 3)} Q ${control.x.toFixed(1)} ${control.y.toFixed(1)} ${trim(to, RADIUS + 6)}`;
}

export function drawMap(map, epicsById, statusLabel, projectName) {
  const { bandTop, columns, height, nodes, width } = layout(map);
  const phaseName = new Map(
    [...map.stations, ...map.prerequisites].map((item) => [item.epic, map.phases.find((phase) => phase.id === item.phase).name]),
  );

  const grid = columns
    .map(
      (column, position) => `${position % 2 ? "" : `<rect class="map-column" x="${column.x}" y="0" width="${column.width}" height="${height}" />`}
      <text class="map-phase" x="${column.x + 12}" y="26">${h(column.name)}</text>
      ${textLines(wrap(column.milestone ?? "", Math.floor((column.width - 24) / 6), 3), column.x + 12, 42, "map-muted")}`,
    )
    .join("");
  const lanes = map.lanes
    .map((lane, row) => {
      const y = HEAD + row * LANE + 38;
      return `<g class="map-lane lane-${row % LANE_COLORS}"><line x1="${GUTTER}" y1="${y}" x2="${width}" y2="${y}" />${textLines(wrap(lane, 18, 2), 12, y + 4, "map-lane-name")}</g>`;
    })
    .join("");
  const links = map.links
    .map(
      ({ from, to }) =>
        `<path class="map-link" data-from="${h(from)}" data-to="${h(to)}" d="${linkPath(nodes.get(from), nodes.get(to))}" marker-end="url(#map-arrow)" />`,
    )
    .join("");
  const stations = [...map.stations, ...map.prerequisites]
    .map(({ epic: id }) => {
      const { lane, x, y } = nodes.get(id);
      const epic = epicsById.get(id);
      const needs = map.links.filter((link) => link.to === id).map((link) => link.from);
      const needed = map.links.filter((link) => link.from === id).map((link) => link.to);
      const label = [
        `${id} · ${epic.title}`,
        statusLabel[epic.status],
        phaseName.get(id),
        lane === null ? `prerequisite of ${projectName(epic.project)}` : map.lanes[lane],
        needs.length ? `depends on ${needs.join(", ")}` : null,
        needed.length ? `needed by ${needed.join(", ")}` : null,
      ].filter(Boolean);
      return `<a id="map-${h(id)}" class="map-node ${lane === null ? "prerequisite" : `lane-${lane % LANE_COLORS}`}" href="#/epic/${h(id)}" data-node="${h(id)}" aria-label="${h(label.join(". "))}">
        <title>${h(label.join("\n"))}</title>
        <circle class="map-ring" cx="${x}" cy="${y}" r="${RADIUS}" /><circle class="map-dot dot-${epic.status}" cx="${x}" cy="${y}" r="5" />
        <text class="map-id" x="${x}" y="${y + 28}">${h(id)}</text>
        ${textLines(wrap(epic.title, 23, 2), x, y + 43, "map-title")}
      </a>`;
    })
    .join("");

  return `<div class="map-scroll card card-sm" tabindex="0" role="region" aria-label="Project map, scrolls sideways">
    <svg class="map" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="group" aria-label="Epics by area and phase">
      <defs><marker id="map-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" /></marker></defs>
      ${grid}
      <line class="map-band" x1="0" y1="${bandTop}" x2="${width}" y2="${bandTop}" />
      <text class="map-lane-name" x="12" y="${bandTop + 60}">Prerequisites</text>
      ${lanes}${links}${stations}
    </svg></div>`;
}

// Highlights an epic with its direct neighbors, or a prerequisite with the epics that wait on it.
export function highlightMap(root, id) {
  const svg = root.querySelector("svg.map");
  if (!svg) return;
  const node = id ? [...svg.querySelectorAll("[data-node]")].find((item) => item.dataset.node === id) : null;
  svg.classList.toggle("focusing", Boolean(node));
  const on = new Set(node ? [id] : []);
  for (const link of svg.querySelectorAll(".map-link")) {
    const { from, to } = link.dataset;
    const related = Boolean(node) && (from === id || (to === id && !node.classList.contains("prerequisite")));
    link.classList.toggle("on", related);
    if (related) on.add(from).add(to);
  }
  for (const item of svg.querySelectorAll("[data-node]")) item.classList.toggle("on", on.has(item.dataset.node));
}

export function watchMap(root) {
  const nodeOf = (target) => target?.closest?.("[data-node]")?.dataset.node ?? null;
  const focused = () => (root.contains(document.activeElement) ? nodeOf(document.activeElement) : null);
  root.addEventListener("pointerover", (event) => highlightMap(root, nodeOf(event.target) ?? focused()));
  root.addEventListener("pointerleave", () => highlightMap(root, focused()));
  root.addEventListener("focusin", (event) => highlightMap(root, nodeOf(event.target)));
  root.addEventListener("focusout", (event) => highlightMap(root, nodeOf(event.relatedTarget)));
}
