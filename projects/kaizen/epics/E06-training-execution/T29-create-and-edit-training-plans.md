---
id: KZ-E06-T29
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T28]
---

# Create and edit training plans

## Objective

Make training plans editable in the database: a plan has a stable identity per workspace, each set has its own prescription, and creating, reading, and editing a plan go through use cases and a Server Action that save the whole composition atomically, without changing the active plan.

## Context

- `docs/product/telas/planos.md` section 4 defines the first vertical delivery and its acceptance scenario.
- `docs/plans/training/PLANOS-DE-TREINO.md` splits the work into five increments: data, execution reservation, read and publish, visual journey, and integration.
- The whole app (list, plan page, workout screen, history, names, activation, integrity, backup) reads the imported model: `training_plan_version` → `training_session_definition` → `training_exercise_definition` → `exercise_definition`. The 2026-11-17 model (`workout_plan`, `planned_workout`, `workout_prescription_*`, `equipment_group`) had no reader or writer.
- The imported model prescribed per exercise (set count, repetition range, one rest, external load), while the acceptance scenario asks for type, dose, load, and rest per set.
- A new plan is not active, so editing it does not conflict with a workout in progress. Editing the active plan needs the execution reservation (increment 2) and stays out of this task.

## Decisions

Made by the owner on 2026-12-04:

- Creation and editing come after the read-only page of [KZ-E06-T28](T28-show-active-training-plan-on-plans-page.md).
- Priority `P1`.

Made by the owner on 2026-12-14, while delivering [KZ-E06-T30](T30-redesign-plans-list.md):

- Plan versions are not kept for their own sake. To the person a plan is one plan: no version number, no versions menu, and changing the plan is just changing it.
- Saving a change keeps the earlier composition only while a recorded workout uses it, hidden from the screens. A composition that no recorded workout uses is replaced, not stored.
- Plans live in the database, and nothing is controlled by JSON. The imported plans move once into the editable model; after that, `data/plans` and the training activation in `data/active.json` stop being a source, and files no longer used are deleted.
- Each card on the plan page ends in a "⋯" menu built only from design system components and icons, replacing the arrow: a workout can be deleted, and a warm-up can be linked to a workout or deleted. On the Plans page, the menu deletes a plan and makes it active. Deleting keeps the history of workouts already done.

Made by the owner on 2026-12-15, while refining this task:

- The task is split. It keeps the data, the use cases, and the Server Action; the editor ([KZ-E06-T31](T31-add-training-plan-editor.md)), the card menus ([KZ-E06-T32](T32-add-plan-card-menus.md)), per-set reading in the workout screen ([KZ-E06-T33](T33-follow-per-set-prescription-in-workouts.md)), and removing the JSON sources ([KZ-E06-T34](T34-keep-training-plans-only-in-database.md)) are new tasks.
- The imported model becomes the editable one; the empty 2026-11-17 tables are dropped in a migration with a rollback.
- The first editor uses the 64 exercise definitions the workout screen already understands. The full catalog of variants and equipment groups waits for its own task.
- The server refuses edits to the composition of the active plan until the execution reservation and the schedule reconciliation (KZ-E06-T13) exist. Renaming still works.
- Whether an empty database starts without plans or with a test seed is decided in KZ-E06-T34.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`6e72ca3`).

- `docs/product/telas/planos.md`: sections 1 to 4.
- `docs/plans/training/PLANOS-DE-TREINO.md`: persistence, writing and concurrency, and the points to resolve in the first increment.
- `docs/architecture/MODELO-DE-TREINO-PROPOSTO.md`: plan, workout, block, exercise, set, and step.
- `docs/architecture/TARGET-ARCHITECTURE.md`: layer boundaries.
- `prisma/models/training.prisma` and `prisma/models/workout-plans.prisma`: the imported and the 2026-11-17 models.
- `src/features/training/domain/workout-prescription.ts`: measure and set rules.
- `src/app/plans/` and the plan view from KZ-E06-T30.

## Expected behavior

- A plan keeps one permanent address; the address of an earlier composition opens the current one.
- Saving a plan publishes the whole composition in one transaction. Repeating a lost save returns the same plan. A concurrent edit is refused with the newer revision.
- Editing a plan whose composition no recorded workout uses replaces it in place; editing one a recorded workout uses keeps that composition, hidden, for the workout.
- Imported plans are never changed by the import after they become editable.
- The active plan and the schedule do not change, and editing the composition of the active plan is refused.

## Deliverables

- Migration with stable plan identity per workspace, prescribed sets, save receipts, and the drop of the unused 2026-11-17 tables, checked on an empty PostgreSQL database with the imported plans readable as plans.
- Use cases and a Server Action to create, edit, and read by any address, with an idempotency key, an expected revision, and the workspace resolved on the server.
- Unit tests for the rules and PostgreSQL integration tests for atomic save, idempotency, concurrency, and retention.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Refine this task and split it, because one pull request could not carry it.
- [x] Resolve the points listed in "Pontos a resolver no primeiro incremento".
- [x] Test the migration and the import on an empty database and map the imported plans.
- [x] Add the create, edit, and read use cases with atomic, idempotent saves.
- [x] Add tests and the CHANGELOG entry.
- [x] Run the acceptance scenario through the use cases on a throwaway local database.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations and build.
- An integration test fails on the third set and leaves no partial plan, and two concurrent edits do not overwrite each other.
- The acceptance scenario from `docs/product/telas/planos.md` section 4 passes through the use cases on a throwaway local database. Browser, keyboard, desktop, and mobile checks belong to KZ-E06-T31.

## Acceptance criteria

- [x] Creating "Força na areia" with "Força A", a squat, and three prescribed sets saves it.
- [x] Reading the plan by its address returns the same order, types, doses, loads, and rests.
- [x] Changing only the second rest to 75 s and reading again returns 45, 75, and 120 s.
- [x] Repeating the create request returns the same plan.
- [x] The active plan and the schedule are unchanged after these steps.
- [x] Changing a plan with no recorded workout stores no earlier composition; changing one with a recorded workout keeps that workout's prescription.

## Out of scope

- The editor screens, `/plans/new`, the local draft, and the browser journey: [KZ-E06-T31](T31-add-training-plan-editor.md).
- The "⋯" card menus, deleting, and activating from the list: [KZ-E06-T32](T32-add-plan-card-menus.md).
- Per-set prescription in the workout screen and history: [KZ-E06-T33](T33-follow-per-set-prescription-in-workouts.md).
- Removing `data/plans` and the training activation in `data/active.json` as sources: [KZ-E06-T34](T34-keep-training-plans-only-in-database.md).
- Editing the active plan while a workout can start, which needs the execution reservation (increment 2).
- Duplicating and archiving plans, the schedule integration (increment 5), and the full exercise catalog with equipment groups.

## Result

Done on 2026-12-17: [Kaizen PR #124](https://github.com/fradelli/nextjs-kaizen-app/pull/124), merged into `developer` as `7433cbd`; all seven CI checks passed on `f5d5717` after merging `developer`.

- Plans are edited in the tables the app already reads. Migration `20261215010000_editable_training_plans` adds `training_plan`, `training_set_prescription`, and `training_plan_save_receipt`, a workout order and an exercise item ID, and drops the unused 2026-11-17 tables (it stops if they hold data; rollback is running `20261117010000` again).
- `saveTrainingPlan` and `saveTrainingPlanAction` save the whole composition in one transaction under a workspace row lock, with an idempotency key and an expected revision; the active plan is refused. `getTrainingPlanComposition` reads any address of a plan as its current composition.
- Local `pnpm run ci` with a throwaway PostgreSQL database after merging `developer`: 809 unit, 111 integration, and 63 script tests, data, docs, build, and audit passed. Seven new integration tests cover acceptance, the kept composition for a recorded workout, failure on the third set, two concurrent edits, a reused key, the active plan, another workspace, and an imported plan.
- On an empty throwaway database: migrations, workspace, and `data:import` twice (the second created nothing); the imported plans list as plans; the acceptance scenario passed through the use cases.
- Not done here: browser, keyboard, desktop, mobile, and offline draft checks, which belong to KZ-E06-T31.
