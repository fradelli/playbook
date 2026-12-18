---
id: KZ-E06-T30
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T28]
---

# Redesign the plans list, plan page, and workout page and choose the active plan in the app

## Objective

Make the Plans page a compact list with one card per plan, named by the person, that opens the plan when clicked, and that renames the plan from a pencil beside its name. Turn the plan page into a summary of its workouts, where the plan becomes active. Each workout opens the workout screen, read only until "Iniciar treino". The active training plan becomes data owned by the database instead of `data/active.json`.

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
- A plan has a name the person edits. Until it is renamed, an imported plan shows a neutral "unnamed plan" label, never an invented name. No screen shows the technical ID or the version.
- One card per plan: it shows the active version, or the newest version when the plan is not active. Opening an earlier version opens the one the list shows.
- Renaming is a pencil beside the plan name, and activation lives in the plan page menu. Future workouts from the previous plan stay on the schedule until KZ-E06-T13.
- The active plan is chosen only in the database. The import no longer activates training plans from `data/active.json`, and moving the plan definitions themselves out of JSON is a separate task.
- On 2026-12-14 the owner added the plan page redesign to this task, from an approved reference image: header with the plan name, version, workout count, edit button, and menu; a "Treinos do plano" section of compact workout cards; no workout start on the plan page; no Programação or Evolução tabs yet.
- The plan has no description field, so the header shows none. The edit button renames the plan until KZ-E06-T29 delivers the editor. "Novo treino" stays disabled, and the workout cards have no menu, because adding, editing, duplicating, reordering, and removing workouts have no use case, and imported versions are immutable in the database.
- On 2026-12-14 the owner also decided:
  - a plan workout opens the workout screen itself, read only until "Iniciar treino", instead of a separate reading page;
  - plan cards and workout cards are one card, with only the tile and the description changing;
  - the rename pencil sits beside the name, the plan cards lose their actions menu, and every back control is the same arrow button.
  - the pencil edits the name in place, with no dialog: Enter or leaving the field saves, and Esc gives up.
  - the in-place title editor is a shared component for every title in the app, and plan workouts are renamed with it too.
  - a renamed workout shows its new name everywhere, workouts already done included. The imported name stays in the workout definition.
  - versions are not shown: a plan reads as one plan. Earlier versions stay in the database only for the workouts recorded with them, and the rule for saving changes belongs to [KZ-E06-T29](T29-create-and-edit-training-plans.md).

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
- Clicking the card or pressing Enter on it opens the plan. The rename pencil turns the name into a field without opening the plan.
- The pencil makes the name editable where it is, all selected. Saving trims the name, rejects an empty one, and updates the list.
- "Tornar ativo" appears only on inactive plans. It names the plan being replaced and asks for confirmation. Confirming supersedes the current activation and activates the chosen version in one transaction; repeating it changes nothing.
- The import still loads plan versions and their schedule, and it no longer creates or changes training activations. Nutrition activation keeps following its pointer.
- Workouts already recorded keep the version they used.
- The plan page header shows the plan icon, name, active badge, and workout count, with a pencil beside the name that renames the plan. An inactive plan has a menu with "Tornar ativo". The address of an earlier version opens the version the list shows.
- The plan page lists the main workouts as compact cards lettered A, B, C in plan order, then the warm-ups. Each card shows the workout name, exercise count, and planned duration, and opens the workout screen. The plan page has no exercise lists and no workout start.
- A pencil beside a main workout name renames the workout in every version of the plan. The plan, the workout screen, the schedule, and workouts already done show the new name. Warm-ups keep their names.
- The workout screen of a plan workout shows the exercises, their empty sets, history, and execution tips read only, with "Iniciar treino" at the top for a main workout of the active plan. Starting opens the workout screen of today's workout, where sets are recorded.

## Deliverables

- An additive migration with a table for plan names keyed by plan ID, and `plan_activation.pointer_import_batch_id` made optional for activations chosen in the app.
- An additive migration with a table for workout names keyed by plan ID and workout ID, read wherever a workout name is shown.
- The shared in-place title editor in `src/components/shared`.
- Use cases and Server Actions to rename a plan, to rename a workout, and to activate a plan version, with origin and input validated on the server.
- The grouped list, the shared link card, the search, and the rename pencil, built with `@fradelli/ui` components and Lucide icons.
- The redesigned plan page: header, activation menu, workout cards, and empty state, without the workout start or any version.
- The read-only workout screen of a plan workout, replacing the workout reading page.
- The import and the persisted data check updated for activations owned by the database.
- `pt-BR` and `en` messages, unit and integration tests, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Add the migration and the name and activation repository methods.
- [x] Add the rename and activate use cases and Server Actions.
- [x] Group the list by plan and redesign the page, cards, search, and rename pencil.
- [x] Redesign the plan page with the header, activation menu, and workout cards.
- [x] Open plan workouts on the read-only workout screen.
- [x] Stop the import from activating training plans and update the persisted data check.
- [x] Add messages, tests, and the CHANGELOG entry.
- [ ] Check the page on desktop and mobile, by mouse and keyboard, on a local database.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations and build.
- Integration tests prove that renaming persists, that a renamed workout shows its new name on the plan and on finished workouts while the record keeps its imported name, that activation leaves exactly one current training activation, and that importing again keeps the activation chosen in the app.
- Manual check on a local database, desktop and mobile, by mouse and keyboard.

## Acceptance criteria

- [x] The list shows one card per plan, without technical IDs, version badges, or an "Abrir" button.
- [x] Clicking a card opens the plan, and the rename pencil works without opening it.
- [x] Renaming a plan shows the new name in the list and on the plan page after reloading.
- [x] Renaming a workout shows the new name on the plan, the workout screen, the schedule, and workouts already done.
- [x] Making another plan active leaves exactly one active plan, and running the import again keeps it.
- [x] Searching by name filters the list.
- [x] The plan page shows the workouts as cards in plan order, each opening the workout screen, with no workout start and no technical plan ID.
- [x] The workout screen of a plan workout records nothing until "Iniciar treino".
- [x] Recorded workouts keep what they recorded, and no screen shows a plan version.

## Out of scope

- Creating and editing plans ([KZ-E06-T29](T29-create-and-edit-training-plans.md)).
- Archiving, deactivating, and deleting plans.
- Reconciling future schedule activities after activation ([KZ-E06-T13](T13-reconcile-future-activities-on-plan-change.md)).
- The weekly programming, the rotating workout sequence, and the Programação and Evolução tabs.
- Adding, editing (beyond the name), duplicating, reordering, and removing workouts.
- Moving plan definitions from JSON to the database.

## Result

Done on 2026-12-14: [Kaizen PR #120](https://github.com/fradelli/nextjs-kaizen-app/pull/120), merged into `developer` as `6e72ca3`; all seven CI checks passed. Planning in playbook PR #118.

- One named card per plan with search, in-place renaming of plans and workouts (`EditableText`), workout names in `training_session_name`, the active plan chosen in the app and kept by the import, and the read-only workout screen for plan workouts. Migrations `20261214040757_training_plan_names_and_app_activation` and `20261214160000_training_workout_names`, both additive.
- `pnpm run ci`: 769 unit and 99 integration tests on PostgreSQL, build, and audit. Manual check on a local database by mouse and keyboard; the pull request records no mobile check.
- Covered by code review only: the redirect from an earlier version, because the local database had no plan with two versions. "Iniciar treino" was not pressed.
