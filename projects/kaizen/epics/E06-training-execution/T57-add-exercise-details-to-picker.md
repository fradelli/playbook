---
id: KZ-E06-T57
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31]
---

# Add exercise details to the picker

## Objective

Let a user see the muscles and the equipment of an exercise before adding it to a workout.

## Context

- Split on 2026-12-31 from [KZ-E06-T31](T31-add-training-plan-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- The picker shows only the name, the main muscle group, and the equipment. The catalog also has secondary muscles, and marks the ones inferred by a rule.

## Inputs

- `docs/product/telas/planos.md`: section 5, row "Detalhes".
- `src/features/training/ui/components/exercise-picker/`: the picker.
- `src/features/training/ui/components/workout-muscle-atlas/`: the muscle atlas.
- `src/features/training/domain/catalog-profile.ts`: the level, the portion, and the inference of each muscle.

## Deliverables

- A full-screen details view of an exercise, opened from its row in the picker.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Add a control on the row that opens the details without selecting the exercise.
- [ ] Show the atlas, the primary and secondary muscles, the required equipment, and the alternatives.
- [ ] Mark each inferred muscle.
- [ ] Allow selecting and favoriting from the details, and return to the same place in the list.

## Validation

- `pnpm run ci` passes.
- A browser check at 360 and 1440 px, by keyboard, in pt-BR and en.

## Acceptance criteria

- [ ] The details show primary and secondary muscles apart, and mark the inferred ones.
- [ ] Closing the details keeps the search, the filters, the selection, and the focus.

## Out of scope

- Exercise images and videos.
- Exercise instructions: [KZ-E06-T60](T60-review-exercise-instructions.md).

## Result

Not started.
