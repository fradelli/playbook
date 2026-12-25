---
id: KZ-E12-T28
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [DS-E02-T21]
---

# Make each loading screen look like its page

## Objective

Give each page a loading screen with the same structure as the page, so that opening a workout or going back to a list does not flash an unrelated layout.

## Context

- 2026-12-22, owner: opening a workout from the training page, or going back to it, shows a loading screen that has nothing to do with either page.
- On `developer` (`f7ac104`), the `loading.tsx` files of `training`, `plans`, `workout`, and `nutrition` in `src/app/` render the same `RouteLoading`: two bars and one block of 60% of the screen height. It announces "Carregando a agenda" on every page. [KZ-E12-T02](T02-add-security-headers-and-route-states.md) created the first one, for the schedule.
- The pages below `/plans` have no loading file, so they inherit the one of `/plans`. A workout opened from the schedule, in `src/app/@workout/`, has none.
- Kaizen already installs `@fradelli/ui` `0.10.0`, which has the component skeletons of [DS-E02-T21](../../../design-system/epics/E02-component-quality/T21-add-component-skeletons.md).

## Inputs

- `src/components/shared/route-loading/`: the shared loading screen, and `routeStates.loading` in `messages/pt-BR.json` and `messages/en.json`.
- `src/app/**/page.tsx` and `src/app/**/loading.tsx`: the pages and the loading screen each one has.
- `src/components/shared/page-layout/`, `page-header/`, and `plan-list/`: the structure that the pages share.
- `docs/product/telas/guia-de-estilo.md`: section "Component patterns", row "Loading a page".
- `docs/product/telas/alimentacao-do-dia.md`: section "Page", which names the shared loading screen.
- `fradelli/design-system: README.md`: section "Loading skeletons".
- `fradelli/design-system: src/stories/patterns/PageLoading.stories.tsx`: a full page, loading and loaded.

## Expected behavior

- These pages have a loading screen with their own header, card shapes, and spacing, on phone and desktop:
  - the training page: `/training`;
  - the plan lists: `/plans` and `/plans/nutrition`, which share one, as they share `PlanList`;
  - a training plan and its workout: `/plans/[planId]` and `/plans/[planId]/[sessionId]`;
  - a nutrition plan and its editor: `/plans/nutrition/[planVersionId]` and its `/edit`;
  - the schedule: `/workout`;
  - an activity opened from the schedule or by its address: `/workout/activity/[occurrenceKey]`;
  - the diet of the day: `/nutrition`.
- A component with loaded content keeps its skeleton beside it, built from the design system skeletons.
- The main navigation stays in place during the loading.
- The loading is announced once to screen readers, in Portuguese and English, with a text that fits the page.

## Deliverables

- A loading screen per page and the skeletons of the components.
- `RouteLoading` removed, or reduced to the region that announces the loading.
- Tests, the updated style guide row and screen documents, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] List the pages and the loading screen each one shows today.
- [ ] Show the owner the training page and the workout page, loading and loaded, before the others.
- [ ] Build the remaining loading screens.
- [ ] Check that content does not move when it replaces the loading screen.

## Validation

- Component tests cover the announcement and that nothing in a loading screen receives focus.
- Manual check with a slow connection, on phone and desktop widths, going into a workout and back.
- `pnpm run ci` passes.

## Acceptance criteria

- [ ] No page listed above shows the generic block while it loads.
- [ ] The header and the first card stay in the same position when the content arrives.
- [ ] Going from the training page to a workout, and back, never shows the loading screen of another page.
- [ ] The announced text does not name the schedule on any other page.

## Out of scope

- Making pages load faster.
- Loading states of buttons and forms.
- `/plans/nutrition/new`, which reads no data, and `/foundations`.
- Suna's loading screens.

## Risks

- The loading file of `/plans` also covers the pages below it, so the plan list shape can appear before a plan or a workout. Check this with a production build; a route group can limit that file to the list.
- [DS-E03-T08](../../../design-system/epics/E03-mira-adoption/T08-replace-loading-region.md) plans to remove `LoadingRegion`, which `RouteLoading` uses. Keep the announcement in one shared component, so that only it changes later.

## Result

Not started.
