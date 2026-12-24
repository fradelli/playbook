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

- [ ] Write the tests and see them fail without the fixes.
- [ ] Read the list color of archived tasks.
- [ ] Separate a move from a resize in the form and in the server.
- [ ] Run the gates, check the scenarios in a browser, and get an independent review.

## Validation

- `pnpm run ci` passes in CI, with the PostgreSQL integration tests.
- `tests/integration/schedule-block-edits.test.ts` fails without the fixes and passes with them.
- Each scenario of the acceptance criteria is checked in a browser.

## Acceptance criteria

- [ ] A block with a past reservation of an archived task is deleted, and the reservation keeps its time and gets the color of the list.
- [ ] Changing only the start of a block keeps a linked activity that fits it, without a dialog.
- [ ] Changing both edges asks about the items, and the final interval decides which activities stay linked.

## Out of scope

- The checkbox of an archived task, and moving its past reservation to a future date.
- Deleting a block with no time that holds reservations outside its old interval.
- The keyboard gesture, which resizes a block with items when its duration changes, even after moving it.
- The other findings of the sweep.

## Result

Not started.
