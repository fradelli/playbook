---
id: KZ-E06-T29
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T28]
---

# Create and edit training plans

## Objective

Let the owner create a training plan on the Plans page, prescribe workouts, exercises, and sets, save it, reopen it by its address, and edit it, without changing the active plan.

## Context

- `docs/product/telas/planos.md` section 4 defines the first vertical delivery and its acceptance scenario.
- `docs/plans/training/PLANOS-DE-TREINO.md` splits the work into five increments: data, execution reservation, read and publish, visual journey, and integration.
- The persistence base started on 2026-11-17: `prisma/models/workout-plans.prisma` and the additive migration `20261117010000_workout_plan_prescriptions`, with the `workout-prescription` domain. The empty-database migration test, the seed, and the mapping of imported variants are still pending.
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

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`94302c7`).

- `docs/product/telas/planos.md`: sections 1 to 4 and "Decisões propostas para esta página".
- `docs/product/telas/planos-wireframe.html`: the approved layout.
- `docs/plans/training/PLANOS-DE-TREINO.md`: persistence, writing and concurrency, editor, delivery sequence, and the points to resolve in the first increment.
- `docs/architecture/MODELO-DE-TREINO-PROPOSTO.md`: plan, workout, block, exercise, set, and step.
- `docs/architecture/TARGET-ARCHITECTURE.md`: layer boundaries.
- `prisma/models/workout-plans.prisma` and `prisma/migrations/20261117010000_workout_plan_prescriptions/migration.sql`: the started persistence.
- `src/features/training/domain/workout-prescription.ts` and `workout-prescription.test.ts`: measure and set rules.
- `src/app/plans/page.tsx`, `src/app/plans/[planId]/page.tsx`, and the plan view from KZ-E06-T28.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- The `/plans` list from KZ-E06-T28 includes the created plans and shows "Criar plano", also when it is empty.
- "Criar plano" opens the editor focused on the plan name. The first save creates an available, inactive plan and returns its permanent address.
- The editor adds workouts, blocks, exercises from the catalog, and sets with type, dose, load, and rest. Items move up and down by keyboard.
- "Salvar plano" publishes the whole composition in one transaction. Repeating a lost save returns the same plan. A concurrent edit keeps the inputs and offers the newer plan.
- Opening a saved plan shows it in reading mode. "Editar" starts a working copy, and leaving with changes asks for confirmation.
- The active plan and the schedule do not change.
- No screen shows a plan version. A workout recorded before a change still shows what was prescribed when it was done.
- Offline behavior: the editor keeps a local draft and shows a failure when saving is not possible. No offline queue is added.

## Deliverables

- Migration and seed checked on an empty PostgreSQL database, with the imported plan readable as a plan.
- Use cases and Server Actions for create, edit, and read by ID, with an idempotency key, an expected revision, and the workspace resolved on the server.
- `/plans/new`, and an editing mode on `/plans/[planId]`.
- `pt-BR` and `en` messages.
- Unit tests for the rules and the editor, and PostgreSQL integration tests for atomic save, idempotency, and concurrency.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Refine this task with `refine-task` and split it if one pull request cannot carry it.
- [ ] Resolve the points listed in "Pontos a resolver no primeiro incremento".
- [ ] Test the migration and seed on an empty database and map the imported plan.
- [ ] Add the create, edit, and read use cases with atomic, idempotent saves.
- [ ] Add the list, the editor, and reading mode.
- [ ] Add messages, tests, and the CHANGELOG entry.
- [ ] Run the acceptance scenario on a throwaway local database.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations and build.
- An integration test fails on the third set and leaves no partial plan, and two concurrent edits do not overwrite each other.
- Acceptance scenario from `docs/product/telas/planos.md` section 4 on a throwaway local database, in pt-BR and en, on desktop and mobile, and by keyboard.

## Acceptance criteria

- [ ] The owner creates "Força na areia" with "Força A", a squat, and three prescribed sets, then saves it.
- [ ] After reloading, opening the plan by its address shows the same order, types, doses, loads, and rests.
- [ ] Changing only the second rest to 75 s and reopening shows 45, 75, and 120 s.
- [ ] Repeating the create request returns the same plan.
- [ ] The active plan and the schedule are unchanged after these steps.
- [ ] Changing a plan with no recorded workout stores no earlier composition; changing one with a recorded workout keeps that workout's prescription.

## Out of scope

- Editing the active plan while a workout can start, which needs the execution reservation (increment 2).
- Duplicating, archiving, and activating plans, and the schedule integration (increment 5).
- Reusable equipment groups beyond what the acceptance scenario needs.

## Result

Not started.
