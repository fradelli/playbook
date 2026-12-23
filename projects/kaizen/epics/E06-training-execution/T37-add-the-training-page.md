---
id: KZ-E06-T37
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T30]
---

# Add the training page with the workouts of the active plan

## Objective

Give training its own page in the main navigation, which lists every workout of the active training plan, so that a person finds a workout without opening Plans or the calendar.

## Context

- 2026-12-22, owner: training needs a page of its own, as the diet has. It shows all the workouts of the active plan. Changing the active plan stays in Plans.
- The navigation has "Alimentação", "Agenda" (`/workout`), and "Planos". The workouts of a plan appear only on the calendar or inside the plan page.
- 2026-12-22, owner: the clickable prototype is approved, with priority `P1`.
- 2026-12-22, owner, after testing the page: a page does not repeat its own name as a title. The page is called "Treinos", and its title is the name of the active plan.

## Inputs

- `docs/product/telas/planos.md`: plan rules.
- `docs/product/telas/guia-de-estilo.md`: appearance.
- `src/features/training/ui/components/training-plan-view/`: workout cards of the plan page.
- `src/app/plans/[planId]/[sessionId]/page.tsx`: workout page, where a workout starts.
- `src/components/shared/app-shell/components/app-shell-navigation/`: main navigation.

## Expected behavior

- "Treinos" is an item of the main navigation and opens `/training`. "Agenda" keeps its address and content.
- The title of the page is the name of the active plan, with "Trocar plano" beside it and no "Treinos" heading. The page shows its workouts in plan order, and its warm-ups in a separate section. It uses the same card content as the plan page: letter, name, exercise count, and planned duration.
- A workout opens its existing page, where the person sees the exercises and starts it. "Back" returns to the page the person came from.
- The page does not edit, rename, or activate anything. A "Trocar plano" link opens Plans.
- Without an active plan, the page says so and links to Plans. An active plan without workouts has its own message.

## Deliverables

- Clickable prototype approved by the owner, and the screen document in `docs/product/telas/`.
- The page and the navigation item, in Portuguese and English.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Get the owner's approval of the prototype.
- [x] Write the screen document.
- [x] Read the active plan of the workspace with the existing training queries.
- [x] Build the page and its empty states, reusing the workout card without its editing actions.
- [x] Add the navigation item and check that four items fit on a phone.
- [x] Return from the workout page to the page the person came from.

## Validation

- Component tests cover an active plan, no active plan, and an active plan without workouts.
- An integration test activates another plan and reads its workouts, with two workspaces.
- Manual check on phone and desktop widths, and by keyboard.
- `pnpm run ci` passes.

## Acceptance criteria

- [x] The page lists every workout of the active plan of the workspace, in plan order, and none of another plan.
- [x] After another plan becomes active in Plans, the page shows the workouts of that plan.
- [x] A workout opened from the page can be started, and "Back" returns to the training page.
- [x] Without an active plan, the page links to Plans.

## Out of scope

- The diet page of the day: KZ-E07-T02.
- Creating and editing plans: KZ-E06-T31.
- Suggesting the next workout or changing the calendar.

## Result

Done on 2026-12-22: [Kaizen PR #131](https://github.com/fradelli/nextjs-kaizen-app/pull/131), squash-merged into `developer` as `23b420e`; all seven CI checks passed on the merged head `79bf04e`. The owner tested and approved the page. Planning in playbook PR #142.

- Component tests cover an active plan, no active plan, and a plan without main workouts. An integration test activates another plan and reads its workouts with two workspaces.
- Browser check with synthetic data at 375 px and on desktop, in Portuguese and by keyboard: open a workout, go back, start it, and activate another plan.
- After that check, the owner asked for the plan name as the title and "Treinos" as the page name. The new header was checked again on phone and desktop; starting a workout was not repeated.
- The page still uses the generic loading screen. The active plan is shared by all workspaces until KZ-E17-T08.
