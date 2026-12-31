---
id: KZ-E06-T62
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T61]
---

# Show in each set only the fields its exercise uses

## Objective

Make each set show only the fields that its exercise uses, with the right name.

## Context

- Split on 2026-12-31 from [KZ-E06-T50](T50-use-exercise-catalog-in-program-editor.md) by owner decision, after Kaizen PR #161 delivered the program editor.
- An exercise without load shows a disabled load field. An assisted exercise maps to an assistance, but its set has no field for the kilograms.

## Inputs

- `fradelli/playbook: projects/kaizen/business-rules/exercises-and-sets.md`: the rules updated by KZ-E06-T61.
- `src/features/training/domain/catalog-profile.ts`: the measure and the load type of each exercise.
- `src/features/training/ui/components/workout-exercises/`: the set rows.

## Deliverables

- Set rows that follow the type of the exercise, in the program and in the workout.
- The recorded assistance in kilograms, with a migration if it needs one.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Remove the load field of an exercise without load.
- [ ] Add the assistance field, with a name that tells it apart from a load.
- [ ] Check a whole workout with a carry, a run, and an assisted exercise.

## Validation

- `pnpm run ci` passes.
- An integration test saves and reads a set of each type.
- A browser check on phone and desktop, in pt-BR and en.

## Acceptance criteria

- [ ] An exercise without load shows no load field in its sets.
- [ ] An assisted exercise asks for the assistance in kilograms, and the record keeps it.
- [ ] A user completes a workout by distance, and it opens again with the same values.

## Out of scope

- New types of set, such as drop sets.

## Result

Not started.
