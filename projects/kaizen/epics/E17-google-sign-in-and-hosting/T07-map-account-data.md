---
id: KZ-E17-T07
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Map which data belongs to each account

## Objective

Classify every table and data source as owned by a workspace, shared by every account, or still tied to the owner, and plan the changes that let each account have its own schedule, workouts, plans, and nutrition.

## Context

- Read of `prisma/models/` on `developer` at `be4fc44`, on 2026-12-10. The owner of the data model must confirm it.
- The schedule, the workout executions, the daily assignments, `WorkoutPlan`, `EquipmentGroup`, and the meal executions have `workspace_id`, with `@@unique([workspaceId, id])` for composite foreign keys.
- The imported plans have no `workspace_id`: `TrainingPlanVersion` and its definitions, `ExerciseDefinition`, `NutritionPlanVersion` and its definitions, `ImportBatch`, and `PlanActivation`, which picks the active plan per environment, not per workspace.
- The imports read the owner's files under `data/` (`active.json`, `plans/`, `profile.json`, `schedule.json`, `nutrition/`), and `scripts/ensure-fixed-workspace.ts` creates one workspace.
- `Workspace` has no owner column, and the catalog tables (`prisma/models/catalog.prisma`) have no `workspace_id`.

## Decisions

- 2026-12-10, owner: the imported training and nutrition plans stop existing, and so does the import from the repository files under `data/`. The file import planned to replace it, KZ-E09-T12, was cancelled by the owner on 2026-12-22: plans are never imported.

## Inputs

- `prisma/models/platform.prisma`, `prisma/models/training.prisma`, `prisma/models/workout-plans.prisma`, `prisma/models/nutrition.prisma`, `prisma/models/agenda.prisma`, and `prisma/models/catalog.prisma` — tables and keys.
- `docs/architecture/DATA-MODEL.md` — data model rules.
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — the fixed workspace.
- `src/features/plan-definition-import/` and `scripts/ensure-fixed-workspace.ts` — how plans and the workspace are created.
- `data/active.json` and `data/nutrition/active.json` — active plan pointers.
- `src/features/backup-restore-validation/` and `src/features/persisted-data-integrity/` — checks that read every row without a workspace filter.
- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — how the owner's account is recognized, if KZ-E17-T01 is done.

## Deliverables

- `docs/plans/accounts/ACCOUNT-DATA-MAP.md`, approved by the owner, with one row per table and per `data/` source: owner (workspace, shared, or owner only), what a new account starts with, and the change needed.
- New roadmap tasks for each change the map finds, linked as dependencies of KZ-E17-T04 or KZ-E17-T05 when they must come first.

## Subtasks

- [ ] List every Prisma model and every `data/` source with its current owner.
- [ ] Check that every child table of a workspace table reaches it through a composite key with `workspace_id`.
- [ ] Plan the removal of the imported plans, `ImportBatch`, `PlanActivation`, and the imports from `data/`.
- [ ] Plan where the owner's current training and nutrition plans and their history move, so that no workout or meal record is lost.
- [ ] Define what a new account sees on its first sign-in: schedule, workouts, plans, nutrition, and catalog.
- [ ] List the queries, imports, and checks that assume a single workspace.
- [ ] Plan the migrations and the order, and add the roadmap tasks.

## Validation

- Compare the map with `rg "^model " prisma/models`: every model has one row.
- `rg "resolveFixedWorkspace|PERSONAL_WORKSPACE_ID|planActivation" src scripts` matches only uses listed in the map.
- The documentation checks of the Kaizen CI pass.

## Acceptance criteria

- [ ] Every Prisma model and every `data/` source has one row with its owner and the change needed.
- [ ] The map states what a new account starts with in the schedule, workouts, plans, nutrition, and catalog.
- [ ] Every table without `workspace_id` is marked as shared on purpose, removed with the repository import, or has a planned change.
- [ ] Every planned change has a roadmap task.
- [ ] The owner's approval is recorded with its date.

## Out of scope

- Schema changes and code: KZ-E17-T04, KZ-E17-T05, and the tasks this map creates.
- A file import, which the owner cancelled on 2026-12-22.

## Result

Not started.
