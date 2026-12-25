---
id: KZ-E07-T08
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E07-T06, KZ-E07-T07]
---

# Choose foods from the table in the nutrition plan

## Objective

Let a person link each food of the plan to the food table and give its quantity in grams or in volume, so that the app can show calories and macronutrients.

## Context

- KZ-E07-T06 delivered the editor. It stores food, quantity, and unit as text, so "3-4" and "a gosto" are valid quantities.
- KZ-E07-T03 delivered the meal card. It stores the recorded foods as text, including an extra food in g, ml, or L.
- `docs/product/telas/alimentacao-do-dia.md` says that no calorie or macronutrient shows. This task replaces that rule.

## Decisions

- 2026-12-22, owner: the plan gives the recommended grams, or the volume of a drink. See the [product rules](README.md#product-rules).
- 2026-12-22, owner: when creating the diet, the person chooses from the list of foods, separated by type.

## Inputs

- `src/features/nutrition/domain/nutrition-plan-composition.types.ts` and `src/features/nutrition/data/prisma-nutrition-plan-repository.ts` — plan items and how they are saved.
- `src/features/nutrition/ui/components/nutrition-plan-editor/` — the plan editor.
- `src/features/nutrition/ui/components/nutrition-day-page/components/nutrition-meal-card/` — the meal card of the day.
- `docs/product/telas/planos-alimentares.md` and `docs/product/telas/alimentacao-do-dia.md` — approved editor and day page.
- The food table and its search, from KZ-E07-T07.

## Expected behavior

- The editor shows the list of foods, separated by group. Typing a food suggests foods of the table. The person may keep a food that is not in the table, and it shows no values.
- The quantity is in grams, or in millilitres or litres for a drink.
- A household measure, such as a slice, enters the calculation only when the person gives its grams.
- The table gives values per 100 g. A volume enters the calculation only with a known density; otherwise the value stays absent.
- Foods already stored as text keep their text, with no automatic link.
- When a save fails or the connection drops, the editor keeps what was typed, as it does today.

## Deliverables

- The food search and the quantity fields in the editor, in Portuguese and English.
- One calculation rule, shared by the editor and the day, with unit tests.
- The two product documents updated, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Get the owner's decision on how to calculate drinks, because TACO gives values by mass.
- [ ] Get the owner's decision on whether an extra food added on the day also comes from the table.
- [ ] Store the link to the food and the measured quantity.
- [ ] Add the search and the fields to the editor.
- [ ] Add the calculation rule and its tests, and show the values in the plan and on the meal card of the day.

## Validation

- Unit tests cover grams, volume, a household measure with and without grams, a range, and a missing value.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] A linked food with a quantity in grams shows energy, protein, carbohydrate, and fat.
- [ ] The meal card shows the calories of the meal.
- [ ] A food without enough data shows that the information is missing, never zero.
- [ ] A plan saved before this task opens and saves with the same content.

## Out of scope

- Suggesting equivalent foods or quantities.

## Result

Not started.
