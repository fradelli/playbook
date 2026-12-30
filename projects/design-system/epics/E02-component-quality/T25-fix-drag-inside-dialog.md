---
id: DS-E02-T25
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
external: [Maintainer merges the version PR]
---

# Fix dragging an item inside a dialog

## Objective

A person drags an item of `DragProvider` with a mouse or a finger also when the whole list is inside a `Dialog`, a `Sheet`, or a menu.

## Context

- `keepsOwnPress` in `drag-sensors.ts` looks for `[role="dialog"]` and the other ignored targets in every ancestor of the pressed element. When the list is inside a dialog, it finds that dialog and refuses every drag.
- Found on 2026-12-30 by reading the code of `0.14.0`, while planning KZ-E10-T15. The running workout of Kaizen opens inside a `Dialog`. No browser test has reproduced it yet.
- The keyboard is not affected, because its sensor does not use `keepsOwnPress`.

## Decisions

- 2026-12-30, owner: fix it in the design system, before Kaizen adopts the module, instead of a local sensor in Kaizen.

## Inputs

- `src/components/drag-and-drop/drag-sensors.ts` — `IGNORED_TARGETS`, `keepsOwnPress`, and `preventActivation`, which also receives the dragged source.
- `src/stories/components/drag-and-drop/DragAndDrop.stories.tsx` — the `Mouse` and `Touch` stories to extend.

## Deliverables

- `drag-sensors.ts` that ignores a press only when the ignored target is inside the dragged item.
- A story with the list inside a `Dialog`, tested by mouse and touch.
- A patch Changeset.

## Subtasks

- [ ] Add the story inside a `Dialog` and see it fail by mouse and touch.
- [ ] Limit the ignored target to the element of the source.
- [ ] Add the Changeset and publish the version.

## Validation

- `npx vitest run --project storybook src/stories/components/drag-and-drop` passes, with the new story and the existing ones.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [ ] An item of a list inside a `Dialog` moves by mouse and by touch.
- [ ] A press on a button with `data-no-drag`, a field, or a checkbox inside the item still does not start a drag.
- [ ] The version with the fix is on public npm.

## Out of scope

- A sortable list in the package.
- The adoption in Kaizen, which is KZ-E10-T15.

## Result

Not started.
