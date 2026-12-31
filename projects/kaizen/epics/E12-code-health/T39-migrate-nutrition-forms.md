---
id: KZ-E12-T39
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T36]
external: [KZ-E10-T16 is in developer]
---

# Migrate the nutrition forms to React Hook Form

## Objective

The nutrition program editor and the record of a meal show each error at its field before saving, with the shared form parts.

## Context

- The editor already marks fields and goes to the first error, but only after "Salvar", and its message "Revise os campos destacados." does not say which.
- `checkDraft` in the browser repeats only part of the rules of the server, so some errors appear only after the server answers.
- An error in a closed meal, or in a list such as `mealIds`, `options`, or `items`, has no field to mark.

## Inputs

- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard.
- `docs/decisions/FORMS.md` — created by KZ-E12-T36.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Boundaries", "Client Components", and "Server Actions".
- `src/features/nutrition/domain/nutrition-plan-composition.rules.ts` — every rule and limit.
- `src/features/nutrition/ui/components/nutrition-plan-editor/` — the editor, its cards, `nutrition-text-field/`, and `nutrition-plan-editor.utils.ts`.
- `src/app/programs/nutrition/nutrition-plan-actions.ts` and `src/app/nutrition/nutrition-day-actions.ts` — the server validation.
- `src/features/nutrition/ui/components/nutrition-day-page/components/nutrition-meal-card/` — the record of a meal.

## Deliverables

- One schema for the edited nutrition program in `src/features/nutrition/application/`, which calls the domain rules and replaces `checkDraft` and `issuesToErrors`.
- The editor on one form, with day types, meals, options, and foods on `useFieldArray` and a `keyName` other than `id`.
- The quantity and the comment of a meal, and the dialog that adds a food, on the shared field.
- `nutrition-text-field/` removed in favor of the shared field.
- Texts in both languages, tests, and `CHANGELOG.md`.

## Subtasks

- [ ] Write the schema and a test for each issue code.
- [ ] Migrate the editor, with the leave question, the conflict, and the incomplete active program.
- [ ] Show the error of a list on its card, and open a closed meal from the summary.
- [ ] Migrate the record of a meal and the dialog that adds a food, in the structure of KZ-E10-T16.

## Validation

- `pnpm run ci` passes.
- `rg -n "checkDraft|issuesToErrors|NutritionTextField" src` finds nothing.
- Manual check at 375 and 1280 px on a throwaway local database: create, edit, reorder, conflict, and an error in a closed meal.

## Acceptance criteria

- [ ] Leaving the name of an option empty marks it before saving.
- [ ] A minimum energy above the maximum shows one error for the pair, and correcting either value clears it.
- [ ] Choosing an error of a closed meal in the summary opens the meal with the focus on the field.
- [ ] Every issue code of the nutrition rules has a test that finds its message on the screen.

## Out of scope

- New nutrition rules or fields, and choosing foods from the table (KZ-E07-T08).

## Rollback

Revert the pull request. The task changes no data.

## Result

Not started.
