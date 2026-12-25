---
id: KZ-E06-T34
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29, KZ-E06-T31]
---

# Keep training plans only in the database

## Objective

Stop reading `data/plans` and the training activation in `data/active.json`, so that training plans live only in the database.

## Context

- Split from [KZ-E06-T29](T29-create-and-edit-training-plans.md) by owner decision of 2026-12-15. KZ-E06-T29 delivered the editable data model, the use cases, and `saveTrainingPlanAction` (Kaizen PR #124).
- Owner decision of 2026-12-14: plans live in the database, and nothing is controlled by JSON; files no longer used are deleted.
- The JSON sources reach `plan-definition-import`, `persisted-data-integrity` (parity with Git), `backup-restore-validation`, and `scripts/validate-data.mjs`.
- Open owner decision, deferred from KZ-E06-T29: whether an empty database starts without plans or with a test seed. The draft account data map of KZ-E17-T07 recommends starting without plans.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `data/plans/`, `data/active.json`, `data/schedule.json`, `data/reviews/`, and the `sessions` and `reviewed_plan_paths` of `data/training-execution-metadata.json`.
- `src/features/plan-definition-import/`, `src/features/persisted-data-integrity/`, and the backup restore validation.
- `scripts/validate-data.mjs`.

## Expected behavior

- The import no longer reads training plans or the training activation from JSON.
- An empty database starts as the owner decides: without plans or with a test seed.
- Integrity and backup checks no longer compare training plans with Git.

## Deliverables

- Import, integrity, backup, and data validation adapted.
- The seed the owner chooses, and the unused JSON files deleted.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Get the owner decision on the empty-database seed.
- [ ] Remove the JSON sources from the import and the checks.
- [ ] Delete the files no longer used.
- [ ] Add tests and the CHANGELOG entry.

## Validation

- `pnpm run ci` passes, including data integrity and backup restore.
- A throwaway empty database follows the chosen seed.

## Acceptance criteria

- [ ] No code reads `data/plans` or the training activation in `data/active.json`.
- [ ] Existing plans and the active plan survive an import run.
- [ ] Data integrity and backup restore pass without the training JSON files.

## Out of scope

- Nutrition plans and the import tables: [KZ-E12-T26](../E12-code-health/T26-remove-the-repository-plan-import.md).
- The exercise library: [KZ-E12-T25](../E12-code-health/T25-seed-the-exercise-library-without-import.md).

## Result

Not started.
