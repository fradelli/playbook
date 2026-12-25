---
id: KZ-E12-T30
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T29]
---

# Share the plan list between training and nutrition

## Objective

The lists of training plans and of nutrition plans are the same page with different data: same layout, same card, same search, and same actions.

## Context

- The nutrition list was built with its own card and buttons, although the training list existed. It has no search, the switch and "Criar plano" sit in another place, and a plan without a name shows no title.
- The other choices of the app use the native select; the schedule uses the select of the design system, whose list opens over the page.

## Decisions

- 2026-12-24, owner: the "⋯" button stays in the top right corner of the plan card and holds "Tornar ativo" and "Excluir". Both screens use exactly the same card.
- 2026-12-24, owner: nutrition gets the plan search that training has.
- 2026-12-24, owner: screens with the same pattern have the closest possible layout and use the same components.
- 2026-12-24, owner: every choice list uses the native select of the phone.
- 2026-12-24, owner: the main color is the neutral of `@fradelli/ui` 0.10.0.

## Inputs

- `src/features/training/ui/components/training-plan-list/` and `src/features/nutrition/ui/components/nutrition-plan-list/`.
- `src/components/shared/link-card/` and `src/components/shared/more-actions-menu/`.
- `src/features/schedule/ui/components/schedule-select/`.

## Expected behavior

- Both lists show, in this order: the "Treino · Alimentação" switch, the search with "Novo plano" beside it, and the cards. Changing between them moves nothing.
- The menu of a plan that is not active has "Tornar ativo" and "Excluir"; the active plan has only "Excluir". "Excluir" stays unavailable, marked "Em breve", until KZ-E06-T32.
- The pencil renames a plan in both lists. In nutrition it saves a new version, as the editor does.
- "Editar" of a nutrition plan stays on the page of the plan, which the card opens.
- An incomplete nutrition plan explains what is missing instead of asking for confirmation.

## Deliverables

- `PlanList` in `src/components/shared/`, used by both screens, and the replaced components removed.
- `renameNutritionPlan` with its Server Action.
- `ScheduleSelect` built on `NativeSelect`.
- Tests, the pattern table, the product page of nutrition plans, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Extract the training list and use it in both screens.
- [x] Rename a nutrition plan from the list.
- [x] Use the native select in the schedule.
- [x] Update the documents and the CHANGELOG.
- [x] Compare both screens in a browser on phone and desktop widths.

## Validation

- Unit tests cover the search, the menu, activation, the incomplete plan, renaming, and the return of focus.
- `pnpm run ci` passes.

## Acceptance criteria

- [x] Both lists render the same shared component, and the same elements are in the same position on both.
- [x] The nutrition list has the search.
- [x] The "⋯" button is in the top right corner of the card, with "Tornar ativo" and "Excluir".
- [x] No screen uses the select whose list opens over the page.

## Out of scope

- Deleting plans: KZ-E06-T32.
- The page of one plan, and the training plan editor (KZ-E06-T31).

## Result

Done on 2026-12-25: [Kaizen PR #144](https://github.com/fradelli/nextjs-kaizen-app/pull/144), squash-merged into `developer` as `6c57c5d`; all seven CI checks passed on the merged head. Planning in playbook PR #159. An independent agent review approved it.

- In Chromium at 375 px and 1280 px, the switch, the search, "Novo plano", the first card, and its "⋯" button have the same coordinates on both screens.
- The browser tests of the schedule pass with the native select (14 of 14).
