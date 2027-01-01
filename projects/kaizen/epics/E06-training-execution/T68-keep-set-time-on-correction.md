---
id: KZ-E06-T68
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Keep the time of a set when a completed workout is corrected

## Objective

Correcting a completed workout shows, keeps, and saves the time of a distance-and-time set.

## Context

- Found on 2027-01-01 by the read-only audit of the database, and reproduced with tests on the same day.
- The time was left out in four places: the draft, the form, the Server Action, and the repository. Its field came empty, and a typed time was lost.

## Decisions

- 2027-01-01, owner: correct it now, as a task of its own.

## Inputs

- `src/app/workout/training-actions.ts`.
- `src/features/training/data/prisma-training-repository.ts`.
- `src/features/training/ui/hooks/use-training-exercise-draft/`.

## Deliverables

- The time in the whole path of a correction, with the same limits as in the completion of a workout: whole seconds, from 1 to 86,400, only for distance and time.
- Tests and a `CHANGELOG.md` entry.

## Subtasks

- [x] Reproduce the loss with tests.
- [x] Carry the time through the four places.

## Validation

- `pnpm run ci` passes.
- A test of the form, one of the action, and one with PostgreSQL fail before the correction and pass after it.

## Acceptance criteria

- [x] A changed time and the time of a new set are saved.
- [x] A time that nobody changed stays the same.
- [x] A time out of the limits, or in another kind of exercise, is refused.

## Out of scope

- Times already lost: the app has no copy of them.

## Rollback

Revert the pull request. The task changes no schema.

## Result

Done on 2027-01-01: [Kaizen PR #178](https://github.com/fradelli/nextjs-kaizen-app/pull/178), squash-merged into `developer` as `9ff4d62`; all seven CI checks passed.

Three tests failed before the correction, each for the missing time, and pass after it.

**Not checked.** The correction in a real browser; a component test covers the form.
