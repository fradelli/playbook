---
id: KZ-E12-T38
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T37]
external: [KZ-E06-T54 is in developer, KZ-E10-T16 is in developer]
---

# Change the running workout and its completion to show what is missing in each field

## Objective

While recording, editing, correcting, or finishing a workout, a person sees which value is missing or wrong at its field.

## Context

- A running workout has no save button. Each key goes to the local draft, and the ✓ of a set stays disabled, without a reason, until its load and measures are valid.
- "Editar" during a run does have "Salvar". `workout-run-repository.ts` finds the issues but returns only `invalid`, so the screen can only say that it failed.
- The completion form uses the browser message for the required fields. The correction of a completed exercise turns a wrong number into 0 before sending it.

## Decisions

- 2026-12-30, owner: approved the recommendations below.

1. The ✓ is always available. Pressed on an incomplete set, it does not confirm; it marks the missing fields and goes to the first one.
2. An empty field that the person only passed through is not an error. An empty field is marked only when the person presses ✓.
3. "Finalizar" still accepts sets without ✓. Only a wrong text stops it, and it leads to that field.

## Inputs

- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard.
- `docs/decisions/FORMS.md` — created by KZ-E12-T36.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Client Components", "Server Actions", "Segurança", and "Transações e concorrência".
- `src/features/training/domain/training-set-execution.rules.ts` — when a set counts as done.
- `src/features/training/ui/components/workout-run-editor/`, `src/features/training/ui/components/training-set-row/`, and `src/features/training/ui/hooks/use-workout-run-edit/` — recording and editing.
- `src/features/training/ui/hooks/use-training-activity-draft/` — the local draft of the run, shared between tabs.
- `src/features/training/data/workout-run-repository.ts` and `src/app/workout/workout-run-actions.ts` — the edit on the server.
- `src/features/training/ui/components/training-day-page/components/` — `training-activity-completion-dialog/`, `training-activity-completion-form/`, and `training-session/components/training-exercise/components/`.
- `src/app/workout/training-actions.ts` — the schemas of the completion and the correction.

## Expected behavior

| Moment | What the person sees |
| --- | --- |
| Types a wrong value, such as a load with four decimals, and leaves the field | The reason at the field; the text stays and the set is not confirmed |
| Presses ✓ with a missing value | The missing fields are marked, and the focus goes to the first |
| Changes a confirmed set to a wrong value | The ✓ leaves, as today, and the field shows why |
| Saves an edit that the server refuses | The error at the field or card, as in KZ-E12-T37 |
| Saves the completion without intensity or energy | The error at each field |

- Every key is still kept in the local draft, also a wrong text, so closing the page loses nothing.

## Deliverables

- One schema for a recorded set in `src/features/training/application/`, from the measure of the exercise, used by the recording, the correction, and the server.
- The recording on one form per running workout. The local draft receives each change, and a change from another tab updates the form.
- `RunResult` with the issues of a refused edit.
- The completion and correction forms on the shared field and the shared schema.
- Texts in both languages, tests, `docs/product/telas/planos.md`, and `CHANGELOG.md`.

## Subtasks

- [ ] Write the schema, with a test for each measure: repetitions, each side, directions, seconds, distance, and distance with time.
- [ ] Return the issues of a refused edit from the server.
- [ ] Connect the recording to the form without losing the draft, the rest timer, or the second tab.
- [ ] Change the ✓ and "Finalizar".
- [ ] Migrate the completion and the correction.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- Tests cover a reload with a wrong text, two tabs, and a storage failure.
- Manual check on a phone width, on a throwaway local database: a full workout from start to finish, with an edit in the middle.

## Acceptance criteria

- [ ] Pressing ✓ on a set without repetitions marks that field, shows the reason, and does not confirm the set.
- [ ] Reloading during a workout keeps every typed value, valid or not.
- [ ] An edit refused by the server shows its reason at the field or card.
- [ ] The correction of a completed exercise never sends 0 in place of a wrong text.

## Out of scope

- Adding a save button to the recording.
- Which completed sets "Finalizar" requires.

## Risks

- KZ-E06-T54 changes how a run starts and shows, and moves the correction of an exercise to the same cards. It comes first; read its result before using the paths of Inputs.
- KZ-E10-T16 removes the draft of the completion form and changes its dialog. It comes first, so the new form does not add that draft back.

## Rollback

Revert the pull request. The format of the server records does not change.

## Result

Not started.
