---
id: KZ-E10-T15
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31, DS-E02-T25]
---

# Change every drag in Kaizen to the design system standard

## Objective

Kaizen runs on the exact newest `@fradelli/ui`, with the fix of DS-E02-T25, and a person drags workouts, exercises, sets, activities, and tasks with the same gestures and the same look.

## Context

- Kaizen uses `0.10.0`. The schedule and the training lists each configure `@dnd-kit` on their own, with different keys and no shared look.
- `0.12.0` moves `Sheet`, `AlertDialog`, and `Popover` to Base UI and adds `@fradelli/ui/drag-and-drop`; `0.13.0` adds the opening and closing motion; `0.14.0` lets the classes of the application win. `0.11.0` only adds colors.
- **Blocking finding, read in the code of `0.14.0`:** `DragProvider` ignores a pointer press on anything inside `[role="dialog"]`. The running workout opens inside a `Dialog` (`training-workout-overlay`), so a mouse or a finger could not drag its exercises and sets. DS-E02-T25 fixes it.
- `pnpm` refuses a version less than 24 hours old. DS-E02-T25 is in `0.14.1`, published on 2026-12-31 at 01:54 UTC.
- The worktree `kz/kaizen-PB-E06-T26`, branch `claude/KZ-E10-T09-adopt-ui-0-12-0`, holds an uncommitted start of the schedule change in three files. It is not tested.

## Decisions

- 2026-12-30, owner: finish the single workout screen with its current drag, then update the design system and change every drag in one separate task.
- 2026-12-30, owner: the implementation starts after the workout screen is in `developer` and the owner approves this plan.
- 2026-12-30, owner: approved this plan, with these answers:
  - The design system fixes the drag inside a dialog first, in DS-E02-T25. Kaizen adds no local sensor.
  - Space on the number of a set picks it up, and Enter or a click opens its menu. Alt+↑/↓ stays as a shortcut.
  - The menus of a workout, an exercise, and a set get "Mover para cima" and "Mover para baixo".
  - The priority is P1.
  - The uncommitted change in `kz/kaizen-PB-E06-T26` is reused, and that worktree is removed after the merge.
- 2026-12-31, owner: the card of a workout drags from any place, not only from its handle.
- 2026-12-31, owner: in the edit mode, an exercise drags from any place of its card. Its fields, buttons, and sets keep their own press, so a person can still type, select text, and move a set.
- 2026-12-31: a set keeps its number as the only handle, because the rest of its row is made of fields.
- 2026-12-31, owner: this task does not wait for the 24-hour minimum age of `0.14.1`. `minimumReleaseAgeExclude` may name exactly `@fradelli/ui@0.14.1`; every other package keeps the minimum age.

## Inputs

- `fradelli/design-system: CHANGELOG.md` — sections `0.11.0` to the installed version.
- `fradelli/design-system: src/components/drag-and-drop/` — `index.tsx` and `drag-sensors.ts`, the module to adopt.
- `fradelli/playbook: standards/frontend/drag-and-drop.md` — gestures, preview, access, and tests.
- `fradelli/playbook: board/web/src/components/shared/sortable/` — the closest example of a sortable list.
- `package.json`, `pnpm-lock.yaml`, and `pnpm-workspace.yaml` — the version and its `minimumReleaseAgeExclude` entry.
- `src/features/training/ui/components/sortable-list/`, `sortable-row/`, and their users `program-editor/` and `workout-exercises/` — the training drag.
- `src/features/training/ui/components/training-workout-overlay/` — the dialog around the running workout.
- `src/features/schedule/ui/components/` — `schedule-interactions/`, `schedule-activity-card/`, `schedule-reservation-card/`, `schedule-card/`, and `todo-task-row/`.
- `training-activity-controls.tsx`, `calendar-day-count.tsx`, and `foundations-sheet-example.tsx` — the uses of `Popover` and `Sheet`. No screen uses `AlertDialog`, and no use relies on the native `onCancel`, `[open]`, or `data-state`.
- `docs/product/telas/guia-de-estilo.md`, `docs/product/telas/componentes-shadcn.md`, and `docs/product/telas/planos.md` — the drag pattern, the version in use, and the behavior of the workout screen.

## Expected behavior

| Input | Workouts | Exercises, in the edit mode | Sets, in the edit mode | Schedule and tasks |
| --- | --- | --- | --- | --- |
| Mouse | Drag the card or its handle after 6 px; a click still opens the workout | Drag the card or its handle after 6 px | Drag the number after 6 px | Unchanged: drag the card or the row after 6 px |
| Touch | Hold the card or its handle for 250 ms; a swipe scrolls, and a tap opens the workout | Hold the card or its handle for 250 ms; a swipe scrolls | Hold the number for 250 ms; a swipe that starts on it scrolls | Unchanged: hold for 250 ms |
| Space | On the handle, as in sets | On the handle, as in sets | Picks up; arrows move by one place; Space, Enter, or Tab drops; Escape cancels | Unchanged, with the Shift shortcuts of the schedule |
| Enter | Opens the workout on its link; does nothing on the handle | Does nothing on the handle | Opens the menu of the set | Unchanged: opens the editor |
| Alt+↑/↓ | On the handle, as in sets | On the handle, as in sets | Moves one place at once, as today; does nothing while an item is held | Not used |

- The held item leaves a dashed outline in its place, a copy with its name follows the pointer, and the other items make room in 250 ms, or without motion for a person who prefers less. The schedule keeps its own preview of the time.
- A screen reader hears the start, each new place such as "Série 2, posição 3 de 4", the drop, and the cancel. After a drop, the focus stays on the handle.
- Dragging in the workout still works only while creating, while editing without starting, or after "Editar" during a run.

## Deliverables

- `package.json` and `pnpm-lock.yaml` on the new exact version. `minimumReleaseAgeExclude` has no entry for `0.10.0`, and has one for `0.14.1` only when the install happens before 2027-01-01 at 01:54 UTC.
- `SortableList` and `SortableRow` on `DragProvider`, `DragCopy`, `DRAG_TRANSITION`, and `dragItemClassName`, without `touch-none` and without their own accessibility plugin. They stay in Kaizen, because the design system has no sortable list.
- `schedule-interactions` on `DragProvider`, without `schedule-interactions.constants.ts`, and with the shared look in the cards and in `todo-task-row`.
- New and changed texts in `messages/pt-BR.json` and `messages/en.json`.
- Updated unit tests, new cases in `tests/browser/`, the three documents of Inputs, and an entry in `CHANGELOG.md`.

## Subtasks

- [x] Record a baseline on `developer`: `pnpm run ci`, `pnpm test:browser`, and screenshots at 1280 and 375 px.
- [x] Install the exact version, remove the exception of `0.10.0`, and add the one of `0.14.1` only when it is still needed.
- [x] Check the two `Popover` uses, one of them under a tooltip, and the `Sheet` example: open, Escape, focus return, and close when the focus leaves.
- [x] Make tests wait for `Dialog`, `Select`, `DropdownMenu`, `Tooltip`, and `Accordion` to appear and to leave. Do not turn the motion off to pass a test.
- [x] Review each `className` on `DialogContent` and on a `Button` with `tone`. Start with `schedule-panel`, `exercise-picker-filters`, `training-activity-modal`, and `workout-muscle-atlas`, whose widths and heights now apply in more sizes. Restore the safe area at the bottom where a class replaced it, and remove each `!` that is no longer needed, as in `training-set-row`.
- [x] Change the training lists. Prove first, in the running workout, that a set and an exercise move by mouse, touch, and keyboard with nested lists and a copy; then finish the look.
- [x] Change the schedule and the tasks, and keep the time preview, the resize edges, and the keyboard steps. Put the outline in `schedule-card.module.css`, because that file wins over the Tailwind classes of the package.
- [x] Add the menu actions and the place announcements.
- [x] Update the documents and `CHANGELOG.md`.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- `rg -n "PointerSensor|KeyboardSensor|Accessibility.configure|DragDropProvider" src -g '!*.test.*'` finds nothing.
- Browser tests cover the training lists by mouse, touch, and keyboard: first, middle, and last place, Escape, and a reload after saving. One case runs inside the workout dialog.
- Manual check at 1280 and 375 px, on a throwaway local database: program, workout before and during a run, schedule, tasks, exercise picker, muscle map, and confirmation dialogs. On touch, a swipe that starts on a handle scrolls. Repeat one drag with reduced motion.

## Acceptance criteria

- [x] `package.json` pins `@fradelli/ui` to one exact version that includes DS-E02-T25.
- [x] In a running workout after "Editar", a set and an exercise change places by mouse, by touch, and by keyboard, and keep the new place after a reload.
- [x] A workout card moves from any place outside its pencil and its menu, by mouse and by touch, and the drop does not open the workout.
- [x] In the edit mode, an exercise moves from any place of its card outside its fields, buttons, and sets, by mouse and by touch. Outside the edit mode it does not move.
- [x] Selecting the text of a field and dragging a set never move the exercise.
- [x] On the number of a set, Enter opens the menu, Space picks the set up, and Alt+↑ moves it up.
- [x] Workouts, exercises, sets, schedule cards, and tasks show the same dashed outline while a person drags them with a pointer.
- [x] Every gesture and keyboard test of the schedule that passed in the baseline passes.

## Out of scope

- New places to drag, such as an exercise to another workout or a task to a new position in its list.
- Changing when a running workout can be edited.
- Moving `SortableList` to the design system.
- The remaining Mira adoption, which stays in KZ-E10-T09.

## Risks

- KZ-E10-T09 changes the same training and schedule components. Do not run the two at the same time.
- `@dnd-kit` is before 1.0. Keep `0.5.4`, which the package accepts, in this task.

## Rollback

Revert the pull request. The task changes no data and no database schema.

## Result

Done on 2026-12-31: [Kaizen PR #173](https://github.com/fradelli/nextjs-kaizen-app/pull/173), squash-merged into `developer` as `0060a3d`; all seven CI checks passed.

- `SortableList` and `SortableRow`, in `src/components/shared/`, decide every gesture of the training lists. The schedule uses the same `DragProvider`, and its own sensor file is gone. The search of Validation finds nothing.
- `@fradelli/ui` is pinned to `0.14.1`. Its `minimumReleaseAgeExclude` entry can go after 2027-01-01 at 01:54 UTC.
- "Salvar" pressed right after a drop could save the earlier order, also before this task. The drop is now applied at once; 36 of 36 repeated runs kept the new order.
- Visible changes of the library: dialogs, menus, and tooltips open and close with a short motion; controls keep their dark look when the operating system is light; the "Número de dias" popover is 2 px to the left. Four dialogs that became narrow from 640 to 767 px, and the bottom space of the exercise picker on phones, were restored.

**Changed from the plan.** No browser case runs inside the workout dialog, because KZ-E06-T54 removed `training-workout-overlay`.

**Browser suite.** It does not pass in one run, because two tests of `schedule-interactions.e2e.ts` are unstable, as in the baseline. "The preview shows the final place" failed in every run that reached it, before and after, and its cause is unknown. "Task drop, shared completion" failed 7 of 21 runs before and 12 of 22 after: it presses the task while the panel is still opening, and with a 700 ms wait the task was picked up 12 of 12 times. The other schedule tests passed.

**Not checked.** A physical phone, a screen reader, and browsers other than Chromium. Touch was simulated.

**Found, not fixed.**

- Saving a program puts the main workouts before the warm-ups, so a warm-up dragged among them goes back after a reload.
- The two unstable schedule tests above.
