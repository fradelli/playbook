import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Targets of the relative links in a Markdown text. Links inside code are examples, not links.
export function relativeLinks(text) {
  const prose = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)].map((match) => match[1]).filter((target) => !/^[a-z]+:/i.test(target));
}

export function brokenLinks(file) {
  return relativeLinks(readFileSync(file, "utf8")).filter((target) => !existsSync(resolve(dirname(file), target)));
}
