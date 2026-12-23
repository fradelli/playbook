---
id: KZ-E06-T36
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Fix corrections of completed workouts and activities at midnight

## Objective

Correcting a completed workout never loses data or refuses a valid warm-up, and a sport activity can start at 00:00.

## Context

A sweep of `developer` (`7433cbd`) on 2026-12-21 found four defects in the server code of the training records:

- `saveTrainingActivityExercise` checks the revision when it reads the exercise and not when it writes. In 15 of 15 rounds on PostgreSQL, two simultaneous corrections were both saved and one was lost.
- The same method validates a warm-up as if it had sets. A warm-up has none, so marking it in a completed workout is always refused.
- A warm-up marked as done reads as skipped, because the status depends on set measurements.
- A sport activity at 00:00 gets a generic warm-up from 00:00 to 00:00. The database check on planned times refuses it, and the whole activity with it.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`7433cbd`).

- `docs/architecture/TARGET-ARCHITECTURE.md`: the sections "Boundaries" and "Transações e concorrência".
- `src/features/training/data/prisma-training-repository.ts`: corrections, warm-up validation and status, and generic warm-ups.
- `src/features/training/data/ensure-scheduled-training-day.ts`: the generic warm-up of the legacy schedule.
- `src/features/training/domain/training-schedule-time.ts`: planned time rules.
- `tests/integration/training-mutations.test.ts`: PostgreSQL coverage of the training mutations.

## Expected behavior

- Of two simultaneous corrections of the same exercise, one is saved and the other returns a conflict.
- The warm-up of a completed workout can be marked as done and as not done. A warm-up sent with sets is refused.
- A warm-up marked as done reads as completed.
- An activity at 00:00 has no generic warm-up. Moving an activity to 00:00 removes its generic warm-up, and moving a manual activity from 00:00 to a later time adds it back.
- Offline behavior does not change: no new screen or write is added.

## Deliverables

- The four fixes, with the warm-up interval as one domain rule used by manual activities and by the legacy schedule.
- Unit tests of the rule and PostgreSQL integration tests of each behavior.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Write the tests and see them fail on `7433cbd`.
- [x] Fix the revision check, the warm-up validation, and the warm-up status.
- [x] Add the warm-up interval rule and use it in every place that creates a generic warm-up.
- [x] Run the gates and get an independent review.

## Validation

- `pnpm run ci` passes in CI, with the PostgreSQL integration tests.
- `tests/integration/training-record-corrections.test.ts` fails on `7433cbd` and passes with the change.

## Acceptance criteria

- [x] In repeated rounds, two simultaneous corrections return one `saved` and one `conflict`, and the saved comment is the one of the winner.
- [x] The warm-up of a completed workout is marked and unmarked, and reads as completed and then as pending.
- [x] A sport activity is created at 00:00 without a warm-up, and moving one to 00:00 and back removes and restores its warm-up.
- [x] A legacy game is projected at 00:00, at 16:00, and without a time.

## Out of scope

- The other findings of the sweep, including the missing message when the warm-up switch gets a conflict, and server messages without a translation.
- Splitting `prisma-training-repository.ts`.

## Result

Done on 2026-12-22: [Kaizen PR #129](https://github.com/fradelli/nextjs-kaizen-app/pull/129), squash-merged into `developer` as `84cceee`; all seven CI checks passed on the merged head `0ac351c`. Planning in playbook PR #130.

- `tests/integration/training-record-corrections.test.ts` has 7 tests. On `7433cbd`, 5 fail; the other 2 cover the legacy game at 16:00 and without a time, which already worked.
- Locally, 811 unit and 118 integration tests and the build passed on `3fe252a`, before the update from `developer` with KZ-E12-T27. The local rerun after that update was interrupted, so CI is the evidence for the merged head.
- An independent agent review found that a warm-up was lost after passing through 00:00 and that the legacy schedule had no test. Both were fixed before the pull request; the fixes had no second independent review.
- No browser check was done. Moving a legacy planned activity from 00:00 to a later time does not add a warm-up.
