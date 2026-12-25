---
id: KZ-E07-T07
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E05-T05]
---

# Add the food composition table

## Objective

Give the app a shared table of foods with energy and macronutrients, so that a food in a plan or in a recorded meal can show its values.

## Context

- The nutrition screens of KZ-E07-T01, T02, T03, and T06 are done. They keep food as text and show no calories or macronutrients.
- The source is TACO, 4th edition (NEPA, Unicamp, 2011). Unconfirmed: it allows total or partial reproduction when the source is cited. Confirm the text in the original document before the data enters this public repository.

## Decisions

- 2026-12-22, owner: each food of a meal shows its calories and macronutrients, from a food table such as TACO. See the [product rules](README.md#product-rules).
- 2026-12-22, owner: this task comes after the screens. Each item of the table is stored in the database, as a food catalogue. Foods are separated by type, such as animal proteins, leafy vegetables, and other vegetables, following good nutritional practice.

## Inputs

- `docs/architecture/DATA-MODEL.md` — data model.
- `prisma/models/nutrition.prisma` and `prisma/models/catalog.prisma` — nutrition tables and the existing shared catalog.
- `scripts/seed-catalog.mjs` and `scripts/validate-data.mjs` — the repeatable seed (`catalog:check`, `catalog:apply`) and the validation of files under `data/`.
- `src/components/shared/plan-list/plan-list.utils.ts` — existing search that ignores accents and case.
- `docs/product/P0.md`, `docs/guides/NUTRITION.md` (section "Limites de uso"), and `docs/plans/nutrition/E07.md` — rules that exclude calorie calculation today.
- TACO, 4th edition — values per 100 g.

## Expected behavior

- The table is shared by every workspace and read-only in the app.
- Each food has a stable code, a name, the source, and energy, protein, carbohydrate, and fat per 100 g.
- A value that the source gives as trace, not analysed, or absent stays distinct from zero.
- Each food belongs to one group. The proposal starts from the food groups of TACO and of the Guia Alimentar para a População Brasileira. The owner approves the list of groups before the data is loaded.

## Deliverables

- The checked data file with the source citation, its schema, and a repeatable seed.
- A migration with its rollback, and a search by name that ignores accents and case.
- The updated product documents, tests, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm the permission and the citation text in the original document.
- [ ] Propose the food groups with their sources and get the owner's approval.
- [ ] Prepare and check the data file against the source.
- [ ] Add the table, the seed, and the search.
- [ ] Record the decision that replaces the rule against calculating calories.

## Validation

- A test compares the number of foods and a sample of rows with the source.
- Running the seed twice changes nothing.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] An empty database receives every food of the file, each with its source.
- [ ] Every food has one approved group, and foods can be listed by group.
- [ ] A missing value is never stored or shown as zero.
- [ ] A search for "pao" finds foods with "pão".

## Out of scope

- Showing values in the plan or on the meal card: KZ-E07-T08.
- Branded products, recipes, and foods registered by the person.
- Copying the TBCA table, whose terms of use are unknown.

## Result

Not started.
