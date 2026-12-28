import type { WorkItemDependencies } from "@/api/work";

export const NODE = { width: 252, height: 100 };
const COLUMN = 300;
const ROW = 130;
const MARGIN = 24;

type Position = { x: number; y: number };

/** Puts each item in a column after everything that it waits for. A cycle does not stop it. */
export function placeItems({ items, dependencies }: Pick<WorkItemDependencies, "items" | "dependencies">) {
  const prerequisites = Map.groupBy(dependencies, (dependency) => dependency.to);
  const columns = new Map<string, number>();
  const visiting = new Set<string>();

  const getColumn = (key: string): number => {
    const known = columns.get(key);

    if (known !== undefined || visiting.has(key)) {
      return known ?? 0;
    }

    visiting.add(key);
    const column = Math.max(0, ...(prerequisites.get(key) ?? []).map(({ from }) => getColumn(from) + 1));
    visiting.delete(key);
    columns.set(key, column);

    return column;
  };

  const sizes = new Map<number, number>();
  const positions = new Map<string, Position>();

  for (const { key } of items.toSorted((one, other) => one.key.localeCompare(other.key, "en", { numeric: true }))) {
    const column = getColumn(key);
    const row = sizes.get(column) ?? 0;
    sizes.set(column, row + 1);
    positions.set(key, { x: MARGIN + column * COLUMN, y: MARGIN + row * ROW });
  }

  return {
    positions,
    width: COLUMN * (Math.max(0, ...sizes.keys()) + 1),
    height: ROW * Math.max(1, ...sizes.values()) + MARGIN,
  };
}

/** Cuts a title in two lines, because the text of a drawing does not wrap by itself. */
export function splitTitle(title: string, length = 34): string[] {
  const words = title.replaceAll("`", "").split(/\s+/);
  let first = "";

  while (words[0] && `${first} ${words[0]}`.trim().length <= length) {
    first = `${first} ${words.shift()}`.trim();
  }

  const rest = words.join(" ");

  return [first, rest.length > length ? `${rest.slice(0, length - 1).trimEnd()}…` : rest].filter(Boolean);
}
