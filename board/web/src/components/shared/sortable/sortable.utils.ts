/** Where a card is, or goes: the list, and how many cards are before it. */
export type Place = { list: string; index: number };

type ListSize = { id: string; size: number };

/**
 * Returns the place one step away for an arrow key, or null when there is none. The size of a list does not count the
 * card that moves.
 */
export function getNextPlace({ list, index }: Place, key: string, lists: readonly ListSize[]): Place | null {
  const current = lists.findIndex(({ id }) => id === list);

  switch (key) {
    case "ArrowUp":
      return index > 0 ? { list, index: index - 1 } : null;
    case "ArrowDown":
      return index < (lists[current]?.size ?? 0) ? { list, index: index + 1 } : null;
    case "ArrowLeft":
    case "ArrowRight": {
      const next = lists[current + (key === "ArrowLeft" ? -1 : 1)];

      return next && current >= 0 ? { list: next.id, index: Math.min(index, next.size) } : null;
    }
    default:
      return null;
  }
}
