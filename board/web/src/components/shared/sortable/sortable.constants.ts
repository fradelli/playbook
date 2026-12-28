import { KeyboardSensor, PointerActivationConstraints, PointerSensor } from "@dnd-kit/dom";
import type { SortableTransition } from "@dnd-kit/dom/sortable";

const IGNORED_TARGETS = '[data-no-drag],input,select,textarea,[role="checkbox"],[role="dialog"],[role="menu"]';

/** The Kaizen schedule uses the same values, so a person drags in the same way in both. */
export const SENSORS = [
  PointerSensor.configure({
    // The handle is only for the keyboard. A pointer holds the card anywhere.
    activatorElements: (source) => [source.element],
    activationConstraints: (event) =>
      event.pointerType === "touch"
        ? [new PointerActivationConstraints.Delay({ value: 250, tolerance: 5 })]
        : [new PointerActivationConstraints.Distance({ value: 6 })],
    preventActivation: ({ target }) => target instanceof Element && target.closest(IGNORED_TARGETS) !== null,
  }),
  KeyboardSensor.configure({
    keyboardCodes: {
      start: ["Space"],
      cancel: ["Escape"],
      end: ["Space", "Enter", "Tab"],
      up: ["ArrowUp"],
      down: ["ArrowDown"],
      left: ["ArrowLeft"],
      right: ["ArrowRight"],
    },
  }),
];

/** The package skips it for a person who prefers less motion. */
export const TRANSITION: SortableTransition = { duration: 250, easing: "cubic-bezier(0.25, 1, 0.5, 1)" };

export const INSTRUCTIONS =
  "Press Space to pick up the card. The arrow keys move it to another place or column. Space drops it, and Escape cancels.";
