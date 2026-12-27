---
id: KZ-E06-T47
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Remove the automatic warm-up of sport activities

## Objective

Stop creating a 10-minute warm-up that the user did not choose before a sport activity.

## Decisions

- 2026-12-27, owner: approved in Q-06 of the training rules review, with WO-10 and WO-11.

## Inputs

- `fradelli/playbook: docs/plans/kaizen-training-rules/02-workouts-and-warm-ups.md` — WO-09 to WO-11.
- `src/features/training/data/prisma-training-repository.ts` — `createManualTrainingActivity`, `updateTrainingActivity`, and `resolveActivityDefinition`.
- `src/features/training/data/ensure-scheduled-training-day.ts` — the 15-minute footvolley warm-up.
- `src/features/training/domain/training-sport.rules.ts` — the sport alias.
- `src/features/training/data/prisma-training.mapper.ts` — `mapPreparationSuggestions`.

## Expected behavior

- Adding a sport activity creates only that activity, unless the user chooses a warm-up.
- The user can choose the warm-up of a sport once, and the form suggests it the next time.
- Warm-ups already in the schedule stay.

## Deliverables

- The automatic warm-ups and the hardcoded sport alias removed.
- The link between a sport and a warm-up, stored per workspace instead of read from the weekly schedule.
- Tests, messages in `pt-BR` and `en`, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Move the existing links of the active program to the new storage before removing the alias.
- [ ] Remove the automatic warm-ups.
- [ ] Add the choice and the suggestion to the form, with tests.

## Validation

- Tests cover each acceptance criterion.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [ ] Adding a sport activity without choosing a warm-up creates one activity.
- [ ] A warm-up chosen for a sport is suggested the next time that sport is added.
- [ ] A sport link that worked before the change still suggests the same warm-up.

## Result

Not started.
