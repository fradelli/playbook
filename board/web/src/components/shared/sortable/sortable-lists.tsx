import { Accessibility, type DragDropManager, Feedback } from "@dnd-kit/dom";
import { isSortable } from "@dnd-kit/dom/sortable";
import { DragDropProvider, DragOverlay, useDragDropManager, useDragDropMonitor } from "@dnd-kit/react";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { INSTRUCTIONS, SENSORS } from "./sortable.constants";
import { getNextPlace, type Place } from "./sortable.utils";

type Gestures = {
  /** The lists in the order of the screen, for the left and right keys. */
  lists: readonly string[];
  /** Changes when the lists get another size without a move, such as when one opens. */
  layout?: unknown;
  onStart: (id: string) => void;
  /** Receives null when the card is outside every list. */
  onMove: (id: string, place: Place | null) => void;
  onEnd: (id: string, isCanceled: boolean) => void;
};

type SortableListsProps = Gestures & {
  children: ReactNode;
  /** The card that follows the pointer. */
  renderHeld: (id: string) => ReactNode;
  /** Where the held card is now, for a screen reader. Empty when nobody holds one. */
  placeText: string;
};

const isByKeyboard = (manager: DragDropManager) => manager.dragOperation.activatorEvent instanceof KeyboardEvent;

/** One list for every render: the package registers its plugins again when they change. */
const PLUGINS = [
  // The live region below says each place, so the package only gives the instructions.
  Accessibility.configure({ screenReaderInstructions: { draggable: INSTRUCTIONS }, announcements: {} }),
  // By keyboard the card itself moves, and no copy follows a pointer.
  Feedback.configure({ feedback: (_source, manager) => (isByKeyboard(manager) ? "none" : "default") }),
];

function getCards(manager: DragDropManager, list: string) {
  const { source } = manager.dragOperation;

  return [...manager.registry.draggables].filter(
    (card) => isSortable(card) && card.sortable.group === list && card.id !== source?.id,
  );
}

/** Counts the cards above the pointer in the list under it. */
function findPlace(manager: DragDropManager, pointerY: number): Place | null {
  const { target } = manager.dragOperation;
  const list = isSortable(target) ? target.sortable.group : target?.id;

  if (list === undefined) {
    return null;
  }

  const above = getCards(manager, String(list)).filter(({ element }) => {
    const { top, height } = element?.getBoundingClientRect() ?? { top: Infinity, height: 0 };

    return top + height / 2 < pointerY;
  });

  return { list: String(list), index: above.length };
}

/** Follows the gesture. The page owns the order of the cards, so it can refuse a place or keep a card in its own. */
function SortableGestures({ lists, layout, onStart, onMove, onEnd }: Gestures) {
  const manager = useDragDropManager();
  const pointerY = useRef(0);

  const follow = () => {
    const source = manager?.dragOperation.source;

    if (manager && source && manager.dragOperation.status.dragging && !isByKeyboard(manager)) {
      onMove(String(source.id), findPlace(manager, pointerY.current));
    }
  };

  /** The package moves a card by pixels. Here an arrow key moves it by places. */
  const step = (event: KeyboardEvent) => {
    const source = manager?.dragOperation.source ?? null;

    if (manager && isSortable(source) && manager.dragOperation.status.dragging && isByKeyboard(manager)) {
      const { group, index } = source.sortable;
      const sizes = lists.map((id) => ({ id, size: getCards(manager, id).length }));
      const place = getNextPlace({ list: String(group), index }, event.key, sizes);

      if (event.key.startsWith("Arrow")) {
        event.preventDefault();
      }

      if (place) {
        onMove(String(source.id), place);
      }
    }
  };

  const latest = useRef({ follow, step });
  useLayoutEffect(() => {
    latest.current = { follow, step };
  });

  // The cards move under a pointer that stands still when the page scrolls or a list opens.
  useEffect(() => {
    const onScroll = () => latest.current.follow();
    const onKeyDown = (event: KeyboardEvent) => latest.current.step(event);
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("keydown", onKeyDown, { capture: true });

    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, []);
  useEffect(() => latest.current.follow(), [layout]);

  useDragDropMonitor({
    onDragStart: ({ operation: { source, position } }) => {
      if (source) {
        pointerY.current = position.current.y;
        onStart(String(source.id));
      }
    },
    onDragMove: ({ nativeEvent }) => {
      if (nativeEvent instanceof PointerEvent) {
        pointerY.current = nativeEvent.clientY;
        follow();
      }
    },
    onDragOver: (event) => {
      event.preventDefault();
      follow();
    },
    onDragEnd: ({ operation: { source }, canceled }) => {
      if (source) {
        onEnd(String(source.id), canceled);
      }
    },
  });

  return null;
}

/** Lists whose cards change places by mouse, touch, and keyboard. The other cards make room while a person moves one. */
export function SortableLists({ children, renderHeld, placeText, onEnd, ...gestures }: SortableListsProps) {
  const [isCanceled, setIsCanceled] = useState(false);

  return (
    <DragDropProvider
      sensors={SENSORS}
      plugins={(defaults) => [
        ...defaults.filter((plugin) => plugin !== Accessibility && plugin !== Feedback),
        ...PLUGINS,
      ]}
    >
      <SortableGestures
        {...gestures}
        onEnd={(id, wasCanceled) => {
          setIsCanceled(wasCanceled);
          onEnd(id, wasCanceled);
        }}
      />
      {children}
      <p role="status" className="sr-only">
        {placeText || (isCanceled && "Canceled. The card is where it was.")}
      </p>
      <DragOverlay>
        {({ id, manager }) => (manager && isByKeyboard(manager) ? null : renderHeld(String(id)))}
      </DragOverlay>
    </DragDropProvider>
  );
}
