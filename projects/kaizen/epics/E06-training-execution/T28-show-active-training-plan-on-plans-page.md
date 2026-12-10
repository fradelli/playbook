---
id: KZ-E06-T28
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# List training plans, open one, and start a workout from it

## Objective

Add a "Planos" entry to the main navigation. It opens a list of the workspace's training plans. Each plan opens on its own read-only page, and a workout of the active plan can be started from it, entering today's schedule at the nearest quarter hour.

## Context

- Kaizen has no page for plans today. Routes on `developer` (`f2ef474`) are `/`, `/workout`, `/workout/activity/[occurrenceKey]`, `/nutrition`, and `/foundations`.
- `queryPublicTrainingPlan` already returns the active plan as `PublicTrainingPlanDto`, with sessions, exercises, sets, prescribed text, rest, notes, and compatible warm-ups. No page uses it.
- The import loads four plan versions from `data/plans/` into `training_plan_version`, and `plan_activation` marks the active one.
- The approved experience in `docs/product/telas/planos.md` places **Planos** in the main navigation at `/plans`, lists the active plan first, includes the imported plans, and opens each plan in reading mode. Creating and editing come in [KZ-E06-T29](T29-create-and-edit-training-plans.md).
- `addTrainingActivity` already adds a structured workout to a date, with its session, a warm-up choice (`automatic`, `none`, or a session ID), and planned start and end on the quarter-hour grid. A structured workout can start on any date that has begun, whatever its planned start.
- The database does not store the order of workouts within a plan, and the current read sorts them by ID, which puts the warm-ups first.
- The navigation links pick their label and icon with a ternary on `/workout`, and the mobile bar has a fixed two-column layout.

## Decisions

Made by the owner on 2026-12-04:

- The Plans page comes before Diet, so the app is usable sooner. Priority `P1`.
- The page lists plans, each plan opens on its own page, and a workout can be started from it, all in this task.
- A started workout that was not on today's schedule is added to today with its start at the nearest quarter hour: 10:07 becomes 10:00 and 10:08 becomes 10:15.
- Starting opens a short dialog with the suggested warm-up, which can be changed or removed, and the "Iniciar" button.
- When the same workout is already on today's schedule and not completed, starting opens that workout instead of creating another.

Default chosen during planning, the owner may change it in review:

- The plan page lists the main workouts first and then the warm-ups, each group by ID, because the plan order is not stored.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`f2ef474`).

- `docs/product/telas/planos.md`: section 1 for the entry point, the list, and reading mode.
- `docs/plans/training/PLANOS-DE-TREINO.md`: "Editor e navegação" and "Andamento da implementação", so the pages do not block the editor.
- `docs/architecture/TARGET-ARCHITECTURE.md`: layer boundaries for the new routes.
- `src/features/training/data/training-queries.ts`: `queryPublicTrainingPlan` and `queryFixedWorkspaceTrainingDay`, and the place for a list query and a read by plan ID.
- `src/features/training/application/get-public-training-plan.ts` and `training-dto.ts`: the plan result shapes.
- `src/features/training/data/prisma-training-repository.ts`: `findActiveTrainingPlan`, `addTrainingActivity`, and the warm-up handling for structured workouts.
- `src/features/training/application/mutate-training-day.ts` and `src/app/workout/training-actions.ts`: the add-activity use case and server action.
- `src/features/training/domain/training-schedule-time.ts`: the quarter-hour grid and `roundUpToQuarterHour`.
- `src/features/training/domain/training-edit-window.ts`: the execution date rule and the `America/Sao_Paulo` clock.
- `src/app/workout/activity/[occurrenceKey]/page.tsx` and `src/features/training/ui/components/training-day-page/components/training-activity-controls/training-activity-controls.tsx`: the executor the start leads to.
- `src/components/shared/app-shell/components/app-shell-navigation/app-shell-navigation.constants.ts`, `components/app-shell-navigation-links/app-shell-navigation-links.tsx`, its CSS module, and `app-shell-navigation.test.tsx`.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- The main navigation shows a third icon, "Planos", with a tooltip and `aria-current` on `/plans` and its subpaths. The mobile bar has three columns.
- `/plans` lists the imported plans, the active one first, each with its name or ID, version, workout count, state ("Ativo" or "Disponível"), and "Abrir". Without any plan, it shows an empty state and no create button until KZ-E06-T29.
- `/plans/[planId]` shows the plan read-only: each workout with duration, intensity, and notes, then its exercises in order with block, sets, prescribed text, rest, and notes. An unknown ID shows the not-found page.
- Each main workout of the active plan has "Iniciar treino". Warm-ups and workouts of plans that are not active have no start action.
- When that workout is on today's schedule and not completed, "Iniciar treino" opens it in the executor, without a dialog.
- Otherwise the dialog shows the suggested warm-up, a list to change it, and "Sem aquecimento". "Iniciar" adds the workout to today with start at the nearest quarter hour and end at start plus the workout duration rounded up to the quarter hour, then opens the executor already started.
- Closing the dialog adds nothing. Repeating "Iniciar" after a lost response does not add a second workout.
- Dates use `America/Sao_Paulo`. A start near midnight stays on today's date.
- Offline behavior: the pages follow the other server-rendered pages. "Iniciar" shows the current save error when the request fails. No offline queue is added.

## Deliverables

- `src/app/plans/page.tsx` and `src/app/plans/[planId]/page.tsx`, Server Components.
- A list query and a read-by-ID query for plans, following the feature layers.
- A read-only plan view and a start dialog under `src/features/training/ui/`.
- A start use case and server action that reuse the add-activity path, with nearest-quarter-hour rounding, the already-scheduled check, and an idempotency key.
- A "Planos" navigation item, with a label key and an icon per item and a three-column mobile bar.
- `pt-BR` and `en` messages.
- Unit tests for rounding, the list, the plan view, the start dialog, and the navigation, and PostgreSQL integration tests for starting a workout.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Give each navigation item its own label key and icon, add "Planos", and use three columns on mobile.
- [x] Add the plan list and the read-by-ID queries.
- [x] Add `/plans` and `/plans/[planId]` with the read-only view and the empty state.
- [x] Add nearest-quarter-hour rounding with tests.
- [x] Add the start use case and server action: open an already-scheduled workout, or add one to today with the chosen warm-up, idempotently.
- [x] Add the start dialog and open the executor already started.
- [x] Add messages, tests, and the CHANGELOG entry.
- [x] Run the manual journey on a throwaway local database with the imported plans.

## Validation

- `pnpm run ci` passes, including PostgreSQL integrations and build.
- Unit tests prove that 10:07 rounds to 10:00, 10:08 to 10:15, and 23:53 stays on the same date.
- Unit tests render the list with the active plan first, the plan view with main workouts before warm-ups, and the empty state.
- Integration tests: starting a workout not on today's schedule adds one activity with the rounded start and the chosen warm-up. Starting a workout already scheduled today adds nothing and returns that activity. Repeating the same request adds nothing.
- Manual journey on a throwaway local database with the imported plans, on desktop and mobile:
  - Open "Planos", see four plans with the active one first, and open each.
  - Start a workout that is not scheduled today, change the warm-up, and see the executor started and the workout in today's schedule at the nearest quarter hour.
  - Start the workout that is scheduled today and land on it, with no duplicate in the schedule.
  - Close the dialog without starting and see nothing added.

## Acceptance criteria

- [x] The main navigation has a "Planos" entry that opens the list of plans, with the active plan first.
- [x] Opening a plan shows every workout and exercise, main workouts before warm-ups, read-only.
- [x] Starting a workout not on today's schedule adds it to today at the nearest quarter hour, with the chosen warm-up, and opens the executor already started.
- [x] Starting a workout already scheduled today and not completed opens that workout and adds nothing.
- [x] Plans that are not active and warm-ups offer no start action, and no page offers to edit a plan.

## Out of scope

- Creating, editing, duplicating, archiving, or activating plans: [KZ-E06-T29](T29-create-and-edit-training-plans.md) and later tasks.
- Storing the plan order of workouts, which needs a migration and an importer change.
- Starting a workout on a date other than today.
- The plan sequence ("next workout") from `docs/product/telas/planos.md`.

## Result

Delivered in [Kaizen PR #112](https://github.com/fradelli/nextjs-kaizen-app/pull/112), squash-merged into `developer` at `a4439f0` on 2026-12-10. Every CI check passed on head `efe6437`: Governance, Quality, Test, Data integrity, Backup restore, Build, and Dependency audit.

- "Planos" is the third navigation item, and the mobile bar shows the three items on one row. `/plans` lists the four imported versions with `training_2026_09_v1` 1.1.0 active first. A plan page lists main workouts before warm-ups, and each workout opens its own page with the full prescription.
- Manual journey on a throwaway database at 11:13 on 2026-12-10: Pull, on today's schedule, linked straight to its occurrence; cancelling the Lower Body dialog added nothing; Push with "Footvolley Warmup" became one activity at 11:15–12:00 with that warm-up, and the executor opened with the clock running. Starting Push again opened the same activity.
- `pnpm run ci` passed in parts: 736 unit and 93 integration tests, build, and audit. Two unit runs each had one timeout under load in tests this branch does not change; each passed alone and the third run passed whole.
- The workout order follows the planning default, main workouts then warm-ups, because the plan order is not stored. KZ-E06-T29 has no open dependency now and stays PLANNED until the owner promotes it.
