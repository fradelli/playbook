---
id: KZ-E12-T32
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T34, KZ-E06-T41, KZ-E06-T47]
---

# Remove the unused workout rules and fields

## Objective

Delete the workout fields, statuses, and rules that nothing uses or that served only the old import.

## Decisions

- 2026-12-27, owner: the removals listed here were approved in the training rules review.

## Authorization

- Dropping a column or an enum value in a database with real data needs the owner's approval when the task runs.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/README.md` — status of the review.
- `fradelli/playbook: docs/plans/kaizen-training-rules/09-open-questions.md` — Q-13, Q-18, Q-21, Q-25, Q-26, and Q-31.
- `prisma/models/training.prisma` — fields and enums.
- `src/features/training/data/ensure-scheduled-training-day.ts` — the older weekly schedule format.
- `src/features/training/data/prisma-training-repository.ts` — `validateCompleteExerciseSetInput`.
- `src/features/training/domain/training-exercise-priority.ts` — the old priority words.
- `src/features/training/application/resolve-training-day-date.ts` — the 4-day limit.

## Deliverables

- Removed: the short duration (WO-02), the mobility role of a workout (WO-01), the skipped activity status (EXE-12), the older set rule (SE-10), the old priority words (EX-06), the load unit (SE-08), the source status and dates (PL-08), the older weekly schedule format (SC-01), "rest or light mobility" (SC-05), and the 4-day limit with its entry point (SC-08).
- A database migration with rollback, and tests.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Check that no stored row uses each item.
- [ ] Remove the code, then the columns.
- [ ] Move the active weekly schedule out of the older format if any program still has it.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] `rg` finds none of the removed names in `src/`.
- [ ] Every recorded workout opens as before.
- [ ] The database migration stops, without changes, when a row still uses a removed value.

## Rollback

Restore the columns and enum values with the inverse database migration. The task records it before running.

## Result

Not started.
