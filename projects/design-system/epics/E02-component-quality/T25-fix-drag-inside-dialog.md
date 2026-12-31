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

- [x] Add the story inside a `Dialog` and see it fail by mouse and touch.
- [x] Limit the ignored target to the element of the source.
- [x] Add the Changeset and publish the version.

## Validation

- `npx vitest run --project storybook src/stories/components/drag-and-drop` passes, with the new story and the existing ones.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] An item of a list inside a `Dialog` moves by mouse and by touch.
- [x] A press on a button with `data-no-drag`, a field, or a checkbox inside the item still does not start a drag.
- [x] The version with the fix is on public npm.

## Out of scope

- A sortable list in the package.
- The adoption in Kaizen, which is KZ-E10-T15.

## Result

Done on 2026-12-30: [design system PR #66](https://github.com/fradelli/design-system/pull/66), merged into `main` as `c994b03`, and published as `0.14.1` by [PR #68](https://github.com/fradelli/design-system/pull/68), `db27690`. Planning in playbook PR #215 (`4f5d7d0`).

- `keepsOwnPress` counts an ignored target only when the dragged item contains it.
- The stories `Inside Dialog` and `Inside Dialog Touch` failed before the fix and pass after it, with the four existing stories. The drag helper of the stories now sends each event to the element under the pointer.
- The stories cover a button with `data-no-drag`. A temporary story, not committed, showed that a text field and a checkbox inside the item do not start a drag inside a dialog, by mouse and by touch.
- GitHub CI passed `npm run ci` on both pull requests and on the merge commits.
- The owner authorized the merge of the version PR and the publication. [The publication run](https://github.com/fradelli/design-system/actions/runs/52881387536) also installed `0.14.1` from public npm without credentials.
- PR #66 waited for DS-E00-T15, because new advisories made the audit fail.
