---
id: KZ-E06-T40
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T32]
---

# Add duplicating and deactivating programs to the program list

## Objective

Let a user duplicate a program, leave no program active, and find the last changed programs first.

## Decisions

- 2026-12-27, owner: approved in Q-02, Q-11, and Q-29 of the training rules review.
- 2026-12-31: the order below can change. [KZ-E06-T66](T66-order-programs-by-dragging.md) asks the owner whether the order made by dragging replaces it. Do not implement the order before that answer.
- 2026-12-24, owner (KZ-E06-T32): workout and nutrition programs use the same card and behavior, so the three changes reach both lists.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/09-open-questions.md` — Q-02, Q-03, Q-11, and Q-29.
- `src/components/shared/plan-list/` — the shared list and its "⋯" menu.
- `src/features/training/application/list-training-plans.ts` — the current order.
- `src/features/training/application/manage-training-plans.ts` — activation and deletion.
- `src/features/nutrition/data/prisma-nutrition-plan-repository.ts` — the same actions for nutrition programs.

## Expected behavior

- The active program comes first, then the last changed one.
- "Duplicar programa" creates an inactive copy with its warm-ups and weekly schedule, and no recorded workout.
- "Desativar" asks for confirmation and says that the schedule stops receiving workouts of the program. Recorded workouts stay.

## Deliverables

- Use cases and Server Actions to duplicate and deactivate a program, in both lists.
- The new order of the list.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the use cases and Server Actions.
- [ ] Add the menu actions and the order.
- [ ] Add messages, tests, and the CHANGELOG entry.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] A duplicated program has the same workouts, warm-ups, sets, and weekly schedule, and changing it leaves the original unchanged.
- [ ] After "Desativar", no program is active and every recorded workout is still readable.
- [ ] Renaming or saving an inactive program moves it to the first place after the active one.

## Out of scope

- Archiving programs.
- Saved future activities after deactivating: KZ-E06-T13.

## Result

Not started.
