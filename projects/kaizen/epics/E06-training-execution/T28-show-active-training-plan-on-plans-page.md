---
id: KZ-E06-T28
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Show the active training plan on a Plans page

## Objective

Add a "Planos" entry to the main navigation that opens `/plans`, a read-only page showing the workspace's active training plan with its workouts and exercises.

## Context

- Kaizen has no page for the plan today. Routes on `developer` (`94302c7`) are `/`, `/workout`, `/workout/activity/[occurrenceKey]`, `/nutrition`, and `/foundations`.
- `queryPublicTrainingPlan` already returns the active plan as `PublicTrainingPlanDto`, with sessions, exercises, sets, prescribed text, rest, and notes. No page uses it.
- The approved experience in `docs/product/telas/planos.md` places **Planos** in the main navigation at `/plans` and opens each plan in reading mode first. This task delivers that reading mode for the active plan. Creating and editing come in [KZ-E06-T29](T29-create-and-edit-training-plans.md).
- The navigation links pick their label and icon with a ternary on `/workout`, so a third item needs a label key and an icon per item.

## Decisions

Made by the owner on 2026-12-04:

- The Plans page comes before Diet, so the app is usable sooner.
- First a read-only page for the active plan, then creation and editing in a second task.
- Priority `P1`.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer` (`94302c7`).

- `docs/product/telas/planos.md`: section 1 for the entry point, the route, and reading mode.
- `docs/plans/training/PLANOS-DE-TREINO.md`: "Editor e navegação" and "Andamento da implementação", so the read page does not block the editor.
- `docs/architecture/TARGET-ARCHITECTURE.md`: layer boundaries for the new route.
- `src/features/training/data/training-queries.ts`: `queryPublicTrainingPlan`, the read the page uses.
- `src/features/training/application/get-public-training-plan.ts` and `training-dto.ts`: the available and unavailable result shapes.
- `src/components/shared/app-shell/components/app-shell-navigation/app-shell-navigation.constants.ts`: `APP_SHELL_NAVIGATION_ITEMS`.
- `src/components/shared/app-shell/components/app-shell-navigation/components/app-shell-navigation-links/app-shell-navigation-links.tsx` and `app-shell-navigation.test.tsx`: label and icon selection.
- `src/app/nutrition/page.tsx`: an existing page to match for layout and metadata.
- `messages/pt-BR.json` and `messages/en.json`: shell and training copy.

## Expected behavior

- The main navigation shows a third icon, "Planos", with a tooltip and `aria-current` on `/plans` and its subpaths.
- `/plans` shows the active plan's name or version, then each workout in plan order with its duration, intensity, and notes.
- Each workout lists its exercises in order with block, sets, prescribed text, rest, and notes.
- Without an active plan, the page shows an empty state that explains there is no active plan. No create button appears until KZ-E06-T29.
- The page has no edit, duplicate, archive, or activate action.
- Offline behavior: the page follows the other server-rendered pages. No new offline path is added.

## Deliverables

- `src/app/plans/page.tsx`, a Server Component that reads `queryPublicTrainingPlan`.
- A read-only plan view under `src/features/training/ui/`, following the feature folder pattern.
- A "Planos" item in `APP_SHELL_NAVIGATION_ITEMS`, with a label key and an icon per item.
- `pt-BR` and `en` messages for the page, the empty state, and the navigation label.
- Unit tests for the navigation item and the plan view, including the empty state.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Give each navigation item its own label key and icon, and add "Planos".
- [ ] Add `/plans` and the read-only plan view.
- [ ] Add the empty state for `active_plan_not_found`.
- [ ] Add messages, unit tests, and the CHANGELOG entry.
- [ ] Run the manual journey on a throwaway local database with the imported plan.

## Validation

- `pnpm run ci` passes.
- Unit tests prove that the navigation renders three items with distinct labels and marks `/plans` as current.
- Unit tests render the plan view with two workouts and the empty state.
- Manual journey on a throwaway local database: import the plan, open "Planos" from the navigation on desktop and mobile, and compare workouts and exercises with the imported plan. Then open `/plans` on a database without an imported plan and see the empty state.

## Acceptance criteria

- [ ] The main navigation has a "Planos" entry that opens `/plans`.
- [ ] `/plans` shows every workout and exercise of the active imported plan in plan order.
- [ ] Without an active plan, `/plans` shows the empty state and no error.
- [ ] The page offers no action that changes the plan.

## Out of scope

- Creating, editing, duplicating, archiving, or activating plans: [KZ-E06-T29](T29-create-and-edit-training-plans.md) and later tasks.
- Listing plans that are not active.
- Changes to the schedule or the executor.

## Result

Not started.
