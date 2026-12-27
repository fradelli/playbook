---
id: KZ-E06-T42
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T13, KZ-E06-T31, KZ-E06-T41]
---

# Add editing of the active program

## Objective

Let a user edit the active program when no workout is running.

## Context

- KZ-E06-T29 refuses every edit of the active program until the server knows about running workouts and future activities are reconciled.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/01-plans.md` — PL-03.
- `src/features/training/data/prisma-training-plan-composition-repository.ts` — the refusal `active_plan`.
- `src/features/training/application/edit-training-plan-workouts.ts` — deleting and linking workouts.
- `docs/product/telas/planos.md` — section 3.

## Expected behavior

- While a workout is running or paused, saving is refused with the reason, and the editor keeps what was typed.
- Saved future activities follow the policy of KZ-E06-T13.
- Recorded workouts keep the sets that were prescribed when they were done.

## Deliverables

- The save, delete, and link actions accepting the active program.
- The check for a running workout, inside the same transaction.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Replace the refusal with the check for a running workout.
- [ ] Apply the policy of KZ-E06-T13 to saved future activities.
- [ ] Change the notices, and add tests.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Saving the active program with no running workout changes the next workout that starts.
- [ ] Saving it while a workout runs in another browser is refused, and nothing changes.
- [ ] A workout recorded before the edit still shows its earlier prescription.

## Result

Not started.
