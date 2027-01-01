---
id: KZ-E10-T16
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T54, KZ-E10-T15]
---

# Change every dialog in Kaizen to one pattern

## Objective

Every dialog in Kaizen has the same structure, and only one dialog is open at a time.

## Context

- Read in the uncommitted code of `kz/kaizen-KZ-E06-T52` on 2026-12-30, not checked in a browser. That worktree holds the current workout screen, which KZ-E06-T54 changes to one screen that stays open. KZ-E06-T52 has no row in this index.
- Dialogs use three widths, three colors for the main action, and two places for it. Some have no close button, and some have no "Cancelar".
- KZ-E12-T29 shared the confirmation, but left form dialogs out. KZ-E10-T05 allowed one dialog over another; this task replaces that rule.
- "Finalizar atividade" keeps its intensity, energy, and note in `sessionStorage` since KZ-E10-T06. The recorded sets are a different copy, in `localStorage`.

## Decisions

- 2026-12-30, owner: one dialog pattern for the whole application, no dialog over another, and no draft in "Finalizar atividade".
- 2026-12-30, owner: approved the recommendations below as the plan.
- 2026-12-30, owner: when the implementation starts, every recommendation goes through the owner again in a `grill-me` interview. Until then, items 1 to 8 are the starting proposal, not the final answer.

- 2026-12-31, owner, in the interview:
  1. Finishing asks for confirmation only when a set is filled in and not checked. An empty set that is not checked is ignored, with no warning.
  2. On confirming, those sets count as done.
  3. Closing "Finalizar atividade" without saving asks only when there is a comment.
- 2027-01-01, owner, in the interview: after that close, the workout stays paused until the user presses "Continuar treino" (KZ-E06-T67).

These answers replace recommendations 1 and 2. The other recommendations still wait for the interview.

| # | Recommendation |
| --- | --- |
| 1 | Unfinished exercises or sets do not stop the finish. A red line says so from the moment the dialog opens, and one click finishes. |
| 2 | Closing "Finalizar atividade" without saving asks nothing and loses its three fields. The workout stays paused with its sets. |
| 3 | The main action is light (`variant="default"`, no `tone`), or red (`danger`) when something is lost, as KZ-E10-T17 says for every button. The owner approved the light color on 2027-01-01, and KZ-E10-T17 applies it, also in dialogs. |
| 4 | Every dialog has the X, questions included. The X does the same as "Cancelar". |
| 5 | The two `window.confirm` questions of the browser become dialogs of the application. |
| 6 | P1, after KZ-E06-T54 and KZ-E10-T15, and before React Hook Form reaches the forms inside dialogs, in KZ-E12-T38 and KZ-E12-T39. |
| 7 | A question is at most 448 px wide, and any other dialog 512 px. The exercise picker stays full screen, and the bottom panels stay on phones. |
| 8 | Each stacked dialog changes as the second table of "Expected behavior" says. |

Open question for the owner, for the same interview: which end time does a workout get when the person closes "Finalizar atividade" and opens it again later? Today the draft keeps the time of the first opening. Proposal: the moment the clock paused.

## Inputs

- `fradelli/playbook: docs/agents/workflows/clarify-decisions.md` — the `grill-me` interview.
- `docs/product/telas/guia-de-estilo.md` — "Estados e composição", the color table, and the component table.
- `docs/product/telas/componentes-shadcn.md` — the rows about dialogs.
- `docs/product/telas/execucao.md` — the failed finish and its retry with the same end time.
- `docs/product/telas/agenda-regras-de-produto.md` — "Diálogos de exclusão e movimento".
- `docs/architecture/TARGET-ARCHITECTURE.md` — Organização dos componentes React; Client Components; Semântica e legibilidade do código; Boundaries.
- `src/components/shared/` — `confirm-dialog/`, `plan-activate-dialog/`, and `plan-delete-dialog/`.
- `src/features/training/ui/components/` — `training-set-add/`, `training-exercise-comment/`, `training-exercise-reference/`, `exercise-picker/`, `workout-muscle-atlas/`, `workout-run-editor/`, and `unsaved-changes-dialog/`.
- `src/features/training/ui/components/training-day-page/components/` — `training-activity-modal/`, `training-activity-completion-dialog/`, `training-activity-editor-content/`, `training-activity-delete-form/`, and `training-activity-timer/`.
- `src/features/training/ui/hooks/` — `use-training-activity-completion-draft/`, and `use-training-activity-draft/` with `reconcile-completed-training-draft.ts` and the two `window.confirm` calls.
- `src/features/schedule/ui/components/` — `schedule-panel/`, `schedule-confirm/`, `schedule-activity-editor/`, `todo-group/`, and `calendar-grid/components/calendar-day-list/`.
- `src/features/nutrition/ui/components/nutrition-day-page/components/nutrition-meal-card/components/nutrition-add-food-dialog/` — a form dialog.

## Expected behavior

This section follows the recommendations and changes with the answers of the interview.

| Part | Rule |
| --- | --- |
| Top | Title on the left and X on the right; one line of explanation only when needed |
| Message | Above the footer, in one sentence; red for an error or a warning about the action |
| Footer | "Cancelar", then the main action, on the right; an optional third answer sits between them |
| Delete | Only when editing something that exists, on the left of the footer, in red text |
| Read-only dialog | The X and no footer |
| While saving | Nothing closes the dialog |
| Focus | A question that loses something starts on the safe answer; closing returns the focus to what opened the dialog |

| Today, one over the other | Becomes |
| --- | --- |
| "Finalizar atividade" and "Finalizar treino?" | The red line "Há exercícios ou séries incompletos. Você pode finalizar mesmo assim." |
| Exercise picker and its filters | A second step in the same screen, with a way back |
| Exercise picker and "Descartar a seleção?" | The question in the footer of the picker |
| List of the day and the editor, the completion, or the delete question | The list gives place to the other dialog and returns when it closes |
| Activity editor and the delete question or "Corrigir avaliação" | A second step in the same dialog |
| Schedule panel on a phone and the move or delete question | A second step in the same panel |

- A second step keeps what the person typed in the first one. Escape and "Cancelar" go back to the first step.
- "Finalizar atividade" opens with the saved values of the activity, never with values typed before and not saved.
- If the finish fails or its answer is lost, the dialog keeps the typed values, and a new attempt uses the same end time. After a reload, the application still recognizes a workout that the server saved.

## Deliverables

- One shared dialog structure in `src/components/shared/`, used by `ConfirmDialog` and by the form and read-only dialogs. `TrainingActivityModal` keeps only the side panel, or leaves.
- No completion draft. A record written only on submit, and removed on success, keeps what `reconcile-completed-training-draft.ts` compares; it never fills the form.
- Texts in `messages/pt-BR.json` and `messages/en.json`, without the ones that lose their use.
- Unit tests, cases in `tests/browser/`, the four product documents of Inputs, and an entry in `CHANGELOG.md`.

## Subtasks

- [ ] Before any code, run the `grill-me` interview with the owner through `clarify-decisions`: one recommendation at a time, items 1 to 8 and the open question, with the current screen beside the proposal. Record each answer in "Decisions" and correct this task. If the answer about colors changes, correct KZ-E10-T17 too.
- [ ] List the dialogs of `developer` again, because KZ-E06-T54 and KZ-E10-T15 change them, and take screenshots at 1280 and 375 px.
- [ ] Write the shared structure with its tests, and change `ConfirmDialog` to it.
- [ ] Change the form and read-only dialogs.
- [ ] Replace each stacked case.
- [ ] Remove the completion draft and add the submit record, with tests for a lost answer, a retry, and a reload.
- [ ] Replace the two `window.confirm` calls.
- [ ] Write the pattern in `guia-de-estilo.md`, correct the other documents, and update `CHANGELOG.md`.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- `rg -n "window\.confirm" src` finds nothing.
- `rg -ln "@fradelli/ui/dialog" src` lists only the shared structure, the exercise picker, the schedule panel, and the `/foundations` examples.
- A browser test opens each case of the second table and counts one visible element with `role="dialog"`.
- Manual check at 1280 and 375 px, on a throwaway local database: every dialog, by mouse, touch, and keyboard.

## Acceptance criteria

- [ ] "Decisions" has an answer of the owner, with its date, for each recommendation and for the open question, recorded before the first code commit.
- [ ] Every dialog follows the first table of "Expected behavior", compared in screenshots at 1280 and 375 px.
- [ ] No flow of the second table shows two dialogs at once.
- [ ] After typing a note in "Finalizar atividade", closing it, and opening it again, the note is empty, and every recorded set is still in the workout.
- [ ] When the server saves a finish but its answer is lost, a reload shows the workout as completed, without the message about a preserved draft.

## Out of scope

- React Hook Form and new validation rules for fields: KZ-E12-T36 to KZ-E12-T40.
- Buttons outside dialogs: KZ-E10-T17. The pause of the workout: KZ-E06-T67.
- Menus, lists of a select, tooltips, and popovers.
- The draft of the running workout.
- New dialog parts in `fradelli/design-system`. A missing part becomes a task there.

## Risks

- KZ-E10-T09, KZ-E10-T17, and KZ-E12-T36 to KZ-E12-T40 change some of the same components. Do not run them at the same time as this task.
- Removing the completion draft without the submit record leaves the local copy of a finished workout behind when the answer of the server is lost.

## Rollback

Revert the pull request. The task changes no data and no database schema.

## Result

Not started.
