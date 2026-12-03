// Checks skills and repository maps against docs/agents/delivery-pipeline.md.
// Usage: node scripts/skill-check.mjs                    the skills of this playbook, and its map when it has one
//        node scripts/skill-check.mjs <map.json>         one repository map
//        node scripts/skill-check.mjs <repository root>  the map and the fradelli entry points of a repository
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { schemaErrors } from "./json-schema.mjs";
import { brokenLinks, relativeLinks } from "./markdown-links.mjs";
import { PROJECT_PREFIXES, parseFrontmatter } from "./roadmap-check.mjs";

const PLAYBOOK_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTRACT = "docs/agents/delivery-pipeline.md";
const SHARED_RULES = "docs/agents/rules.md";
const WORKFLOWS = "docs/agents/workflows";
const MAP = "docs/agents/repository-map.json";
const MAP_SCHEMA = "docs/agents/repository-map.schema.json";
const ENTRY_POINT_FOLDERS = [".claude/skills", ".agents/skills"];
// The native agent and its Claude command adapter are separate from stage skills.
const SHARED_ENTRY_POINT = "fradelli";

export const TEMPLATE_SECTIONS = [
  "Role",
  "Use when",
  "Do not use when",
  "Inputs",
  "Steps",
  "Done when",
  "Output",
  "Stop and ask",
  "Standards",
];

const STATES = ["planned", "available"];
const SKILL_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/;
const TASK_ID = /^[A-Z]{2}-E\d{2}-T\d{2}$/;
const LOCAL_PATHS = [
  /(?<![A-Za-z0-9])[A-Za-z]:[\\/]/, // Windows drive
  /(?<![\w.~-])\/(?:home|Users|root)\//, // POSIX home folders
  /(?<![\w.~-])\/(?:mnt\/)?[a-z]\/Users\//, // Windows drive seen from a POSIX shell
  /(?<![\w~])~[\\/]/, // home shortcut
  /(?<!\\)\\\\[A-Za-z0-9][\w.-]*\\/, // network share
];

const read = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const isDirectory = (path) => existsSync(path) && statSync(path).isDirectory();
const withoutCodeBlocks = (text) => text.replace(/^```[\s\S]*?^```/gm, "");
const repeated = (values) => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];

function folders(path) {
  return isDirectory(path) ? readdirSync(path).filter((name) => isDirectory(join(path, name))) : [];
}

function localPathErrors(text, label) {
  return text.split("\n").flatMap((line, index) => {
    const found = LOCAL_PATHS.map((pattern) => line.match(pattern)?.[0]).find(Boolean);
    return found ? [`${label}:${index + 1}: local absolute path starting with ${found}`] : [];
  });
}

export function readCatalog(text) {
  const section = text.split(/^## Skill catalog$/m)[1]?.split(/^## /m)[0] ?? "";
  return section
    .split("\n")
    .filter((line) => /^\| `/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim()))
    .map(([skill, role, owns, state, task]) => ({ skill: skill.replaceAll("`", ""), role, owns, state, task }));
}

function catalogErrors(catalog) {
  const errors = catalog.length === 0 ? ["the skill catalog is missing or empty"] : [];
  for (const { skill, role, owns, state, task } of catalog) {
    if (!SKILL_NAME.test(skill)) errors.push(`${skill} is not a verb and an object in kebab-case`);
    if (!role || !owns) errors.push(`${skill} needs a role and an owned output`);
    if (!STATES.includes(state)) errors.push(`${skill} has the unknown state ${state ?? "(missing)"}`);
    if (!TASK_ID.test(task ?? "")) errors.push(`${skill} needs the task that delivers it`);
  }
  for (const skill of repeated(catalog.map((entry) => entry.skill))) errors.push(`${skill} is listed twice`);
  for (const owns of repeated(catalog.map((entry) => entry.owns))) errors.push(`two skills own "${owns}"`);
  return errors.map((error) => `${CONTRACT}: ${error}`);
}

function workflowErrors(root, skill) {
  const label = `${WORKFLOWS}/${skill}.md`;
  const path = join(root, label);
  if (!existsSync(path)) return [`${label}: missing workflow of the available skill ${skill}`];

  const errors = [];
  const body = withoutCodeBlocks(read(path));
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  for (const section of TEMPLATE_SECTIONS.filter((name) => !headings.includes(name))) errors.push(`${label}: missing section ${section}`);
  for (const heading of headings.filter((name) => !TEMPLATE_SECTIONS.includes(name))) errors.push(`${label}: section ${heading} is not in the template`);
  for (const heading of repeated(headings)) errors.push(`${label}: section ${heading} is repeated`);
  const known = headings.filter((name) => TEMPLATE_SECTIONS.includes(name));
  const expected = TEMPLATE_SECTIONS.filter((name) => known.includes(name));
  if (repeated(known).length === 0 && known.join() !== expected.join()) errors.push(`${label}: sections are out of order`);
  for (const section of body.split(/^## /m).slice(1)) {
    const [heading, ...content] = section.split("\n");
    if (content.join("").trim() === "") errors.push(`${label}: section ${heading.trim()} is empty`);
  }
  return errors;
}

function entryPointErrors(root, folder, skill, requiredLinks) {
  const label = `${folder}/${skill}/SKILL.md`;
  const path = join(root, label);
  if (!existsSync(path)) return [`${label}: missing entry point of the available skill ${skill}`];

  const errors = [];
  const text = read(path);
  const fields = parseFrontmatter(text);
  if (!fields) errors.push(`${label}: missing frontmatter`);
  else {
    if (fields.name !== skill) errors.push(`${label}: name is ${fields.name || "(missing)"}, expected ${skill}`);
    if (!fields.description) errors.push(`${label}: missing description`);
  }
  if (/^## /m.test(text) || /^\d+\. /m.test(text)) errors.push(`${label}: holds a procedure; keep it in the workflow`);
  const targets = relativeLinks(text).map((target) => resolve(dirname(path), target));
  for (const link of requiredLinks) {
    if (!targets.includes(resolve(root, link))) errors.push(`${label}: does not link to ${link}`);
  }
  return errors;
}

function fileErrors(root, label) {
  const path = join(root, label);
  if (!existsSync(path)) return [];
  return [...brokenLinks(path).map((target) => `${label}: broken link ${target}`), ...localPathErrors(read(path), label)];
}

function descriptionErrors(root, skill) {
  const descriptions = ENTRY_POINT_FOLDERS.map((folder) => join(root, folder, skill, "SKILL.md"))
    .filter(existsSync)
    .map((path) => parseFrontmatter(read(path))?.description);
  return new Set(descriptions).size > 1 ? [`${skill}: the entry points have different descriptions`] : [];
}

// Validate the intentionally small repository profile, not arbitrary TOML. These
// agents inherit the session model and permissions; changing that profile is a
// separate decision. A host still has to prove discovery and execution.
export function codexAgentErrors(text, label) {
  const errors = [];
  const block = text.match(/^([\s\S]*?)(?:^|\n)developer_instructions\s*=\s*"""((?:(?!""")[\s\S])*)"""\s*$/);
  if (!block || !block[2].trim()) return [`${label}: needs a nonempty triple-quoted developer_instructions block at the end`];
  if (block[2].includes("\\")) errors.push(`${label}: instruction escapes are outside the literal-text agent profile`);
  const fields = new Map();
  for (const line of block[1].split("\n").filter((line) => line.trim() && !line.trim().startsWith("#"))) {
    const match = line.match(/^([a-z_]+)\s*=\s*("[^"\\\x00-\x1f]*")\s*$/);
    if (!match || !["name", "description"].includes(match[1])) {
      errors.push(`${label}: unsupported field or syntax in the inherited agent profile`);
      continue;
    }
    if (fields.has(match[1])) errors.push(`${label}: repeated ${match[1]}`);
    try { fields.set(match[1], JSON.parse(match[2])); }
    catch { errors.push(`${label}: invalid string for ${match[1]}`); }
  }
  if (fields.get("name") !== SHARED_ENTRY_POINT) errors.push(`${label}: name must be fradelli`);
  if (!fields.get("description")?.trim()) errors.push(`${label}: missing description`);
  return errors;
}

export function checkFradelli(root, { requireAdapter = false, requireWorkflow = false } = {}) {
  const errors = [];
  const claude = ".claude/agents/fradelli.md";
  const codex = ".codex/agents/fradelli.toml";
  const adapter = ".claude/skills/fradelli/SKILL.md";
  for (const label of [claude, codex]) {
    if (!existsSync(join(root, label))) {
      errors.push(`${label}: missing native Fradelli agent`);
      continue;
    }
    const text = read(join(root, label));
    errors.push(...fileErrors(root, label));
    if (label === codex) errors.push(...codexAgentErrors(text, label));
    else {
      const fields = parseFrontmatter(text);
      const header = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const keys = header.split("\n").filter((line) => line.trim()).map((line) => line.split(":")[0]);
      for (const field of keys.filter((key) => !["name", "description", "model"].includes(key))) {
        errors.push(`${label}: unsupported ${field} in the inherited agent profile`);
      }
      for (const field of repeated(keys)) errors.push(`${label}: repeated ${field}`);
      if (fields?.name !== SHARED_ENTRY_POINT) errors.push(`${label}: name must be fradelli`);
      if (!fields?.description) errors.push(`${label}: missing description`);
      if (fields?.model !== "inherit") errors.push(`${label}: model must inherit`);
      if (!text.replace(/^---[\s\S]*?---/, "").trim()) errors.push(`${label}: missing agent instructions`);
    }
  }
  if (requireAdapter || existsSync(join(root, adapter))) {
    if (!existsSync(join(root, adapter))) errors.push(`${adapter}: missing Claude command adapter`);
    else {
      const text = read(join(root, adapter));
      const fields = parseFrontmatter(text);
      for (const [key, value] of Object.entries({ name: SHARED_ENTRY_POINT, context: "fork", agent: SHARED_ENTRY_POINT, background: "false" })) {
        if (String(fields?.[key]) !== value) errors.push(`${adapter}: ${key} must be ${value}`);
      }
      if (!fields?.description || !text.includes("$ARGUMENTS")) errors.push(`${adapter}: needs a description and request arguments`);
      errors.push(...fileErrors(root, adapter));
    }
  }
  if (existsSync(join(root, ".agents/skills/fradelli/SKILL.md"))) errors.push(".agents/skills/fradelli/SKILL.md: redundant Codex routing skill; use the native agent");
  if (requireWorkflow) errors.push(...workflowErrors(root, SHARED_ENTRY_POINT), ...fileErrors(root, `${WORKFLOWS}/fradelli.md`));
  return errors;
}

export function checkSkills(root) {
  if (!existsSync(join(root, CONTRACT))) return { errors: [`${CONTRACT}: missing`], available: [] };
  const catalog = readCatalog(read(join(root, CONTRACT)));
  const available = catalog.filter((entry) => entry.state === "available").map((entry) => entry.skill);
  const outside = (skill) =>
    catalog.some((entry) => entry.skill === skill) ? "the catalog does not mark it as available" : "it is not in the catalog";

  const errors = [...catalogErrors(catalog), ...fileErrors(root, CONTRACT), ...checkFradelli(root, { requireAdapter: true, requireWorkflow: true })];
  for (const skill of available) {
    const workflow = `${WORKFLOWS}/${skill}.md`;
    errors.push(...workflowErrors(root, skill), ...fileErrors(root, workflow), ...descriptionErrors(root, skill));
    for (const folder of ENTRY_POINT_FOLDERS) {
      errors.push(...entryPointErrors(root, folder, skill, [SHARED_RULES, workflow]), ...fileErrors(root, `${folder}/${skill}/SKILL.md`));
    }
  }
  for (const folder of ENTRY_POINT_FOLDERS) {
    for (const skill of folders(join(root, folder)).filter((name) => !available.includes(name) && !(folder === ".claude/skills" && name === SHARED_ENTRY_POINT))) {
      errors.push(`${folder}/${skill}: ${outside(skill)}`);
    }
  }
  const workflows = isDirectory(join(root, WORKFLOWS)) ? readdirSync(join(root, WORKFLOWS)) : [];
  for (const skill of workflows.filter((name) => name.endsWith(".md")).map((name) => basename(name, ".md"))) {
    if (!available.includes(skill) && skill !== SHARED_ENTRY_POINT) errors.push(`${WORKFLOWS}/${skill}.md: ${outside(skill)}`);
  }
  return { errors, available };
}

export function checkMap(playbook, path, label = path) {
  if (!existsSync(path)) return { errors: [`${label}: missing repository map`], map: null };
  const text = read(path);
  let map;
  try {
    map = JSON.parse(text);
  } catch (error) {
    return { errors: [`${label}: invalid JSON: ${error.message}`], map: null };
  }

  const schema = JSON.parse(read(join(playbook, MAP_SCHEMA)));
  const errors = schemaErrors(schema, map, "map").map((error) => `${label}: ${error}`);
  errors.push(...localPathErrors(text, label));
  if (errors.length > 0) return { errors, map: null };

  if (PROJECT_PREFIXES[map.project] !== `${map.prefix}-`) errors.push(`${label}: prefix ${map.prefix} does not belong to ${map.project}`);
  for (const name of repeated(map.gates.map((gate) => gate.name))) errors.push(`${label}: gate ${name} is repeated`);
  for (const name of repeated(map.changeTypes.map((type) => type.name))) errors.push(`${label}: change type ${name} is repeated`);
  const skills = readCatalog(read(join(playbook, CONTRACT))).map((entry) => entry.skill);
  for (const { name, skill } of map.changeTypes) {
    if (skill && !skills.includes(skill)) errors.push(`${label}: change type ${name} uses ${skill}, which is not in the catalog`);
  }
  return { errors, map };
}

// Facts of the map that need the repository: the rule documents and the changelog.
function mapFactErrors(root, map) {
  const documents = map.changeTypes.flatMap((type) => type.rules.map((rule) => rule.path)).filter((path) => !path.includes(": "));
  const paths = map.changelog.path ? [...documents, map.changelog.path] : documents;
  return [...new Set(paths)].filter((path) => !existsSync(join(root, path))).map((path) => `${MAP}: ${path} does not exist`);
}

export function checkRepository(playbook, root) {
  const { errors, map } = checkMap(playbook, join(root, MAP), MAP);
  if (map) errors.push(...mapFactErrors(root, map));
  const native = [".claude/agents/fradelli.md", ".codex/agents/fradelli.toml"].some((file) => existsSync(join(root, file)));
  if (native) return { errors: [...errors, ...checkFradelli(root)] };
  for (const folder of ENTRY_POINT_FOLDERS) {
    errors.push(...entryPointErrors(root, folder, SHARED_ENTRY_POINT, []), ...fileErrors(root, `${folder}/${SHARED_ENTRY_POINT}/SKILL.md`));
  }
  return { errors: [...errors, ...descriptionErrors(root, SHARED_ENTRY_POINT)], warnings: ["Legacy Fradelli skill adapters: migrate to native agent definitions; this check does not prove delegation."] };
}

function checkPlaybook(root) {
  const { errors, available } = checkSkills(root);
  if (existsSync(join(root, MAP))) {
    const result = checkMap(root, join(root, MAP), MAP);
    errors.push(...result.errors, ...(result.map ? mapFactErrors(root, result.map) : []));
  }
  return { errors, summary: `${available.length} available skill(s)` };
}

function run(target) {
  if (!target) return checkPlaybook(PLAYBOOK_ROOT);
  const path = resolve(target);
  if (!existsSync(path)) return { errors: [`${target}: not found`] };
  if (isDirectory(path)) return { ...checkRepository(PLAYBOOK_ROOT, path), summary: `repository ${basename(path)}` };
  return { ...checkMap(PLAYBOOK_ROOT, path, relative(process.cwd(), path).replaceAll("\\", "/")), summary: "repository map" };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, summary, warnings = [] } = run(process.argv[2]);
  for (const warning of warnings) console.warn(warning);
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    console.error(`\nskill:check failed with ${errors.length} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`skill:check passed: ${summary}.`);
  }
}
