---
id: KZ-E06-T66
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T65, KZ-E10-T15]
---

# Order programs by dragging, with the main one at the top

## Objective

A user drags a program in the list, and the program at the top becomes the main one.

## Context

- The main program is always first. "Definir como principal" in the menu of the card changes it after a confirmation that names the program it replaces.
- Changing the main program changes the next dates of the schedule. Recorded workouts do not change.
- A nutrition program that is not complete cannot be the main one.
- The database has no order for the programs.

## Decisions

- 2026-12-31, owner: dragging the card of a program to the top makes it the main program, with the same card and gestures as the workouts.
- 2026-12-31, owner: the app saves the order that the person makes by dragging. This replaces the rule of 2026-12-27 (Q-29), which put the last changed program first.
- 2026-12-31, owner: a drop at the top keeps the confirmation before the main program changes, because the change reaches the schedule.
- 2027-01-01, implementation: a new program enters right below the main one. The order is saved in an optional `position` column of `training_plan` and `nutrition_plan`, because every program has its row there.

## Inputs

- `fradelli/playbook: projects/kaizen/business-rules/programs.md`: the rules of the main program and of the order of the list.
- `docs/product/telas/planos.md`: section 2.
- `docs/architecture/TARGET-ARCHITECTURE.md`: sections "Server Actions", "Transações e concorrência", "Organização do Prisma e configuração de banco", and "Migrations".
- `src/components/shared/plan-list/`: the list of both kinds of program.
- `src/features/training/application/manage-training-plans.ts` and `src/features/nutrition/data/prisma-nutrition-plan-repository.ts`: the activation.
- `src/features/training/ui/components/sortable-list/` and `sortable-row/`, as KZ-E10-T15 leaves them.

## Deliverables

- The drag in the lists of training and nutrition programs, with the sortable list shared by both features.
- The saved order: its column, a migration that keeps the order of today, and a rollback.
- Tests, messages in `pt-BR` and `en`, the business rules, `docs/product/telas/planos.md`, and a `CHANGELOG.md` entry.

## Subtasks

- [x] Choose where a new or duplicated program enters the order, and record it here.
- [ ] Share the sortable list outside the training feature.
- [ ] Make the drop at the top use the activation that exists, in one transaction with the order.

## Validation

- `pnpm run ci` passes, including the integration tests on a throwaway database.
- A browser check at 375 and 1280 px by mouse, touch, and keyboard, in both lists.

## Acceptance criteria

- [ ] After a program is dropped at the top, it is the main one, also after a reload.
- [ ] The other programs keep the order of the person after a reload, a rename, and a save.
- [ ] The drop at the top asks for confirmation and names the program that it replaces.
- [ ] A refused or canceled change returns the card to its place, and the main program does not change.
- [ ] An incomplete nutrition program dropped at the top shows the reason and returns to its place.
- [ ] With a search in the field, the cards do not drag, because the list is not complete.
- [ ] The keyboard and the menu do the same as the drag.

## Out of scope

- Moving workouts from one program to another.

## Rollback

Revert the pull request. The new columns stay unused until their own removal.

## Result

Not started.
