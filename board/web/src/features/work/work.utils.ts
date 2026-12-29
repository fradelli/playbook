import type { Project, WorkItemSummary } from "@/api/work";
import type { ResolveLink } from "@/components/shared/markdown/markdown";
import type { GetItemAddress } from "./item-address";

const REPOSITORY = "https://github.com/fradelli/playbook/blob/main/";
const ITEM_FILE = /^projects\/([^/]+)\/epics\/(E\d+)-[^/]+\/(?:README|(T\d+)-[^/]+)\.md$/;

export const isFinished = ({ status }: Pick<WorkItemSummary, "status">): boolean =>
  status === "done" || status === "cancelled";

/** Tells whether a search is the ID of an item, new such as `KZ-1` or old such as `KZ-E06-T36`. */
export const isItemKey = (text: string): boolean => /^[a-z]{2}-(\d+|e\d+(-t\d+)?)$/i.test(text.trim());

export const count = (amount: number, singular: string, plural = `${singular}s`): string =>
  `${amount} ${amount === 1 ? singular : plural}`;

/** Breaks a text into lines, because the text of a drawing does not wrap by itself. The last line may be cut. */
export function wrapText(text: string, length: number, limit: number): string[] {
  const words = text.replaceAll("`", "").split(/\s+/);
  const lines: string[] = [];

  while (lines.length < limit - 1 && words.length > 0) {
    let line = "";

    while (words[0] && `${line} ${words[0]}`.trim().length <= length) {
      line = `${line} ${words.shift()}`.trim();
    }

    lines.push(line);
  }

  const rest = words.join(" ");

  return [...lines, rest.length > length ? `${rest.slice(0, length - 1).trimEnd()}…` : rest].filter(Boolean);
}

/** The file that the branch and the next action of an imported item came from. */
export const getCheckpointPath = (project: string): string => `projects/${project}/ACTIVE.md`;

/** Resolves the links of a text that came from a file of the playbook, where they are relative to that file. */
export function createLinkResolver(
  sourcePath: string | null | undefined,
  projects: readonly Project[],
  getItemAddress: GetItemAddress,
): ResolveLink {
  const base = new URL(sourcePath ?? "", "https://playbook.invalid/");

  return (href) => {
    if (href.startsWith("#") || !URL.canParse(href, base)) {
      return null;
    }

    const url = new URL(href, base);

    if (url.origin !== base.origin) {
      return url.protocol === "https:" ? url.href : null;
    }

    const path = url.pathname.slice(1);
    const [, slug, epic, task] = ITEM_FILE.exec(decodeURI(path)) ?? [];
    const prefix = projects.find((project) => project.slug === slug)?.prefix;

    return prefix ? getItemAddress([prefix, epic, task].filter(Boolean).join("-")) : `${REPOSITORY}${path}${url.hash}`;
  };
}

const MOST_KEYS = 3;

/** Names the items that this one waits for, up to three, and counts the rest. */
export function describeWaitsFor({ waitsFor }: Pick<WorkItemSummary, "waitsFor">): string {
  const others = waitsFor.length - MOST_KEYS;

  return waitsFor.slice(0, MOST_KEYS).join(", ") + (others > 0 ? ` and ${others} more` : "");
}

/** Says in one sentence what an open item waits for, or that nothing holds it. */
export function describeReadiness(item: WorkItemSummary): string | null {
  if (isFinished(item) || item.type === "epic") {
    return null;
  }

  const reasons = [
    item.waitsFor.length > 0 && `waits for ${describeWaitsFor(item)}`,
    item.openConditions > 0 && `has ${count(item.openConditions, "open condition")}`,
  ].filter(Boolean);

  if (item.canStart) {
    return reasons.length > 0 ? `It can start, and ${reasons.join(" and ")} before it ends.` : "It can start now.";
  }

  if (reasons.length > 0) {
    return `It ${reasons.join(" and ")}.`;
  }

  return item.status === "planned" ? "Nothing holds it. It becomes ready when the owner decides." : null;
}

/** What a list says about an item under its title: what it waits for, and who has it. */
export function describeNote(item: WorkItemSummary): string {
  const keys = describeWaitsFor(item);
  const { openConditions, assignee } = item;

  return [
    keys && `Waits for ${keys}`,
    openConditions > 0 && count(openConditions, "open condition"),
    assignee && `Assigned to ${assignee}`,
  ]
    .filter(Boolean)
    .join(" · ");
}
