---
id: KZ-E06-T43
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Change set removal and the "Anterior" reference in the workout

## Objective

Let a user remove a set added by mistake, and show in "Anterior" the last time each set was done.

## Decisions

- 2026-12-27, owner: approved in Q-17 and Q-28 of the training rules review. Q-28 settles the point left pending in the set history plan.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/04-sets-and-loads.md` — SE-04 and SE-09.
- `fradelli/playbook: docs/plans/kaizen-training-rules/06-history-and-previous.md` — HI-02, HI-03, and HI-05.
- `src/features/training/ui/components/training-day-page/components/training-session/components/training-exercise/components/training-local-exercise-editor/training-local-exercise-editor.tsx` — the set editor.
- `src/features/training/domain/training-set-execution.rules.ts` — `previousTrainingSet`.

## Expected behavior

- A set the user added can be removed. A prescribed set cannot.
- Set N shows set N of the same kind from the most recent workout where it was done, with the date when that is not the last workout.

## Deliverables

- The remove action in the set editor.
- The new rule of `previousTrainingSet`.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the remove action, keeping the remaining sets, checks, and rest timer.
- [ ] Change the reference rule.
- [ ] Add tests, messages, and the CHANGELOG entry.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Removing an added set keeps the values and checks of the others.
- [ ] A prescribed set offers no remove action.
- [ ] When set 3 was skipped last week and done the week before, "Anterior" shows the older result and its date.

## Result

Not started.
