---
id: KZ-E12-T25
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T34]
---

# Load the exercise library as a shared seed

## Objective

Keep one exercise library for every account, loaded from versioned product files and independent of the plan import.

## Context

- `ExerciseDefinition` requires two rows of `ImportBatch`, which KZ-E12-T26 drops. Only the plan import fills it.
- Its unique key includes both import batches, so one exercise can have more than one row. Saving a plan uses the newest one.
- The library has 64 exercises and no personal data. 38 of them have a `footvolley_application` note.
- The catalog tables, filled by `scripts/seed-catalog.mjs`, are separate and do not change here.

## Decisions

- 2026-12-21, owner: the exercise library and the catalog stay shared, loaded from files in the repository. They are product data, not a personal plan.

## Inputs

- `prisma/models/training.prisma` — `ExerciseDefinition`.
- `data/exercises.json` and the `exercises` of `data/training-execution-metadata.json` — the library and how each exercise is measured.
- `schemas/exercise-library.schema.json` and `schemas/training-execution-metadata.schema.json` — file formats.
- `src/features/plan-definition-import/data/persist-reviewed-exercise-definitions.ts` — the current load.
- `src/features/training/data/prisma-training-plan-composition-repository.ts` — how a saved plan finds its exercises.
- `src/features/persisted-data-integrity/domain/reviewed-exercise-integrity.rules.ts` — the check to adapt.
- `scripts/seed-catalog.mjs` — the seed pattern of the catalog.

## Deliverables

- A migration that gives each exercise a stable key of its own and makes its link to `ImportBatch` optional.
- A seed script that can run again without duplicates.
- Data validation, tests, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Decide what happens to an exercise that has more than one stored row, and to the `footvolley_application` notes.
- [ ] Write the migration and the seed.
- [ ] Adapt the data validation and the checks.

## Validation

- An integration test runs the seed twice and compares the rows.
- An integration test keeps every plan item and recorded exercise linked after the migration.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] An empty database receives the whole library without a plan and without `ImportBatch`.
- [ ] Running the seed again creates no row and changes no ID.
- [ ] Every plan item and recorded exercise keeps its exercise.

## Rollback

Keep the import columns, unused and optional, until KZ-E12-T26 drops them.

## Result

Not started.
