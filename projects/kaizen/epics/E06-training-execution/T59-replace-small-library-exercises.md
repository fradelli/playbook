---
id: KZ-E06-T59
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T50]
---

# Replace the small library exercises that the catalog has

## Objective

Make each program use the catalog exercise in place of its copy in the small library.

## Context

- Split on 2026-12-31 from [KZ-E06-T50](T50-use-exercise-catalog-in-program-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- The small library has 64 exercises. On 2026-12-29, 29 were identical to a catalog exercise, and the owner approved replacing 13 close ones. The approved table and the notes to keep are in the "Decisions" section of KZ-E06-T50.
- The other 22 enter the catalog in [KZ-E06-T51](T51-add-missing-exercises-to-catalog.md).
- `remada_invertida_pronada` has an external load in the catalog, but it uses body weight.

## Inputs

- `fradelli/playbook: projects/kaizen/epics/E06-training-execution/T50-use-exercise-catalog-in-program-editor.md`: "Decisions".
- `data/exercises.json` and `data/catalogs/exercicios.json`.
- `src/features/training/data/query-catalog.ts`: how an alias opens its exercise.
- `scripts/seed-catalog.mjs`: how aliases are loaded.

## Deliverables

- The recorded replacement of each of the 42 exercises, with the notes of the approved table.
- The corrected load type of `remada_invertida_pronada`.
- Tests and a `CHANGELOG.md` entry.

## Subtasks

- [ ] List the 29 identical pairs and show them to the owner before applying them.
- [ ] Record the 42 replacements, and keep the 22 exercises without one available to the programs that use them.
- [ ] Keep the chair dip until the owner confirms the position of its support.
- [ ] Correct the load type.

## Validation

- `pnpm catalog:check` and `pnpm run ci` pass.
- Loading the catalog twice into a throwaway database creates no duplicate.

## Acceptance criteria

- [ ] Searching for "Barra fixa pronada" shows one exercise, the catalog one.
- [ ] A program that used a replaced exercise opens with the catalog one and keeps its sets.
- [ ] A set of `remada_invertida_pronada` does not ask for an external load.

## Out of scope

- Converting recorded workouts.
- Adding exercises to the catalog: [KZ-E06-T51](T51-add-missing-exercises-to-catalog.md).

## Result

Not started.
