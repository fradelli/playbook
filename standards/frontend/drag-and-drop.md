# Drag and drop

Applies to every screen of a Fradelli project where a person drags something. The Kaizen schedule and the Playbook board follow it, so the gesture is the same in every product.

## Library

- Use `@dnd-kit/react` with `@dnd-kit/dom`, at an exact version, because the package is still before 1.0. Do not use the drag events of the browser or the older `@dnd-kit/core`.
- Use `DragProvider`, `DRAG_TRANSITION`, `dragItemClassName`, `dropTargetClassName`, and `DragCopy` of `@fradelli/ui/drag-and-drop`, from 0.12.0. They hold the gestures, the motion, and the look of this page, so do not configure the sensors again. The Kaizen schedule still has its own copy of the same values until it updates the package.
- Start from the closest example: a list or columns of cards from `board/web/src/components/shared/sortable/` of the playbook, and a time grid from `schedule-interactions` of Kaizen.
- Move the sortable lists to `@fradelli/ui` when a second product needs them, under the [component admission](https://github.com/fradelli/design-system/blob/main/docs/governance/component-admission.md) of the design system. Do not copy them.

## Gestures

| Input | Starts | Ends |
| --- | --- | --- |
| Mouse | After 6 px | Release |
| Touch | After 250 ms, with at most 5 px of movement, so a swipe scrolls | Release |
| Keyboard | Space on the handle | Space, Enter, or Tab |

- Escape cancels, and the item returns to its place.
- A click still opens the item. Fields, menus, and buttons inside it do not start a drag; mark them with `data-no-drag`.
- The arrow keys move by places, not by pixels.

## Preview

- Show where the item goes before the drop: an outline of the same size, and the other items make room.
- Say in the outline what else the place changes, such as a priority.
- Move the other items in 250 ms with `cubic-bezier(0.25, 1, 0.5, 1)`, and without motion for a person who prefers less.
- After the drop, keep the item in its new place while the server answers. When the server refuses, return it and say why.

## Access

- Every drag has another way without dragging, such as a menu.
- A live region says each place, the drop, and the cancel.
- After a drop by keyboard, the focus stays on the item.

## Content policy

The package adds `<style>` elements to the page. A project with a strict content policy accepts them by their hash, as `board/api/src/Board.Api/WebApp/WebAppSetup.cs` does, and does not accept every inline style.

## Tests

- Browser tests cover the top, the middle, and the end of a list, another list, a cancel, and a refusal, with a reload after a saved drop.
- They cover mouse, touch, and keyboard.
