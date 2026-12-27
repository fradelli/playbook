---
id: KZ-E12-T34
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T26]
---

# Remove the old workout record tables

## Objective

Keep workout records only in the activity tables.

## Context

- Migration `20260919040000` copied the old records to the activity tables. The app no longer writes the old execution tables, but still reads them.

## Decisions

- 2026-12-27, owner: the direction was approved with HI-06 and HI-10 of the training rules review.

## Authorization

- Dropping the tables needs the owner's approval when the task runs, after the comparison and the backup.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/06-history-and-previous.md` — HI-06 and HI-10.
- `prisma/models/training.prisma` — `DailyTrainingAssignment`, `TrainingExecution`, `TrainingExerciseExecution`, and `TrainingSetExecution`.
- `prisma/migrations/20260919040000_unify_training_activity_execution/migration.sql` — the earlier copy.
- `src/features/training/data/ensure-scheduled-training-day.ts` — the use of the assignment.
- `src/features/training/data/read-training-exercise-history.ts` — the fallback for sets without a check.
- `src/features/backup-restore-validation/` — the backup check.

## Deliverables

- A comparison of the old and the current records.
- A restorable backup, stored outside the public repository.
- A database migration that removes the tables, and the code that read them.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Compare the records, and report to the owner anything that exists only in the old tables.
- [ ] Replace the use of the assignment and the set fallback.
- [ ] Get the approval, back up, and remove the tables.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] The comparison finds no record that exists only in the old tables.
- [ ] Every completed workout shows the same sets before and after.
- [ ] No code in `src/` reads the four tables.

## Rollback

Restore the tables from the backup taken before the database migration.

## Result

Not started.
