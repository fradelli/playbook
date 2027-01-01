---
id: KZ-E10-T17
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31, KZ-E06-T67, KZ-E10-T15, DS-E02-T26]
---

# Change every button in Kaizen to one color and icon standard

## Objective

The same kind of action has the same color and the same form, icon or text, on every screen of Kaizen.

## Context

- Read on 2026-12-30 in the uncommitted code of `kz/kaizen-KZ-E06-T52`, with `@fradelli/ui` `0.10.0`. Not checked in a browser. The line numbers below are from that code. KZ-E06-T52 has no row in this index; its workout screen belongs to KZ-E06-T31.
- The purple and the green are tones of the design system, `general` and `start`. Kaizen chose where to use them. No button has a color of its own.

| Problem | Where |
| --- | --- |
| Back is purple, the color of the main action | `back-button.tsx:14`; the color table of the style guide allows it |
| "Finalizar treino" is green, which the style guide keeps for "Iniciar treino" | `training-activity-controls.tsx:144` |
| Save has three colors | purple in `program-editor.tsx:192`, green in `nutrition-plan-editor.tsx:381`, white in `workout-edit-actions.tsx:24` |
| "Pausar atividade" is green, as "Retomar atividade" | `training-activity-timer.tsx:58` |
| "Iniciar treino" on a date that does not allow it looks available: `tone` fills the button and cancels `variant="outline"` | `training-activity-controls.tsx:90` |
| 17 files have an icon-only button and no `ControlTooltip` of their own; some may get it from the parent | the list in "Subtasks" |

## Decisions

2026-12-30, owner, approved these six rules:

1. Back is transparent (`ghost` and `neutral`), as the date arrows.
2. Replaced on 2027-01-01: green for starting and resuming, purple for finishing and saving.
3. Replaced on 2027-01-01: start and finish with text on a wide screen.
4. "Descartar treino" leaves the top bar and goes to the "⋯" menu, with its confirmation.
5. "Editar" at the top of a workout and of a nutrition program shows only the pencil.
6. Every icon-only button has an accessible name, a tooltip, and a touch area of 44 px. The design system provides the area, in DS-E02-T26.

2027-01-01, owner:

- The buttons at the top of the workout follow the bottom navigation: only icons, at every width, transparent, with the main action light and its icon dark. This replaces rule 3.
- Every main action is light, also the ones with text, such as "Salvar", "Novo programa", and "Adicionar treino". No button is purple or green. This replaces rule 2.
- While a workout runs, "Editar" and "Descartar treino" share the "⋯" menu. Before the start, "Editar" is the pencil, because the menu would hold one action.
- The owner tried it at the top of the workout screen and approved it as the standard of the whole application, dialogs included.

The design system already has both forms, so it does not change: `Button` with `variant="default"` and no `tone` is the light one, and `variant="ghost"` the transparent one. Both follow the shadcn Mira recipe. The `general` and `start` tones are additions of the design system that Kaizen stops using.

## Inputs

- `docs/product/telas/guia-de-estilo.md` — "Tipografia, ícones e densidade", the color table, "Menu icons", and "Component patterns".
- `docs/product/telas/planos.md` — sections 2 and 3, the actions of the workout screen.
- `docs/architecture/TARGET-ARCHITECTURE.md` — Organização dos componentes React; Client Components; Semântica e legibilidade do código; Boundaries.
- `fradelli/design-system: src/components/button/index.tsx` — the variants, tones, and sizes of the installed version.
- `src/components/shared/` — `back-button/`, `control-tooltip/`, `more-actions-menu/`, and `date-step-link/`.
- `src/features/training/ui/components/` — `workout-screen/`, `workout-run-editor/components/workout-edit-actions/`, `training-workout-start/`, `program-editor/`, `training-exercise-comment/`, and `training-exercise-reference/`.
- `src/features/training/ui/components/training-day-page/components/` — `training-activity-controls/`, `training-activity-card/`, and `training-activity-timer/`.
- `src/features/nutrition/ui/components/` — `nutrition-plan-editor/` and `nutrition-plan-view/`.

## Expected behavior

| Action | Form | Icon (Lucide) | Color |
| --- | --- | --- | --- |
| Back | Icon | `ArrowLeft` | Transparent |
| Start or resume a workout | Icon | `Play` | Light |
| Pause a workout | Icon | `Pause` | Transparent |
| Finish a workout | Icon | `CircleCheck` | Light while the workout runs, transparent while it is paused |
| Edit, at the top of a page | Icon; text in the "⋯" menu while a workout runs | `Pencil` | Transparent |
| Discard a workout | Text in the "⋯" menu | `Trash2` | Red item |
| Save | Text | — | Light |
| Cancel | Text | — | Outline |
| Add a program, workout, exercise, set, or food | Text, because "+" does not say what it adds | `Plus` | Light where it is purple today, as today elsewhere |
| Note, "Como executar", and "Histórico" of an exercise | Icon on a phone, icon and text on a wide screen | `NotebookPen`, `CircleHelp`, `History` | Outline |
| Date arrows, tasks, favorite, move, remove | Icon, as today | As today | As today |
| Filters, tabs, "Tentar novamente", "Carregar mais" | Text, as today | — | As today |

- The top of a page has at most one light button.
- A phone is a screen narrower than the `md` breakpoint (768 px), where the application shows the bottom navigation.
- The accessible name is the same with and without the visible text, and it contains the visible text.
- The tooltip opens with the pointer and with the keyboard focus. It does not replace the accessible name, because a finger does not open it.
- While a workout starts, the icon-only button shows the progress and keeps a name that says so.
- "Iniciar treino" on a date that does not allow it is not light, and still says why when pressed.
- While editing, "Finalizar treino" and the "⋯" menu are hidden, and "Salvar" and "Cancelar" show, as today.
- After the discard question closes without discarding, the focus returns to the "⋯" button.
- The offline behavior does not change: no action, request, or saved data changes.

## Deliverables

- The buttons of "Expected behavior" in the components of Inputs, and every other use of `tone="general"` or `tone="start"`.
- `ControlTooltip` on every icon-only button that has none. `MoreActionsMenu` holds "Descartar treino".
- New and changed texts in `messages/pt-BR.json` and `messages/en.json`.
- Unit tests, the color table, the button rules, and the pattern table of `guia-de-estilo.md`, `planos.md`, and an entry in `CHANGELOG.md`.

## Subtasks

- [ ] List the buttons of `developer` again, because KZ-E06-T31 and KZ-E10-T15 change them, and take screenshots at 1280, 390, and 320 px.
- [x] Install the exact version of `@fradelli/ui` that has DS-E02-T26: 0.15.0, in Kaizen PR #175.
- [x] Change the shared buttons: back and the "⋯" menu.
- [x] Change the top of the workout screen: start, finish, edit, and discard.
- [x] Change every purple and green button to light, and correct the unavailable start.
- [ ] Change the note, "Como executar", and "Histórico" of an exercise.
- [ ] Open the parent of each of these files, and add the tooltip where neither has it: `active-training-bar`, `date-step-link`, `editable-text`, `exercise-picker-item`, `install-hint`, `more-actions-menu`, `sortable-row`, `tag-picker`, `todo-group`, `training-activity-delete-form`, `training-activity-editor`, `training-activity-form`, `training-activity-menu`, `training-activity-modal`, `training-date-navigation`, `workout-muscle-atlas`, and `workout-set-tools`.
- [ ] Update the documents and `CHANGELOG.md`.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- `rg -n 'tone="(start|general)"' src` finds nothing.
- Unit tests find each icon-only button of "Expected behavior" by its accessible name.
- Manual check at 1280, 390, and 320 px, on a throwaway local database: the workout before, during, and after a run, both program editors, the schedule, and the day of nutrition, by mouse, touch, and keyboard.

## Acceptance criteria

- [ ] Every action of the table in "Expected behavior" has that form, icon, and color, compared in screenshots at 1280 and 390 px.
- [ ] At 320 px, the top of a running workout fits in one line, without sideways scroll.
- [ ] Every icon-only button of the application has an accessible name and shows its tooltip with the pointer and with the keyboard focus.
- [ ] Discarding a workout takes the "⋯" menu and a confirmation, and Escape in the confirmation keeps the workout.
- [ ] `guia-de-estilo.md` states the current rules of "Decisions", and its color table has no purple or green action.

## Out of scope

- The structure of dialogs, which belongs to KZ-E10-T16. The colors of their buttons change here. The pause of the workout leaves its dialog in KZ-E06-T67.
- New colors, tones, or variants in `fradelli/design-system`.
- Changing when an action is available.

## Risks

- KZ-E06-T54 and KZ-E10-T16 change the same components. Do not run them at the same time as this task. The preferred order is KZ-E06-T54 first, because it joins the screens that hold these buttons.
- The check of "Finalizar treino" looks like the ✓ of a set. The light fill and the place at the top separate them. If a person confuses them in the manual check, propose `Flag` to the owner.

## Rollback

Revert the pull request. The task changes no data and no database schema.

## Result

First part on 2027-01-01: [Kaizen PR #177](https://github.com/fradelli/nextjs-kaizen-app/pull/177), squash-merged into `developer` as `0468006`; all seven CI checks passed. Every main action is light, the top of a workout shows only icons, and "Editar" and "Descartar treino" are in the "⋯" menu.

**Still to do.**

- The tooltips of the other icon-only buttons.
- The note, "Como executar", and "Histórico" of an exercise.
- The warm-up button, which is still orange.
- The screenshots and the manual check of "Validation".
