// Checks that the roadmap viewer follows the design system.
// The viewer loads `tokens.generated.css` from one pinned fradelli/design-system tag (viewer/index.html)
// and keeps a local fallback in every `var(--fd-*, fallback)` of viewer/styles.css.
// This script reports when the pinned tag is older than the latest release, or when a fallback
// differs from the value of its token at the pinned tag.
// Usage: node scripts/design-system-check.mjs [--report <file>]
// Exit code: 0 in sync, 1 out of date, 2 when GitHub or jsDelivr can't be reached.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const DESIGN_SYSTEM_REPOSITORY = "fradelli/design-system";
const TOKENS_PATH = "src/styles/tokens.generated.css";
const TOKENS_LINK = /https:\/\/cdn\.jsdelivr\.net\/gh\/fradelli\/design-system@([^/"']+)\/src\/styles\/tokens\.generated\.css/g;

export const tokensUrl = (tag) => `https://cdn.jsdelivr.net/gh/${DESIGN_SYSTEM_REPOSITORY}@${tag}/${TOKENS_PATH}`;

// The one tag that viewer/index.html links. Zero or several links are an error.
export function parsePinnedTag(html) {
  const tags = [...html.matchAll(TOKENS_LINK)].map((match) => match[1]);
  if (tags.length !== 1) throw new Error(`viewer/index.html must link the token file exactly once; found ${tags.length}.`);
  return tags[0];
}

// `--fd-*` declarations of the token file, as written.
export function parseTokens(css) {
  const tokens = new Map();
  for (const match of css.matchAll(/(--fd-[a-z0-9-]+)\s*:\s*([^;]+);/g)) tokens.set(match[1], match[2].trim());
  return tokens;
}

// Replaces every `var(--fd-*)` reference with the final value. A reference to a variable the
// token file doesn't define (such as `--font-ibm-plex-sans`) stays as written.
export function resolveToken(name, tokens, trail = new Set()) {
  const value = tokens.get(name);
  if (value === undefined || trail.has(name)) return undefined;
  trail.add(name);
  const resolved = value.replace(/var\((--fd-[a-z0-9-]+)\)/g, (whole, reference) => resolveToken(reference, tokens, trail) ?? whole);
  trail.delete(name);
  return resolved;
}

// Every `var(--fd-name, fallback)` in a style sheet, with nested parentheses in the fallback.
export function parseFallbacks(css) {
  const fallbacks = [];
  const pattern = /var\((--fd-[a-z0-9-]+)\s*,/g;
  for (let match = pattern.exec(css); match; match = pattern.exec(css)) {
    let depth = 1;
    let index = pattern.lastIndex;
    for (; index < css.length && depth > 0; index += 1) {
      if (css[index] === "(") depth += 1;
      if (css[index] === ")") depth -= 1;
    }
    fallbacks.push({ name: match[1], fallback: css.slice(pattern.lastIndex, index - 1).trim() });
  }
  return fallbacks;
}

const normalize = (value) => value.toLowerCase().replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim();

// A fallback that itself uses `var()` can't be compared; it is listed as skipped.
export function compareFallbacks(fallbacks, tokens) {
  const result = { differ: [], missing: [], skipped: [] };
  for (const { name, fallback } of fallbacks) {
    const expected = resolveToken(name, tokens);
    if (expected === undefined) result.missing.push({ name, fallback });
    else if (/var\(/.test(fallback) || /var\(/.test(expected)) result.skipped.push({ name, fallback });
    else if (normalize(fallback) !== normalize(expected)) result.differ.push({ name, fallback, expected });
  }
  return result;
}

// `v0.7.0` → [0, 7, 0]. Compares release tags by their numbers.
const versionParts = (tag) => tag.replace(/^v/, "").split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);

export function isOlder(pinned, latest) {
  const [a, b] = [versionParts(pinned), versionParts(latest)];
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    if ((a[index] ?? 0) !== (b[index] ?? 0)) return (a[index] ?? 0) < (b[index] ?? 0);
  }
  return false;
}

export function report({ pinned, latest, comparison }) {
  const lines = [];
  const behind = isOlder(pinned, latest);
  if (behind) {
    lines.push(`The viewer pins \`${pinned}\`, but the latest design system release is \`${latest}\`.`);
    lines.push("", `Update the tag in \`viewer/index.html\`, then align the fallbacks in \`viewer/styles.css\` with ${tokensUrl(latest)}.`);
  }
  if (comparison.differ.length || comparison.missing.length) {
    lines.push("", `Fallbacks in \`viewer/styles.css\` that don't match \`${pinned}\`:`, "");
    for (const item of comparison.differ) lines.push(`- \`${item.name}\`: fallback \`${item.fallback}\`, token \`${item.expected}\``);
    for (const item of comparison.missing) lines.push(`- \`${item.name}\`: not defined at \`${pinned}\``);
  }
  const inSync = !behind && !comparison.differ.length && !comparison.missing.length;
  if (inSync) lines.push(`The viewer follows \`${pinned}\`, the latest release, and every fallback matches.`);
  return { inSync, text: `${lines.join("\n").trim()}\n` };
}

async function fetchText(url, headers = {}) {
  const response = await fetch(url, { headers: { "user-agent": "fradelli-playbook-design-system-check", ...headers } });
  if (!response.ok) throw new Error(`${url} answered ${response.status}.`);
  return response.text();
}

async function latestRelease() {
  const headers = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const body = await fetchText(`https://api.github.com/repos/${DESIGN_SYSTEM_REPOSITORY}/releases/latest`, headers);
  return JSON.parse(body).tag_name;
}

async function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const reportArgument = process.argv.indexOf("--report");
  const pinned = parsePinnedTag(readFileSync(resolve(root, "viewer/index.html"), "utf8"));
  const fallbacks = parseFallbacks(readFileSync(resolve(root, "viewer/styles.css"), "utf8"));

  let latest;
  let tokens;
  try {
    [latest, tokens] = await Promise.all([latestRelease(), fetchText(tokensUrl(pinned)).then(parseTokens)]);
  } catch (error) {
    process.stderr.write(`design-system-check: ${error.message}\n`);
    process.exit(2);
  }

  const comparison = compareFallbacks(fallbacks, tokens);
  const { inSync, text } = report({ pinned, latest, comparison });
  process.stdout.write(text);
  process.stdout.write(`(${fallbacks.length} fallbacks, ${comparison.skipped.length} skipped because they use var())\n`);
  if (reportArgument > -1) writeFileSync(process.argv[reportArgument + 1], text);
  process.exit(inSync ? 0 : 1);
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) await main();
