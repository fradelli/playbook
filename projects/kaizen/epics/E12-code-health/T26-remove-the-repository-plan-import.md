---
id: KZ-E12-T26
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T34, KZ-E07-T06, KZ-E12-T25, KZ-E17-T09]
---

# Remove the repository plan import and its tables

## Objective

End the import of plans from repository files, and delete the tables, files, and checks that only served it.

## Context

- KZ-E06-T34 removes the training files. This task removes what remains.
- Since KZ-E17-T08 and KZ-E17-T09, each workspace has its own active plans. The app no longer reads `PlanActivation`; only the integrity check and the recovery check use it.
- KZ-E17-T09 copied to the nutrition plan the content that existed only in `ImportBatch`.
- The nutrition pages still use `import_batch_id` to tell an imported plan from one written in the app.

## Decisions

- 2026-12-10, owner: the imported plans and the import from the files under `data/` stop existing.
- 2026-12-22, owner: importing nutrition and training plans ends for good and is deleted from the app. No file import replaces it.

## Authorization

- Dropping tables in a database with real data needs the owner's approval when the task runs.

## Inputs

- `docs/decisions/DATA-SOURCE-TRANSITION.md` — conditions for ending a source.
- `prisma/models/platform.prisma` — `ImportBatch`, `PlanActivation`, and `PairingRateLimit`.
- `prisma/migrations/20261221010000_training_plans_per_workspace/migration.sql` — `reject_used_definition_delete`, which reads `import_batch_id`.
- `src/features/plan-definition-import/`, `src/features/persisted-data-integrity/`, and `src/features/backup-restore-validation/` — import and checks.
- `src/features/nutrition/data/prisma-nutrition-plan-repository.ts` and `src/features/training/data/prisma-training-plan-composition-repository.ts` — app code that reads `importBatchId`.
- `scripts/import-versioned-plan-definitions.ts`, `scripts/validate-persisted-data.ts`, `scripts/validate-backup-and-restore.ts`, and `package.json` — commands `data:import`, `data:check:persisted`, and `db:recovery:check`.
- `data/nutrition/`, `data/profile.json`, `data/CLAUDE.md`, and `scripts/validate-data.mjs` — files and their validation.
- `README.md`, `docs/guides/NUTRITION.md`, `docs/guides/UPDATING-TRAINING-DATA.md`, `docs/operations/BACKUP-AND-RESTORE.md`, and `docs/plans/training/E06-T21-external-training-plan-import.md` — documents that describe an import.

## Deliverables

- A recorded backup, restore, and comparison before the removal.
- A migration that drops `import_batch`, `plan_activation`, and `pairing_rate_limit`.
- The import, its scripts, and the remaining personal files deleted.
- Integrity and backup checks that cover every workspace without comparing with Git.
- A decision document that records the end of the source, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm which tables, triggers, and code still need the import.
- [ ] Keep, without `import_batch_id`, what tells an imported plan from one written in the app.
- [ ] Take the backup, restore it, and compare rows and links.
- [ ] Write the migration, which stops if plan content exists only in `ImportBatch`.
- [ ] Delete the code, scripts, schemas, and files, and update the documents that cite them.

## Validation

- `rg "^model (ImportBatch|PlanActivation|PairingRateLimit) " prisma/models` finds nothing.
- `rg "[iI]mportBatch|pairingRateLimit|plan-definition-import|data/nutrition/(active|plans|reviews)|data/profile" src scripts --glob "!src/generated/**"` finds nothing.
- An integration test applies the migration and compares every plan and record before and after.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Only shared product files remain under `data/`.
- [ ] Every plan, workout record, and meal record is the same before and after the migration.
- [ ] A plan that was imported is not shown as written by the person.
- [ ] An empty database starts with the library and the catalog, and without plans.

## Out of scope

- Rewriting the Git history.

## Rollback

Restore the verified backup and deploy the previous build. The dropped tables cannot be rebuilt from the remaining ones.

## Result

Not started.
