---
id: PB-E05-T30
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Correct the reuse skill after its first delivery

## Objective

`reuse-components` finds the problems that it let pass in its first real delivery, KZ-E06-T65.

## Context

- KZ-E06-T65 followed the skill as written, and noted each step that was unclear, missing, or useless. Its Result has the summary.
- The old card could be compared with the new one only because the request asked for numbers before the code.

## Decisions

- 2026-12-31, owner: use KZ-E06-T65 to find what the skill needs, and correct it.

## Inputs

- `docs/agents/workflows/reuse-components.md`, `docs/agents/references/screen-continuity.js`, and `standards/frontend/component-reuse.md`.
- `projects/kaizen/epics/E06-training-execution/T65-use-one-card-for-programs-and-workouts.md`, section Result.

## Deliverables

| Problem in the first delivery | Correction |
| --- | --- |
| The comparison came after the code, when the old screen was gone | Step 5 measures before the code, and step 6 repeats the measurement |
| An unused page counted as a use of the card | Step 1 checks that a route opens each place |
| A card that receives ready icons and menus seemed shared | Step 7 and the standard say that this still builds the part |
| A workout without a name behaved in another way | Step 4 compares every state |
| Texts, types, and a hook stayed without use | Step 7 and the standard remove them |
| Step 2 did not apply, and step 5 repeated step 3 | Step 2 can be skipped, and step 3 includes the design system check |
| The probe reported a field that saves as a page that loads, and did not explain the scroll | It names what was loading and reports the height of the page |

## Subtasks

- [x] Correct the workflow and the standard, and keep the step numbers, because other documents cite steps 1 to 3 and 6 to 8.
- [x] Correct the probe, and run it in a browser.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- The probe runs on a page that keeps an element and on one that replaces it.

## Acceptance criteria

- [x] Each problem of the table has a correction in the skill, the standard, or the probe.
- [x] The probe still reports a replaced element, and names the element that was loading.
- [x] The documents that cite the steps by number are still right.

## Out of scope

- The start of a delivery whose task is still PLANNED, which belongs to the pipeline.
- The evidence format that the Kaizen check reads.

## Result

The workflow, the standard, `implement-change`, and the probe are corrected. The step numbers did not change.

- The probe ran in Chromium on six cases: kept, replaced, a field that saves, a skeleton, a page that gets shorter, and a missing selector. Each report was right.
- `npm run skill:check` and `npm run roadmap:check` pass, and so does each test file of `npm test`, run one process per file.
- Applied by reading to `ItemCard` of KZ-E06-T65, the corrected step 7 finds one more case: the training page passes the icons of the facts, so the card does not decide them. It waits for the owner, together with the choice of showing those icons on the program page.

**Not checked.** The corrected skill on a new delivery. The next one that changes the interface is KZ-E10-T15.
