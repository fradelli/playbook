import { useDragDropManager } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { DRAG_TRANSITION } from "@fradelli/ui/drag-and-drop";
import { useCallback, useEffect, useRef } from "react";

type SortableCard = { id: string; list: string; index: number; isDisabled?: boolean };

/**
 * One card of `SortableLists`. `ref` goes on the card, and `handleRef` on a button inside it that the keyboard uses.
 * `held` says how a person holds the card.
 */
export function useSortableCard({ id, list, index, isDisabled = false }: SortableCard) {
  const manager = useDragDropManager();
  const element = useRef<HTMLElement | null>(null);
  const handle = useRef<HTMLButtonElement | null>(null);
  const { ref, handleRef, isDragSource } = useSortable({
    id,
    index,
    group: list,
    disabled: isDisabled,
    transition: DRAG_TRANSITION,
    // The page keeps the order, so the package does not move the elements by itself.
    plugins: [],
  });
  const isByKeyboard = isDragSource && manager?.dragOperation.activatorEvent instanceof KeyboardEvent;

  // In another list the card is a new element, which has no focus yet.
  useEffect(() => {
    if (isByKeyboard) {
      handle.current?.focus({ preventScroll: true });
      element.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [isByKeyboard, list, index]);

  const setElement = useCallback(
    (node: HTMLElement | null) => {
      element.current = node;
      ref(node);
    },
    [ref],
  );
  const setHandle = useCallback(
    (node: HTMLButtonElement | null) => {
      handle.current = node;
      handleRef(node);
    },
    [handleRef],
  );

  return {
    ref: setElement,
    handleRef: setHandle,
    held: isByKeyboard ? ("keyboard" as const) : isDragSource ? ("pointer" as const) : null,
  };
}
