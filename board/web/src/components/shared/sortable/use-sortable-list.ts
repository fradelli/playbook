import { useDroppable } from "@dnd-kit/react";

/** Lets a list of `SortableLists` receive cards, also when it is empty. */
export function useSortableList(id: string) {
  const { ref } = useDroppable({ id });

  return { ref };
}
