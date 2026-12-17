---
id: KZ-E06-T33
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29]
---

# Follow the per-set prescription in the workout screen

## Objective

Make the workout screen and the history show the dose, load, and rest prescribed for each set, so that editing a plan changes the workout that runs.

## Context

- Split from [KZ-E06-T29](T29-create-and-edit-training-plans.md) by owner decision of 2026-12-15. KZ-E06-T29 delivered the editable data model, the use cases, and `saveTrainingPlanAction` (Kaizen PR #124).
- KZ-E06-T29 stores one prescription per set in `training_set_prescription`, but the workout screen still reads the per-exercise summary of the imported model.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `src/features/training/`: the workout screen, the set execution, and the history.
- `prisma/models/training.prisma`: prescribed sets.

## Expected behavior

- The workout screen shows each set with its own type, dose, load, and rest.
- A workout recorded before a plan change keeps showing what was prescribed when it was done.

## Deliverables

- Workout screen and history reading the per-set prescription.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Read the per-set prescription in the workout screen.
- [ ] Show the prescribed set in the history.
- [ ] Add tests and the CHANGELOG entry.

## Validation

- `pnpm run ci` passes.
- Manual check on a local database: after changing a rest in a plan, the next workout shows the new rest.

## Acceptance criteria

- [ ] A plan with rests of 45, 75, and 120 s shows those rests on its three sets in the workout screen.
- [ ] A workout recorded before the change keeps its earlier prescription in history.

## Out of scope

- The plan editor: [KZ-E06-T31](T31-add-training-plan-editor.md).

## Result

Not started.
