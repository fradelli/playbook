---
id: KZ-E12-T33
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T25, KZ-E12-T26]
---

# Change workout names, doses, and exercise guidance to checked columns

## Objective

Store program names, workout names, doses, and exercise guidance in columns that the database checks.

## Context

- Names live in two side tables, and doses and guidance live in JSON with the shape of the old import files. A malformed value stops the page when it is read.

## Decisions

- 2026-12-27, owner: approved with PL-07, WO-02, WO-04, EX-03, and EX-08 of the training rules review.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/03-exercises-and-catalog.md` — EX-03 and EX-08.
- `fradelli/playbook: docs/plans/kaizen-training-rules/02-workouts-and-warm-ups.md` — WO-02 and WO-04.
- `fradelli/playbook: docs/plans/kaizen-training-rules/01-plans.md` — PL-07.
- `prisma/models/training.prisma` — names, `normalizedDose`, and `definition`.
- `src/features/training/domain/training-day.rules.ts` — the JSON readers.
- `src/features/training/data/training-session-names.ts` — the names applied when reading.

## Deliverables

- A database migration that copies the data to checked columns, with rollback.
- Reads and writes without the side tables and the JSON.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Define the columns and the checks.
- [ ] Copy and compare the data before removing the old storage.
- [ ] Change the reads and writes, and remove the old storage.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Every program, workout, dose, and exercise shows the same text before and after the database migration.
- [ ] A renamed workout still shows its new name in history.
- [ ] The database rejects a dose whose minimum is above its maximum.

## Rollback

Keep the old tables and columns until the comparison passes; restore them from the recorded backup after that.

## Result

Not started.
