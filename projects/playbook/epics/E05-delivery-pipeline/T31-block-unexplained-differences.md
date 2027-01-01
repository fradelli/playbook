---
id: PB-E05-T31
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Block a delivery with an unexplained difference

## Objective

`reuse-components` does not let a delivery pass when two uses of one component look or work differently without a decision of the owner.

## Context

- KZ-E06-T65 delivered one card for programs and workouts, and the corrected skill of PB-E05-T30 checked it. The owner opened the app and the cards were still different.
- The skill found one of the differences, wrote it in a report as waiting for the owner, and the delivery went on.

## Decisions

- 2026-12-31, owner: a skill that lets this pass is wrong, and needs a correction.
- 2026-12-31, owner: the card of a program and the card of a workout are the same component with the same functions.

## Inputs

- `docs/agents/workflows/reuse-components.md` and `standards/frontend/component-reuse.md`.
- `projects/kaizen/epics/E06-training-execution/T65-use-one-card-for-programs-and-workouts.md`.

## Deliverables

| Problem that passed | Correction |
| --- | --- |
| Each page wrote the sentence with the facts, one with icons and one without | Step 7 and the standard say that a ready sentence is ready content |
| Programs did not move, and workouts did | Step 7 compares the functions of each use, and the owner decides a difference |
| A workout lost its controls during a running workout, and a program kept them | Step 4 compares the locked state, with hover, focus, and dragging |
| The marker disappeared under the pointer, and the numbers did not show it | Step 6 compares images side by side |
| A known difference went out as a note | An open difference blocks the delivery |

## Subtasks

- [x] Correct the workflow and the standard, and keep the step numbers.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.

## Acceptance criteria

- [x] Each problem of the table has a correction in the skill or the standard.
- [x] The documents that cite the steps by number are still right.

## Out of scope

- The correction of the cards, in KZ-E06-T65 and KZ-E06-T66.
- An automatic check in the CI of the product.

## Result

The workflow and the standard are corrected, and the step numbers did not change.

**Not checked.** The corrected skill on a new delivery.
