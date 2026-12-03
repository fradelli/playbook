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
// The only skill that other repositories reach directly; it reads the rest from the playbook clone.
// It carries the agent name, so it is the one skill exempt from the verb-and-object rule.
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
    if (skill !== SHARED_ENTRY_POINT && !SKILL_NAME.test(skill)) errors.push(`${skill} is not a verb and an object in kebab-case`);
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

export function checkSkills(root) {
  if (!existsSync(join(root, CONTRACT))) return { errors: [`${CONTRACT}: missing`], available: [] };
  const catalog = readCatalog(read(join(root, CONTRACT)));
  const available = catalog.filter((entry) => entry.state === "available").map((entry) => entry.skill);
  const outside = (skill) =>
    catalog.some((entry) => entry.skill === skill) ? "the catalog does not mark it as available" : "it is not in the catalog";

  const errors = [...catalogErrors(catalog), ...fileErrors(root, CONTRACT)];
  for (const skill of available) {
    const workflow = `${WORKFLOWS}/${skill}.md`;
    errors.push(...workflowErrors(root, skill), ...fileErrors(root, workflow), ...descriptionErrors(root, skill));
    for (const folder of ENTRY_POINT_FOLDERS) {
      errors.push(...entryPointErrors(root, folder, skill, [SHARED_RULES, workflow]), ...fileErrors(root, `${folder}/${skill}/SKILL.md`));
    }
  }
  for (const folder of ENTRY_POINT_FOLDERS) {
    for (const skill of folders(join(root, folder)).filter((name) => !available.includes(name))) {
      errors.push(`${folder}/${skill}: ${outside(skill)}`);
    }
  }
  const workflows = isDirectory(join(root, WORKFLOWS)) ? readdirSync(join(root, WORKFLOWS)) : [];
  for (const skill of workflows.filter((name) => name.endsWith(".md")).map((name) => basename(name, ".md"))) {
    if (!available.includes(skill)) errors.push(`${WORKFLOWS}/${skill}.md: ${outside(skill)}`);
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
  for (const folder of ENTRY_POINT_FOLDERS) {
    errors.push(...entryPointErrors(root, folder, SHARED_ENTRY_POINT, []), ...fileErrors(root, `${folder}/${SHARED_ENTRY_POINT}/SKILL.md`));
  }
  return { errors: [...errors, ...descriptionErrors(root, SHARED_ENTRY_POINT)] };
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
  const { errors, summary } = run(process.argv[2]);
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    console.error(`\nskill:check failed with ${errors.length} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`skill:check passed: ${summary}.`);
  }
}
