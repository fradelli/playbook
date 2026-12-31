---
id: KZ-E06-T60
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T59]
---

# Review the exercise instructions and show them in the catalog exercises

## Objective

Let a user read reviewed instructions of a catalog exercise in the language of the app.

## Context

- Split on 2026-12-31 from [KZ-E06-T50](T50-use-exercise-catalog-in-program-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- In the small library, 49 of the 64 exercises have instructions, and 17 of those are in English. Catalog exercises have none.
- 2026-12-29, owner: the existing instructions are reviewed and kept, and an exercise without them shows no button.

## Inputs

- `data/exercises.json`: steps, cues, and risks.
- `data/catalogs/exercicios.json`: the catalog exercises.
- The replacements recorded by KZ-E06-T59.

## Deliverables

- The 49 reviewed instructions in pt-BR and en, each attached to its exercise.
- The instructions button in the workout, only for exercises that have them.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Review the 49 texts, translate them, and give them to the owner for approval.
- [ ] Attach each text to its exercise and validate it in `pnpm data:check`.
- [ ] Show the button and the text during a workout.

## Validation

- `pnpm run ci` passes.
- A component test covers an exercise with instructions and one without.

## Acceptance criteria

- [ ] Each of the 49 instructions exists in pt-BR and en and belongs to one exercise.
- [ ] An exercise without instructions shows no button.

## Out of scope

- Writing instructions for exercises that have none.
- Medical or injury advice.

## Result

Not started.
