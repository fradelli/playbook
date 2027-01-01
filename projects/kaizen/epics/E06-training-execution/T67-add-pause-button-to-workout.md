---
id: KZ-E06-T67
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T54]
---

# Add a pause button to the workout screen

## Objective

A user pauses and resumes a running workout from a visible button, and a paused workout records no set.

## Context

- Read in the code of `developer` (`0060a3d`) on 2026-12-31 and 2027-01-01, not checked in a browser.
- The workout screen has no visible pause. A press on the time opens a dialog with "Pausar atividade" or "Retomar atividade".
- A paused workout still accepts load, repetitions, ✓, and new sets, because the screen does not read the paused state.
- "Finalizar treino" pauses the workout. Closing its dialog without saving leaves it paused.

## Decisions

2027-01-01, owner:

- The workout screen has a pause button, which shows only after the workout starts.
- The button sits beside "Finalizar treino".
- While the workout is paused, the sets cannot be filled in.
- Closing "Finalizar atividade" without saving leaves the workout paused. The user presses "Continuar treino" to go on. This answers question 4 of the KZ-E10-T16 interview.

Proposals, told to the owner on 2027-01-01 without an objection. The trial in the application of the owner already does both:

1. The pause also blocks the ✓, "Adicionar série", "Editar", and the warm-up. Finishing and discarding still work.
2. A rest that is counting stops with the pause and continues with the time that was left.

## Inputs

- `fradelli/playbook: projects/kaizen/business-rules/workout-recording.md`: KZ-BR-039 to KZ-BR-041.
- `docs/product/telas/planos.md`: section 2, the table of the states of a workout.
- `docs/product/telas/guia-de-estilo.md`: the paused state and the buttons.
- `docs/architecture/TARGET-ARCHITECTURE.md`: sections "Organização dos componentes React", "Client Components", and "Semântica e legibilidade do código".
- `src/features/training/ui/components/workout-container/` and `workout-exercises/`: the screen and its sets.
- `src/features/training/ui/components/training-day-page/components/`: `training-activity-controls/`, which already builds a pause button for other activities, `training-activity-timer/`, and `training-activity-completion-dialog/`.
- `src/features/training/ui/hooks/use-training-activity-draft/`: pause, resume, rest, and the preparation of the completion.

## Expected behavior

| Moment | Button | Sets |
| --- | --- | --- |
| Before the start | None | Read only |
| Running | "Pausar treino", `Pause` icon | Open |
| Paused | "Continuar treino", `Play` icon, in the same place | Blocked, with a line that says the workout is paused |
| Completed | None | Read only, as today |

- The button shows only its icon, with an accessible name and a tooltip.
- What the user typed before the pause stays on the screen and is saved.
- Pausing and resuming keep the screen, the scroll, and the focus on the button.
- The dialog of the time keeps the duration and the start, and loses its pause button.

## Deliverables

- The button in the workout screen, built by `training-activity-controls/`, without a second pause button.
- The blocked sets and the line of the paused state.
- Tests, messages in `pt-BR` and `en`, KZ-BR-041, `planos.md`, and a `CHANGELOG.md` entry.

## Subtasks

- [x] Show the button, and take the pause out of the dialog of the time.
- [x] Block the sets while the workout is paused, also in the functions that save them.
- [x] Stop the rest with the pause.
- [x] Update the business rule and the documents.

## Validation

- `pnpm run ci` passes.
- `fradelli/playbook: docs/agents/references/screen-continuity.js` shows that pausing and resuming keep the screen.
- A browser check at 375 and 1280 px, by mouse, touch, and keyboard, on a throwaway database.

## Acceptance criteria

- [x] The pause button does not exist before the start, and one press pauses a running workout.
- [x] While the workout is paused, no field, ✓, or "Adicionar série" changes a set, by mouse or keyboard.
- [x] After a pause, a reload, and a resume, every set typed before the pause is still there.
- [x] The duration does not count the paused time.

## Out of scope

- The color and the form of the other buttons: [KZ-E10-T17](../E10-portfolio-visual-alignment/T17-change-buttons-to-one-standard.md).
- The structure of "Finalizar atividade": [KZ-E10-T16](../E10-portfolio-visual-alignment/T16-change-dialogs-to-one-pattern.md).

## Rollback

Revert the pull request. The task changes no data and no database schema.

## Result

Done on 2027-01-01, together with KZ-E10-T17: [Kaizen PR #177](https://github.com/fradelli/nextjs-kaizen-app/pull/177), squash-merged into `developer` as `0468006`; all seven CI checks passed.

- The pause is beside "Finalizar treino". It stops the clock and the rest, and blocks the sets, the notes, the warm-up, and "Editar".
- Closing "Finalizar atividade" without saving leaves the workout paused, by owner decision.

**Not checked.** A physical phone and a screen reader.
