---
id: KZ-E11-T12
epic: KZ-E11
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Keep the items of an edited or deleted schedule block

## Objective

Editing the times of a block in the form, or deleting it, treats its linked items by the approved product rules.

## Context

A sweep of `developer` on 2026-12-21 reproduced two defects on PostgreSQL, still present on `d91372e`:

- Archiving a task keeps its past reservations. Deleting the block of one of them with "keep", or moving that reservation out of the block, is refused, because the color of the list is read only from active tasks and lists.
- In the activity form, changing only the start is saved as a move with the old duration followed by a resize. An activity that still fits the final interval loses its link, and "shift" moves items although only one edge changed.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`d91372e`).

- `docs/product/telas/agenda-regras-de-produto.md`: changing the start of a block, gestures, and dialogs.
- `docs/architecture/TARGET-ARCHITECTURE.md`: boundaries, transactions, and concurrency.
- `src/features/schedule/data/schedule-activity-writer.ts` and `schedule-activity-links.ts`: edits, moves, and links.
- `src/features/schedule/data/schedule-write.utils.ts`: color of an independent reservation.
- `src/features/schedule/ui/components/schedule-activity-editor/`: activity form.

## Expected behavior

- A block with a past reservation of an archived task is deleted with "keep". The reservation stays, independent, with the color of its list.
- In the form, changing only the start or only the end is a resize: no dialog, items keep times and links, and a change that would cut an item is refused.
- Changing both is a move that asks about the linked items. When keeping, the final interval decides which activities stay linked. When shifting, a new duration that would cut an item is refused.
- Offline behavior does not change: no new screen or write is added.

## Deliverables

- The two fixes, with PostgreSQL integration tests and component tests.
- Updates to the product rules and `CHANGELOG.md` in Kaizen.

## Subtasks

- [x] Write the tests and see them fail without the fixes.
- [x] Read the list color of archived tasks.
- [x] Separate a move from a resize in the form and in the server.
- [x] Run the gates, check the scenarios in a browser, and get an independent review.

## Validation

- `pnpm run ci` passes in CI, with the PostgreSQL integration tests.
- `tests/integration/schedule-block-edits.test.ts` fails without the fixes and passes with them.
- Each scenario of the acceptance criteria is checked in a browser.

## Acceptance criteria

- [x] A block with a past reservation of an archived task is deleted, and the reservation keeps its time and gets the color of the list.
- [x] Changing only the start of a block keeps a linked activity that fits it, without a dialog.
- [x] Changing both edges asks about the items, and the final interval decides which activities stay linked.

## Out of scope

- The checkbox of an archived task, and moving its past reservation to a future date.
- Deleting a block with no time that holds reservations outside its old interval.
- The keyboard gesture, which resizes a block with items when its duration changes, even after moving it.
- The other findings of the sweep.

## Result

Done on 2026-12-24: [Kaizen PR #134](https://github.com/fradelli/nextjs-kaizen-app/pull/134), squash-merged into `developer` as `03f0511`; all seven CI checks passed on the merged head `51a0743`, which includes the six pull requests merged into `developer` in the meantime. Planning in playbook PR #146.

- Without the fixes, five of the first six integration tests and the two new form tests failed. The sixth covers a shift that already worked. A test of a linked activity edited in the form was added after the review and was not run without the fixes.
- Three temporary scenarios passed in Chromium on the production build with PostgreSQL 18, at desktop size, before the last update from `developer`. Phone width was not checked.
- An independent agent review approved the change, and a second one approved the adjustments made after it.
- When a move keeps the times, an activity outside the final interval becomes independent. Some of these edits were refused before.
- Still open, with no task: the past reservation of an archived task can be dragged to a future date, now also out of its block; and the keyboard gesture resizes a block with items when its duration changes, even after moving it.
