---
id: KZ-E17-T08
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T07]
---

# Give training plans and the active plan a workspace

## Objective

Make every training plan, its content, and the active plan belong to one workspace, and keep every recorded workout linked to the plan it followed.

## Context

- Read of `developer` at `7433cbd`, on 2026-12-21, by KZ-E17-T07.
- `TrainingPlan` has a workspace, but the version, workouts, exercise items, and sets do not. Every workspace sees every imported plan.
- `PlanActivation` keeps one active plan per environment. An activation by one account would change the plan of every account.
- This runs before KZ-E17-T04 creates a second workspace, so each existing row has one possible owner.

## Inputs

- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` (KZ-E17-T07, not published yet) — the map of account data.
- `prisma/models/training.prisma`, `prisma/models/platform.prisma`, and `prisma/migrations/` — tables, keys, and triggers.
- `docs/architecture/DATA-MODEL.md` — rule for personal tables.
- `src/features/training/data/ensure-scheduled-training-day.ts` — places the active plan on the calendar.
- `src/features/training/data/prisma-training-plan-catalog-repository.ts`, `prisma-training-plan-composition-repository.ts`, and `prisma-training-repository.ts` in the same folder — plan reads, saving, and activation.
- `src/features/plan-definition-import/`, `src/features/persisted-data-integrity/`, and `src/features/backup-restore-validation/` — import and checks.

## Expected behavior

- The Plans page, the plan pages, and the calendar show only the plans of the workspace.
- Activating a plan changes the active plan of that workspace only.
- A workspace without an active plan has an empty calendar, without an error.
- Two workspaces can hold plans with the same plan ID and version.

## Deliverables

- A migration that adds `workspace_id` to the plan content, puts it in the keys, and stores one active plan per workspace with its activation date.
- Plan reads, saving, activation, and calendar placement limited to the workspace.
- The import, limited to the workspace of `PERSONAL_WORKSPACE_ID` until KZ-E06-T34 removes it, and the checks adapted.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Write the migration, which stops when there is not exactly one workspace or when environments have different active plans.
- [x] Create the `TrainingPlan` row of each imported plan, and link the plan and workout names to it.
- [x] Replace the training use of `PlanActivation`.
- [x] Limit the reads and writes to the workspace.
- [x] Keep the protection of versions that records use without depending on `import_batch_id`.
- [x] Adapt the import, the integrity check, and the backup check.

## Validation

- An integration test applies the migration to a database with imported plans, an app plan, and recorded workouts, and compares every ID and link before and after.
- Integration tests with two workspaces list, open, save, and activate plans, and read the calendar.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [x] No workspace can list, open, edit, or activate the plan of another one.
- [x] Activating a plan in one workspace leaves the active plan and the calendar of the other unchanged.
- [x] Every workout recorded before the migration opens with the same plan content.
- [x] The database rejects a record that points to a plan of another workspace.

## Out of scope

- Nutrition plans: KZ-E17-T09.
- Removing the training JSON files: KZ-E06-T34.
- Dropping `PlanActivation` and `ImportBatch`: a later task.

## Rollback

Keep `PlanActivation` unchanged, so that the previous build can still read it. Any activation made after the migration must be repeated if that build returns.

## Result

Done on 2026-12-23: [Kaizen PR #133](https://github.com/fradelli/nextjs-kaizen-app/pull/133), squash-merged into `developer` as `ad2e14b`; all CI checks passed on the merged head. Planning in playbook PR #145.

- Integration tests apply the migration to a database with imported plans, an app plan, and recorded workouts and compare the IDs and links; other tests use two workspaces.
- The migration has not been applied to a real database.
- KZ-E17-T07, the account data map, is still open; this task was delivered from its draft.
