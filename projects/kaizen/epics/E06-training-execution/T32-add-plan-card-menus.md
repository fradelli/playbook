---
id: KZ-E06-T32
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29]
---

# Add the "⋯" menus to plan and workout cards

## Objective

Replace the arrow on each card with a "⋯" menu that deletes workouts, links or deletes warm-ups, and deletes or activates plans, keeping the history of workouts already done.

## Context

- Split from [KZ-E06-T29](T29-create-and-edit-training-plans.md) by owner decision of 2026-12-15. KZ-E06-T29 delivered the editable data model, the use cases, and `saveTrainingPlanAction` (Kaizen PR #124).
- Owner decision of 2026-12-14: the menu is built only from design system components and icons.
- KZ-E12-T30 gives training and nutrition the same plan card, with "Tornar ativo" working and "Excluir" unavailable. Deleting a plan arrives here for both lists, in the shared `PlanList`.

## Decisions

- 2026-12-25, owner: the owner started this task.
- 2026-12-25, owner: the active plan cannot be deleted; the person makes another plan active first. The server enforces it inside the transaction, because activation may race with deletion, and the interface explains it.
- 2026-12-24, owner (still in force): the "⋯" button stays in the top right corner of the card, with "Tornar ativo" and "Excluir"; training and nutrition use exactly the same card and behavior; existing components and the design system are reused; choice lists use the native select.
- 2026-12-25, agent (conservative choice): deleting a plan hides it and keeps every row. An additive, nullable `deleted_at` column on `training_plan` and `nutrition_plan` marks the deletion, so workouts, meals, notes, and schedule entries that refer to its versions stay readable. A deleted plan leaves the lists, its address, activation, rename, and save.
- 2026-12-25, agent (conservative choice): a workout in progress from a deleted plan keeps its execution, because executions refer to versions; a new workout cannot start, because starting requires the active plan. Future schedule entries keep referring to their versions and still render; reconciling them stays with KZ-E06-T13.
- 2026-12-25, agent (conservative choice): a re-import of a deleted plan ID finds the row with `deleted_at` set and the plan stays hidden. Deleting from the training plan page opens `/plans`.
- 2026-12-25, agent (conservative choice): deleting the active plan, or deleting or linking a workout of the active plan, stays enabled in the menu and opens a notice, like the incomplete-plan notice of nutrition activation, instead of a disabled item.
- 2026-12-25, agent (conservative choice): deleting or linking a warm-up saves a new composition of the plan through the existing save, so the active plan refuses it as it refuses any edit, and earlier versions stay for the workouts recorded with them.
- 2026-12-25, agent (conservative choice): a linked warm-up becomes the first of the workout, because starting a workout suggests the first one; the others stay available.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `src/features/training/ui/` and `src/app/plans/`: the plan list and plan page from KZ-E06-T30.
- `src/features/training/application/`: the save use case from KZ-E06-T29.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- On the plan page, a workout card menu deletes the workout, and a warm-up card menu links the warm-up to a workout or deletes it.
- On the Plans page, a plan card menu deletes the plan or makes it active.
- Deleting asks for confirmation and keeps the history of workouts already done.

## Deliverables

- The menus on plan, workout, and warm-up cards, with their use cases and Server Actions.
- `pt-BR` and `en` messages, tests, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Add the menu to the cards with design system components.
- [x] Add delete and link use cases that keep recorded workouts.
- [x] Add messages, tests, and the CHANGELOG entry.

## Validation

- `pnpm run ci` passes.
- Manual check on a local database, by mouse and keyboard.

## Acceptance criteria

- [x] Each card ends in a "⋯" menu instead of the arrow.
- [x] Deleting a workout or a plan keeps every recorded workout readable in history.
- [x] Linking a warm-up to a workout shows it with that workout.
- [x] Making a plan active from the list leaves exactly one active plan.

## Out of scope

- Archiving and duplicating plans.
- Reconciling future schedule activities after activation (KZ-E06-T13).

## Result

Done on 2026-12-25: [Kaizen PR #146](https://github.com/fradelli/nextjs-kaizen-app/pull/146), squash-merged into `developer` as `1fb5944`; all seven CI checks passed on the merged head. Planning in playbook PR #165. An independent agent review approved it.

- Unit tests 1054 of 1054, integration tests 172 of 172 on a disposable database, and the build pass.
- Checked in Chromium at 375 px and 1280 px: deleting from both lists, the notice of the active plan, deleting a workout, linking a warm-up, and the return of focus in the lists.
- The browser check found two defects, both fixed. Changing the workouts of an imported plan without a name failed; the plan now stays without a name. Linking a warm-up to a workout that already had one changed nothing; the linked one is now first, so it is the one suggested.
- The review of the final diff found one more defect, fixed: importing again could activate a deleted nutrition plan when no plan was active. The import now skips deleted plans.
- Known gap: after a workout is deleted on the plan page, the keyboard focus returns to the start of the page.
