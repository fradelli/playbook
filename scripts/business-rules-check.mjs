// Validates the business rule format of standards/general/playbook-integration.md, section
// "Business rules", for every projects/<project>/business-rules/ folder, and the rule anchors
// that Markdown links point to.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

export const RULE_FIELDS = ["Status", "Rule", "Trigger", "Preconditions", "Result", "Exceptions", "Decision"];
export const RULE_STATES = ["Approved", "Retired"];
const NOT_AREAS = new Set(["README.md", "discrepancies.md"]);
const EXAMPLES_HEADER = /^\|\s*Case\s*\|\s*Given\s*\|\s*When\s*\|\s*Then\s*\|\s*$/;
const RULE_HEADING = /^### (.*)$/;
const RULE_TITLE = /^([A-Z]{2}-BR-\d{3}) · \S/;
const RULE_FRAGMENT = /^[a-z]{2}-br-\d{3}$/;

function markdownFiles(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return path.endsWith(".md") ? [path] : [];
  });
}

// Relative link targets of a Markdown text, with their fragments. Links inside code are examples.
function linksWithFragments(text) {
  const prose = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(([^)\s#]*)(?:#([^)\s]*))?\)/g)]
    .map((match) => ({ target: match[1], fragment: match[2] }))
    .filter(({ target }) => !/^[a-z]+:/i.test(target));
}

// Rule blocks of an area file: each "###" heading up to the next "##" or "###" heading.
export function readRules(text) {
  const lines = text.split(/\r?\n/);
  const rules = [];
  lines.forEach((line, position) => {
    const heading = line.match(RULE_HEADING);
    if (!heading) return;
    let end = position + 1;
    while (end < lines.length && !/^#{2,3} /.test(lines[end])) end++;
    let before = position - 1;
    while (before >= 0 && lines[before].trim() === "") before--;
    const fields = new Map();
    for (const body of lines.slice(position + 1, end)) {
      const field = body.match(/^- \*\*([^*]+):\*\*\s*(.*)$/);
      if (field) fields.set(field[1].trim(), field[2].trim());
    }
    const block = lines.slice(position + 1, end);
    const header = block.findIndex((body) => EXAMPLES_HEADER.test(body));
    const exampleRows = header < 0 ? 0 : block.slice(header + 2).filter((body) => body.trim().startsWith("|")).length;
    rules.push({
      heading: heading[1],
      id: heading[1].match(RULE_TITLE)?.[1] ?? null,
      anchor: before >= 0 ? lines[before].trim() : "",
      fields,
      exampleRows,
      line: position + 1,
    });
  });
  return rules;
}

export function checkBusinessRules(root, projectPrefixes, linkedFiles) {
  const errors = [];
  const at = (path) => relative(root, path).replaceAll("\\", "/");

  for (const [project, prefix] of Object.entries(projectPrefixes)) {
    const folder = join(root, "projects", project, "business-rules");
    if (!existsSync(folder)) continue;
    const indexPath = join(folder, "README.md");
    const projectReadme = join(root, "projects", project, "README.md");
    if (!existsSync(indexPath)) {
      errors.push(`${at(folder)}: missing README.md, the product index`);
      continue;
    }
    if (existsSync(projectReadme)) {
      const linksIndex = linksWithFragments(readFileSync(projectReadme, "utf8")).some(
        ({ target }) => target && resolve(dirname(projectReadme), target) === indexPath,
      );
      if (!linksIndex) errors.push(`${at(projectReadme)}: does not link business-rules/README.md`);
    }
    const indexed = new Set(
      linksWithFragments(readFileSync(indexPath, "utf8"))
        .filter(({ target }) => target)
        .map(({ target }) => resolve(folder, target)),
    );
    const seen = new Map();
    for (const file of markdownFiles(folder)) {
      if (dirname(file) === folder && NOT_AREAS.has(file.slice(folder.length + 1))) continue;
      if (!indexed.has(file)) errors.push(`${at(file)}: area file is not linked from ${at(indexPath)}`);
      for (const rule of readRules(readFileSync(file, "utf8"))) {
        const where = `${at(file)}:${rule.line}`;
        if (!rule.id) {
          errors.push(`${where}: "### ${rule.heading}" is not a rule heading "<ID> · <title>" with an ${prefix}BR-<NNN> ID`);
          continue;
        }
        if (!rule.id.startsWith(`${prefix}BR-`)) errors.push(`${where}: ${rule.id} does not use the ${prefix}BR- prefix`);
        if (seen.has(rule.id)) errors.push(`${where}: ${rule.id} is repeated, also in ${seen.get(rule.id)}`);
        else seen.set(rule.id, where);
        const anchor = `<a id="${rule.id.toLowerCase()}"></a>`;
        if (rule.anchor !== anchor) errors.push(`${where}: ${rule.id} needs the anchor ${anchor} right before its heading`);
        for (const field of RULE_FIELDS) {
          if (!rule.fields.get(field)) errors.push(`${where}: ${rule.id} has no ${field}`);
        }
        const status = rule.fields.get("Status");
        if (status && !RULE_STATES.includes(status)) errors.push(`${where}: ${rule.id} has an unknown status ${status}`);
        if (status === "Retired" && !rule.fields.get("Replaced by")) errors.push(`${where}: retired ${rule.id} has no Replaced by`);
        if (rule.exampleRows === 0) errors.push(`${where}: ${rule.id} has no examples table with a row`);
      }
    }
  }

  // Links to a rule anchor must land on that anchor.
  for (const file of linkedFiles) {
    for (const { target, fragment } of linksWithFragments(readFileSync(file, "utf8"))) {
      if (!fragment || !RULE_FRAGMENT.test(fragment)) continue;
      const destination = target ? resolve(dirname(file), target) : file;
      if (!existsSync(destination)) continue; // reported as a broken link
      if (!readFileSync(destination, "utf8").includes(`<a id="${fragment}"></a>`)) {
        errors.push(`${at(file)}: link to ${target || ""}#${fragment} has no matching rule anchor`);
      }
    }
  }
  return errors;
}
