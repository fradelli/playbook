---
id: KZ-E06-T46
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31]
---

# Change combined exercises to accept more than two

## Objective

Let a workout combine three or more exercises done in turns, such as a tri-set or a circuit.

## Decisions

- 2026-12-27, owner: approved in Q-14 of the training rules review.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/03-exercises-and-catalog.md` — EX-07.
- `src/features/training/domain/training-plan-composition.rules.ts` — `validateBlocks`.
- `src/features/training/application/format-training-exercise-block-label.ts` — the A and B labels.
- `prisma/migrations/20260926010000_validate_training_block_shape/migration.sql` — the database check.
- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T18-guide-combined-exercise-blocks.md` — the guided execution.

## Deliverables

- A database migration of the check, with rollback.
- The validation, the labels, and the program editor accepting more than two exercises.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Propose a maximum size to the owner.
- [ ] Write the database migration and change the validation.
- [ ] Change the labels and the editor, and add tests.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] A group of three exercises can be saved, and shows the labels A, B, and C in the workout.
- [ ] Existing groups of two are unchanged.

## Out of scope

- Guiding the turns during the workout: KZ-E06-T18.

## Result

Not started.
