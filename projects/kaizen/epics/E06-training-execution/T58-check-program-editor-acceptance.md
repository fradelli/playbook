---
id: KZ-E06-T58
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31]
---

# Check the open acceptance items of the program editor

## Objective

Prove, fix, or decide each acceptance item of the program editor that Kaizen PR #161 left open.

## Context

- Split on 2026-12-31 from [KZ-E06-T31](T31-add-training-plan-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- The browser journey of that pull request covered creating, editing, running, and leaving a workout in pt-BR at 1280 and 375 px. The items below were not checked.

## Inputs

- `docs/product/telas/planos.md`: sections 3 to 5.
- `docs/plans/training/PLANOS-DE-TREINO.md`: the regression scenarios.
- `src/features/training/ui/components/exercise-picker/` and `src/features/training/ui/components/workout-run-editor/`.

## Deliverables

- The recorded result of each item, with a fix and a test for each one that fails.
- `docs/product/telas/planos.md` and `docs/plans/training/PLANOS-DE-TREINO.md` with the decisions of the owner.
- A `CHANGELOG.md` entry, when the app changes.

## Subtasks

- [x] Ask the owner whether Ambiente stays in the picker. On 2026-12-31 the owner decided to remove it (Kaizen PR #165).
- [x] Ask the owner whether Recentes and Frequentes stay in the picker. On 2026-12-31 the owner decided to keep both.
- [x] Ask the owner whether saving for the next workouts lists the sets added only today. On 2026-12-31 the owner decided to list only the ones not saved yet: [KZ-E06-T64](T64-list-unsaved-sets-on-save.md).
- [x] Ask the owner whether the program page shows a muscle summary. On 2026-12-31 the owner decided to show it: [KZ-E06-T63](T63-show-program-muscle-map.md).
- [ ] Run scenarios 3, 4, and 10 to 15 of `PLANOS-DE-TREINO.md`, and correct the ones that a later decision replaced.
- [ ] Check the picker and a long workout at 360 and 1440 px, by keyboard, in pt-BR and en.
- [ ] Fix each failure, or register a task when it is larger than this one.

## Validation

- The checks run in a browser on a throwaway database.
- `pnpm run ci` passes.

## Acceptance criteria

- [ ] Typing "squat" finds the squat, and typing "elevacao pelvica" finds "Elevação pélvica".
- [ ] Filtering (Halteres OR Kettlebell) AND Glúteos shows only exercises that use either item and train glutes. Removing a chip widens the list, and "Limpar" keeps the selection.
- [ ] Three exercises selected under two filters enter the workout in the selected order. An exercise already in the workout is not added twice.
- [ ] A lost connection keeps the draft of the program.
- [ ] The server refuses to save a catalog exercise without a confirmed execution mapping.
- [ ] Each regression scenario has a recorded result, and each question above has a decision of the owner.

## Out of scope

- Exercise details: [KZ-E06-T57](T57-add-exercise-details-to-picker.md).
- Field errors: [KZ-E12-T37](../E12-code-health/T37-show-field-errors-in-program-and-workout.md).
- The muscle map of a program: [KZ-E06-T63](T63-show-program-muscle-map.md).
- The list of unsaved sets: [KZ-E06-T64](T64-list-unsaved-sets-on-save.md).

## Result

Not started.
