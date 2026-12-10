---
id: KZ-E06-T23
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T12, KZ-E06-T27]
---

# Record footvolley and external activities retrospectively

## Objective

Record sports practices and specific workouts that already happened directly, without a timer, real times, or a mandatory warm-up.

## Inputs

- `docs/architecture/TARGET-ARCHITECTURE.md`
- `src/app/workout/training-actions.ts`
- `src/features/training/application/mutate-training-day.ts`
- `src/features/training/application/training-mutation.types.ts`
- `src/features/training/data/prisma-training-repository.ts`
- `src/features/training/domain/training-retrospective-record.rules.ts`
- `src/features/training/ui/components/training-day-page/components/training-activity-card/training-activity-card.tsx`
- `src/features/training/ui/components/training-day-page/components/training-activity-controls/training-activity-controls.tsx`
- `prisma/migrations/20261004120000_allow_retrospective_external_activity/migration.sql`
- `tests/integration/training-mutations.test.ts`

## Expected behavior

- Optional preparation can be viewed; the recording form appears only at the end of the expanded card.

## Deliverables

- Retrospective recording rules, mutation, and repository support for today and yesterday.
- Additive migration `20261004120000_allow_retrospective_external_activity`.
- Card and controls showing the record last, only when the card is expanded.
- Integration tests in `tests/integration/training-mutations.test.ts`.

## Subtasks

- [x] Implement recording without guided execution, keeping unknown times absent.
- [x] Show the optional warm-up without blocking the record.
- [x] Apply the additive migration to the local PostgreSQL (04/10/2026).
- [x] Pass the PostgreSQL integrations and the CI of PRs #61 and #62.
- [x] Walk through the full manual journey.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations, backup/restore, and build.
- After [KZ-E06-T27](T27-mark-external-activities-done-with-checkbox.md), the manual journey marks yesterday's practice done from the grid checkbox and confirms the checkbox is disabled on a future date.

## Acceptance criteria

- [x] An activity is recorded without guided execution, and unknown times stay empty.
- [x] The optional warm-up is visible and does not block the record.
- [x] The record is hidden on the collapsed card and is the last item when expanded.
- [x] Fixed workspace, ownership, revision, and the block on future completion are preserved.
- [x] The full manual journey passed.

## Result

Implemented, authorized, and reviewed by the user; `developer` was updated with KZ-E06-T22 without widening the retrospective window. The first CI of PR #61 failed the audit (17 findings); dependency fixes left one high finding in `braces` 3.0.3 without a published patch ([GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)), so PR #62 added an internal fork from commit `28d440b5dd449dbf1fe6f3506cf94ecca4d02660` with depth limits, documented in `vendor/braces/README.kaizen.md`. The full CI of PRs #61 and #62 passed on 12/10/2026 (291 app tests, 904 package tests, audit clean).

2026-12-03, manual journey on `developer` (`eeb0bbf`), local app on a throwaway database with the imported plan: it fails before the record. The planned Footvolley Training of the day before (12:00 to 13:30, no warm-up) opens only the schedule editor in the grid, which requires a start and end time and has no record action. The record control (`TrainingActivityControls`, `record_completed`) is reached only on the activity page, which exists only for an activity with a structured session or a warm-up, or in the day list, which opens only for activities without a time or shorter than one minute. Since the schedule grid replaced the daily page (PRs #86 and #102), a timed practice without a warm-up cannot be recorded. The future-date refusal was not reached. The retrospective rule and the server action are unchanged.

2026-12-04, after [KZ-E06-T27](T27-mark-external-activities-done-with-checkbox.md) (Kaizen PR #107, `94302c7`): the manual journey passed. Yesterday's Footvolley Training was marked done from the grid checkbox with empty times, and the checkbox was disabled on a future date and on a later-today practice.
