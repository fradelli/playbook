---
id: KZ-E06-T35
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31, KZ-E17-T08]
---

# Edit the weekly schedule of a training plan

## Objective

Let a person choose the weekday and time of each workout of a plan, so that an active plan written in the app fills the calendar.

## Context

- 2026-12-25, owner: Kaizen training implementation waits for the revalidated training business rules. This task stays `PLANNED` until they arrive, and is checked against them before it starts.
- The weekly schedule comes only from `data/schedule.json`, through the import. A plan written in the app has none and places no workout on the calendar.
- KZ-E06-T34 removes the training import, and a new account never had it.
- Saving already keeps the stored weekly schedule when it creates a new version, but the save input has no field for it. The server refuses to save the active plan.
- `docs/product/telas/planos.md` also describes a workout sequence with an optional cadence. This task covers only its fixed weekly routine.

## Decisions

- 2026-12-27, owner: the weekly schedule belongs to the program and is stored as rows, not JSON (SC-01 and Q-30 of the training rules review).

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/07-schedule-and-weekly-programming.md` — SC-01 to SC-06, the approved rules.
- `docs/product/telas/planos.md` — plan rules and section "Sequência de treinos e programação opcional".
- `prisma/models/training.prisma` — `weeklySchedule` in `TrainingPlanVersion`.
- `src/features/training/domain/training-weekly-schedule.types.ts` — entry format 2.0.0.
- `src/features/training/data/ensure-scheduled-training-day.ts` — calendar placement and its validation.
- `src/features/training/application/save-training-plan.ts` and `src/features/training/data/prisma-training-plan-composition-repository.ts` — the save use case.
- `src/app/plans/training-plan-actions.ts` — plan Server Actions.
- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T13-reconcile-future-activities-on-plan-change.md` — open policy for activities already on the calendar.

## Expected behavior

- The editor sets the weekday, the time, and the warm-up of each workout. A workout may stay without a day.
- Activities already on the calendar follow the policy of KZ-E06-T13.
- Without a connection, the editor keeps what was typed, as KZ-E06-T31 defines.

## Deliverables

- The weekly schedule in the save use case and in the plan editor, in Portuguese and English.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Check this task against the revalidated training rules.
- [ ] Get the owner's decision on changing the weekly schedule of the active plan.
- [ ] Accept and validate the weekly schedule when saving a plan.
- [ ] Add it to the editor, with messages and tests.

## Validation

- Integration tests save a weekly schedule, activate the plan, and read the calendar of two workspaces.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] After activation, the workouts of an app plan appear on the chosen weekdays and times.
- [ ] A plan without a weekly schedule can still be saved and activated.
- [ ] Recorded workouts do not change when the weekly schedule changes.

## Out of scope

- The workout sequence and its cadence.
- General recurrence of schedule items: KZ-E11-T07.

## Result

Not started.
