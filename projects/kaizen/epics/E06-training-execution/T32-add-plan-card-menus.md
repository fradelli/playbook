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

- [ ] Add the menu to the cards with design system components.
- [ ] Add delete and link use cases that keep recorded workouts.
- [ ] Add messages, tests, and the CHANGELOG entry.

## Validation

- `pnpm run ci` passes.
- Manual check on a local database, by mouse and keyboard.

## Acceptance criteria

- [ ] Each card ends in a "⋯" menu instead of the arrow.
- [ ] Deleting a workout or a plan keeps every recorded workout readable in history.
- [ ] Linking a warm-up to a workout shows it with that workout.
- [ ] Making a plan active from the list leaves exactly one active plan.

## Out of scope

- Archiving and duplicating plans.
- Reconciling future schedule activities after activation (KZ-E06-T13).

## Result

Not started.
