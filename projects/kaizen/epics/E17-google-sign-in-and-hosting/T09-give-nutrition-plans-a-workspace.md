---
id: KZ-E17-T09
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T07]
---

# Give nutrition plans and the active plan a workspace

## Objective

Make every nutrition plan, its content, and the active nutrition plan belong to one workspace, in a form that also fits a plan written by a person.

## Context

- Read of `developer` at `7433cbd`, on 2026-12-21, by KZ-E17-T07.
- No nutrition plan table has a workspace. Daily assignments and meal executions do.
- No app code reads or writes the nutrition tables. The import and the checks do.
- The tables require an energy range, modules, and a professional status, which a simple plan may not have.
- Carbohydrate modules, food preferences, use policy, approval, and unknowns exist only in the source document of `ImportBatch`.
- This runs before KZ-E17-T04 creates a second workspace, so each existing row has one possible owner.

## Inputs

- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` (KZ-E17-T07, not published yet) — the map of account data.
- `prisma/models/nutrition.prisma`, `prisma/models/platform.prisma`, and `prisma/migrations/` — tables, keys, and triggers.
- `docs/architecture/DATA-MODEL.md` — rule for personal tables.
- `docs/decisions/NUTRITION-PLAN-PUBLICATION.md` — what may be shown from the current plan.
- `src/features/plan-definition-import/`, `src/features/persisted-data-integrity/`, and `src/features/backup-restore-validation/` — import and checks.

## Deliverables

- A migration that adds a nutrition plan identity with a name and a revision, `workspace_id` in the plan content and its keys, and one active nutrition plan per workspace.
- The content kept only in `ImportBatch` copied to the plan of the existing workspace.
- An optional energy range, modules, and professional status.
- The import, limited to the workspace of `PERSONAL_WORKSPACE_ID` until a later task removes it, and the checks adapted.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm the owner's decision on the optional fields.
- [ ] Write the migration, which stops when there is not exactly one workspace or when environments have different active plans.
- [ ] Copy the content that exists only in `ImportBatch`.
- [ ] Adapt the import, the integrity check, and the backup check.

## Validation

- An integration test applies the migration to a database with the imported plan, a daily assignment, and a meal execution, and compares every ID and link before and after.
- An integration test stores a plan without an energy range, modules, or professional status.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Every nutrition plan row belongs to one workspace, and each workspace has at most one active nutrition plan.
- [ ] The database rejects an assignment or a meal execution that points to a plan of another workspace.
- [ ] Every assignment and meal execution stored before the migration keeps its plan content.
- [ ] The content copied from `ImportBatch` equals its source.

## Out of scope

- Nutrition pages and records: KZ-E07-T01 to KZ-E07-T05.
- Creating and editing a plan: KZ-E07-T06.

## Rollback

Keep `PlanActivation` and `ImportBatch` unchanged, so that the previous build can still read them.

## Result

Not started.
