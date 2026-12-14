---
id: KZ-E06-T30
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T28]
---

# Redesign the plans list and choose the active plan in the app

## Objective

Make the Plans page a compact list with one card per plan, named by the person, that opens the plan when clicked, and that renames the plan or makes it the active one from a menu. The active training plan becomes data owned by the database instead of `data/active.json`.

## Context

- The list from [KZ-E06-T28](T28-show-active-training-plan-on-plans-page.md) shows one card per plan version, titled with the technical plan ID (`training_2026_09_v1`), a version badge, and an "Abrir" button. Two versions of the same plan appear as two plans.
- Imported plans have no display name: `training_plan_version` keeps only `plan_id` and `version`, and the plan files name only their workouts. `workout_plan.name` belongs to the authored plans of [KZ-E06-T29](T29-create-and-edit-training-plans.md), which no page reads yet.
- The import activates the training plan named by `data/active.json` and reverts any other choice on the next run. The persisted data check requires the current activation to match that pointer. `plan_activation.pointer_import_batch_id` is required, and the unique index `plan_activation_current_unique` keeps one current activation per environment and domain.
- The import attaches `data/schedule.json` to the version the pointer selects. A version without a weekly schedule projects no workouts on the schedule.
- Activating another plan leaves the future workouts already placed on the schedule from the previous plan; [KZ-E06-T13](T13-reconcile-future-activities-on-plan-change.md) owns that reconciliation.
- `docs/product/telas/planos.md` describes an "Abrir" action on each row and "Arquivar" instead of deactivating or deleting. This task replaces the "Abrir" action with the clickable card and leaves archiving, deactivation, and deletion out.

## Decisions

Made by the owner on 2026-12-14:

- Plan and implement now (fast track), with priority `P1`.
- A plan has a name the person edits. Until it is renamed, an imported plan shows a neutral "unnamed plan" label, never an invented name. The technical ID and the version stay visible only on the plan page.
- One card per plan: it shows the active version, or the newest version when the plan is not active. Earlier versions stay reachable from the plan page with their history.
- The card menu offers "Renomear" and "Tornar ativo" in this task. Future workouts from the previous plan stay on the schedule until KZ-E06-T13.
- The active plan is chosen only in the database. The import no longer activates training plans from `data/active.json`, and moving the plan definitions themselves out of JSON is a separate task.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`22103b1`).

- `docs/product/telas/planos.md`: section 1 and "Sequência de treinos e programação opcional".
- `docs/product/telas/guia-de-estilo.md`: tokens, typography, and components.
- `docs/architecture/TARGET-ARCHITECTURE.md`: "Organização dos componentes React", "Server Actions", "Segurança", "Transações e concorrência", and "Migrations".
- `src/app/plans/page.tsx`, `src/app/plans/[planId]/page.tsx`, and `src/features/training/ui/components/training-plan-list/`.
- `src/features/training/application/list-training-plans.ts`, `get-training-plan.ts`, `training-dto.ts`, and `training-repository.ts`.
- `src/features/training/data/prisma-training-repository.ts` and `training-queries.ts`.
- `src/features/plan-definition-import/data/activate-selected-plan-definitions.ts` and `persist-plan-definition-snapshot.ts`.
- `src/features/persisted-data-integrity/domain/import-provenance-integrity.rules.ts`.
- `prisma/models/platform.prisma` and `prisma/models/training.prisma`.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- The page header is a small label, followed by an action bar with "Novo plano" and a search field. The search filters plans by name. "Novo plano" stays disabled until KZ-E06-T29 delivers the editor.
- Each card shows a plan icon, the plan name, the workout count, and an active indicator, with no version badge and no "Abrir" button.
- Clicking the card or pressing Enter on it opens the plan. Opening the menu or choosing an action does not open the plan.
- "Renomear" opens a dialog with the current name. Saving trims the name, rejects an empty one, and updates the list.
- "Tornar ativo" appears only on inactive plans. It names the plan being replaced and asks for confirmation. Confirming supersedes the current activation and activates the chosen version in one transaction; repeating it changes nothing.
- The import still loads plan versions and their schedule, and it no longer creates or changes training activations. Nutrition activation keeps following its pointer.
- Workouts already recorded keep the version they used.

## Deliverables

- An additive migration with a table for plan names keyed by plan ID, and `plan_activation.pointer_import_batch_id` made optional for activations chosen in the app.
- Use cases and Server Actions to rename a plan and to activate a plan version, with origin and input validated on the server.
- The grouped list, the redesigned cards, the search, and the menu, built with `@fradelli/ui` components and Lucide icons.
- The plan name, version, and other versions on the plan page.
- The import and the persisted data check updated for activations owned by the database.
- `pt-BR` and `en` messages, unit and integration tests, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the migration and the name and activation repository methods.
- [ ] Add the rename and activate use cases and Server Actions.
- [ ] Group the list by plan and redesign the page, cards, search, and menu.
- [ ] Show the name, version, and other versions on the plan page.
- [ ] Stop the import from activating training plans and update the persisted data check.
- [ ] Add messages, tests, and the CHANGELOG entry.
- [ ] Check the page on desktop and mobile, by mouse and keyboard, on a local database.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations and build.
- Integration tests prove that renaming persists, that activation leaves exactly one current training activation, and that importing again keeps the activation chosen in the app.
- Manual check on a local database, desktop and mobile, by mouse and keyboard.

## Acceptance criteria

- [ ] The list shows one card per plan, without technical IDs, version badges, or an "Abrir" button.
- [ ] Clicking a card opens the plan, and the menu works without opening it.
- [ ] Renaming a plan shows the new name in the list and on the plan page after reloading.
- [ ] Making another plan active leaves exactly one active plan, and running the import again keeps it.
- [ ] Searching by name filters the list.
- [ ] Recorded workouts and earlier plan versions remain available.

## Out of scope

- Creating and editing plans ([KZ-E06-T29](T29-create-and-edit-training-plans.md)).
- Archiving, deactivating, and deleting plans.
- Reconciling future schedule activities after activation ([KZ-E06-T13](T13-reconcile-future-activities-on-plan-change.md)).
- The weekly programming and the rotating workout sequence.
- Moving plan definitions from JSON to the database.

## Result

Not started.
