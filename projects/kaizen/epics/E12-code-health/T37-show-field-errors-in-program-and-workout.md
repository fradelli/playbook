---
id: KZ-E12-T37
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T36, KZ-E06-T31, KZ-E10-T15]
---

# Change the program and workout editing to show each field error before saving

## Objective

A person who edits a program or a workout sees which field is wrong and why, before saving, instead of only a count.

## Context

- "4 campos precisam de ajuste antes de salvar." is `programEditor.invalid`. `use-program-draft.ts` receives the list of issues from the server and keeps only `result.issues.length`.
- The number counts issues, not fields. Checked on 2026-12-30 by running `validateTrainingPlanComposition`: "0" typed as the repetitions of two sets gives four issues, because the one field fills the minimum and the maximum.
- Saving sends the whole program, so the wrong field can be in another workout that is not on the screen.
- `WorkoutSetInput` silently returns to the old value when the text is not valid. `WorkoutRestField` ignores a rest above 3600 seconds without a message.
- Which fields failed in the reported case is unknown: the saved draft was not read.

## Decisions

- 2026-12-30, owner: approved the recommendations below.

1. A wrong text stays in the field with its reason. It no longer returns to the old value by itself. Escape still does that.
2. A problem without a field shows on the card of its exercise, with the button that solves it. For a combined pair that was separated by a move, the button is "Separar o par".

## Inputs

- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard.
- `docs/decisions/FORMS.md` — created by KZ-E12-T36.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Boundaries", "Client Components", "Server Actions", "Segurança", and "Transações e concorrência".
- `docs/product/telas/planos.md` — sections 2 and 3, the states of the workout screen.
- `src/features/training/domain/training-plan-composition.rules.ts` — every rule and limit.
- `src/features/training/application/save-training-plan.ts` and `src/app/programs/training-plan-actions.ts` — the server validation and its issues.
- `src/features/training/ui/hooks/use-program-draft/` — the working copy, the local draft, and the save.
- `src/features/training/ui/components/` — `program-editor/`, `workout-plan/`, `workout-title/`, `workout-exercises/`, and `training-exercise-comment/`.
- `src/features/training/ui/components/training-day-page/components/training-activity-card/components/training-scheduled-workout/` — the other user of `useProgramDraft`.
- `src/components/shared/editable-text/` — the names that are edited in place.

## Expected behavior

Every issue of the server has a place on the screen:

| Issue | Rule | Where the error shows |
| --- | --- | --- |
| `name` of the program or of a workout | Required, up to 80 characters | At the name |
| `targetMinimum`, `targetMaximum` | Whole number from 1 to 100000 | One error at the repetitions, time, or distance field of the set |
| `loadKg` `invalid` | Up to 7 digits and 3 decimals | At the load of the set |
| `durationSeconds` | Required for distance with time, from 1 to 86400 | At the seconds of the set |
| `restSeconds` | From 0 to 3600 | At the rest of the exercise |
| `notes` | Up to 2000 characters | At the note button of the exercise, and in the note |
| `sets` `required` or `too_many` | From 1 to 12 sets | On the exercise card, beside "Adicionar série" |
| `exercises`, `workouts` `too_many` | Up to 30 exercises and 20 workouts | On the list |
| `block` | A pair is together and has two exercises | On the exercise card, with "Separar o par" |
| `exerciseId` `unknown` | The exercise exists in the catalog | On the exercise card, with "Trocar exercício" |
| `loadKg` or `durationSeconds` `not_applicable` | The exercise uses no such value, and the field is hidden or locked | On the exercise card, with a button that removes the value |
| `priority`, `role`, `targetDurationMinutes`, `shortDurationMinutes`, `intensity`, `preparationIds`, `id` | No control on the screen changes them | On the card of the workout or exercise, naming the value |
| `origin`, `payload`, `planId`, `expectedRevision`, `idempotencyKey`, `activity` | The request, not a field | The general save error, never "1 campo" |

- The summary names the workout, the exercise, and the set, such as "Treino B, Agachamento, série 2: informe um número de 1 a 100000". Choosing an item of another workout opens that workout and goes to the field.
- A moved exercise or set keeps its errors, and a new order is checked for separated pairs.
- A local draft keeps a wrong text. Restoring it shows its errors.
- Reading a workout shows no error.

## Deliverables

- One schema for the edited program in `src/features/training/application/`. It turns the typed texts into a `TrainingPlanComposition` and calls `validateTrainingPlanComposition`, so the browser and the server apply the same rules. `domain` still does not import Zod.
- `useProgramDraft` on one `useForm` for the whole program, because "Salvar" publishes the whole program. Revision, conflict, local draft, and idempotency stay.
- Set, rest, name, and note fields connected to the form; lists on `useFieldArray` with a `keyName` other than `id`, because workouts, exercises, and sets have their own `id`.
- Reading of the local drafts saved by the current version.
- Texts in both languages, unit tests, browser tests, `docs/product/telas/planos.md`, and `CHANGELOG.md`.

## Subtasks

- [ ] Write the schema and one test for each row of the table.
- [ ] Prove first, in one workout with nested lists, that moving, adding, and removing keep values, errors, and focus.
- [ ] Move `useProgramDraft` to the form, with old and new local drafts.
- [ ] Connect the fields and remove the local `typed` state of `WorkoutSetInput`.
- [ ] Add the errors on cards and the summary that opens another workout.
- [ ] Measure typing in a program with 7 workouts of 8 exercises and 5 sets: only the edited field and what shows its value render again.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- A browser test types "0" in the repetitions of two sets, saves, and finds two marked fields, a summary of two, and no request.
- Manual check at 375 and 1280 px on a throwaway local database, by touch and keyboard: create, edit, drag, restore a draft, conflict, and an error in another workout.

## Acceptance criteria

- [ ] Typing "0" in the repetitions of a set and leaving the field marks that field and shows the accepted range, before saving.
- [ ] Saving with an error in another workout names that workout, and choosing the error opens it with the focus on the field.
- [ ] Every issue code of `validateTrainingPlanComposition` has a test that finds its message on the screen.
- [ ] A draft saved before this task opens with the same values.
- [ ] After a drag, a wrong set keeps its text and its error in the new place.

## Out of scope

- What is recorded while a workout runs, and the edit during a run: KZ-E12-T38.
- New rules or limits, and new fields for values the screen does not edit today.

## Risks

- KZ-E10-T15 changes the same lists. It comes first, so the form is connected once to the final drag.
- KZ-E06-T33, KZ-E06-T34, KZ-E06-T42, and KZ-E06-T54 change the same files. Do not run them at the same time.
- The note of an exercise opens in a dialog that KZ-E10-T16 changes. If KZ-E10-T16 is not in `developer`, show the error at the button only and leave the dialog to KZ-E12-T38.

## Rollback

Revert the pull request. No database change. A local draft written by the new version may not open in the old one; the saved program is not affected.

## Result

Not started.
