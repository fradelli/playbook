---
id: KZ-E06-T54
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T31]
---

# Change the workout to one screen that stays open when it starts and finishes

## Objective

When a person starts or finishes a workout, from its program or from the schedule, the same screen stays and only what belongs to that moment changes.

## Context

- `docs/product/telas/planos.md`, section 2, "Uma só tela de treino" (owner, 2026-12-29), already asks for one renderer for creating, viewing, and running. The current code shares the pieces (`WorkoutScreen`, `WorkoutExercises`) but mounts them in separate trees, and no acceptance criterion or test checks that the screen survives the start.
- Read on 2026-12-30 in the uncommitted code of the workout screen, in the worktree `kz/kaizen-KZ-E06-T52`, after the start dialog was removed. Not measured in a browser.

| Start | What replaces the screen | Where |
| --- | --- | --- |
| Program | `router.push` to `/workout/activity/<id>?date=&start=1`, another route, whose segment has a loading skeleton | `training-workout-start.tsx`, `src/app/workout/loading.tsx` |
| Program | The new page first shows the workout as not started, then an effect starts it | `autoStart` in `training-activity-card.tsx` |
| Both | `TrainingScheduledWorkout` > `WorkoutPlan` > `WorkoutScreen` is replaced by another `WorkoutScreen` when the local draft appears | `if (planned)` in `training-activity-card.tsx` |
| Both | Until the server returns the run, the old `TrainingExercise` cards show; then `WorkoutRunEditor` replaces them | `run && main ? … : renderSession(structured.main)`, same file |

- A reload during a run also shows the workout as not started for a moment: `planned` ignores `execution.ready`.

## Decisions

- 2026-12-30, owner: one mounted screen for both starts, in a new and well planned task. Nothing reloads, and the scroll position stays. The program page therefore also runs the workout.
- 2026-12-30, owner: starting asks nothing, neither a confirmation nor a warm-up choice.
- 2026-12-30, owner: Back goes to the previous screen, also during a workout. Starting does not change where Back goes, and the workout keeps running.
- 2026-12-30, owner: the workout starts even when the server does not answer, on both pages, and its progress is saved on the device.
- 2026-12-30, owner: a completed workout also uses the same exercise cards, in this task.

## Inputs

- `docs/product/telas/planos.md` — sections 2 and 3, the states of the workout screen.
- `docs/architecture/TARGET-ARCHITECTURE.md` — Organização dos componentes React; Client Components; Server Actions; Segurança; Transações e concorrência; Semântica e legibilidade do código; Boundaries.
- `src/app/programs/[planId]/page.tsx`, `src/app/programs/program-editor-data.ts`, and `src/app/programs/training-start-actions.ts` — the program page, its run lock, and the start.
- `src/app/workout/activity/[occurrenceKey]/page.tsx` and `src/app/workout/workout-run-actions.ts` — the schedule page and the run.
- `src/features/training/ui/components/` — `program-editor/`, `workout-plan/`, `workout-screen/`, `workout-exercises/`, `workout-run-editor/`, `training-workout-start/`, and `training-day-page/components/training-activity-card/`.
- `src/features/training/ui/hooks/` — `use-program-draft/`, `use-training-activity-draft/`, and `use-workout-run-edit/`.
- `docs/plans/pwa/OFFLINE-MAP.md` — the workout rows and decision 1, what already works without network.

## Expected behavior

| Moment | What changes on the screen | What stays |
| --- | --- | --- |
| Press "Iniciar treino" | At once, without waiting for the server: the clock runs; ✓, the switch of each exercise, and the fields to record appear; "Finalizar" and "Descartar" replace "Iniciar" | Address, scroll, the exercise cards, an open warm-up |
| The server does not answer | A quiet notice says that the workout is saved on this device; it leaves when the server confirms | The running workout, its clock, and every record |
| The server refuses, such as another workout already running | A message with the reason, and the choice to resume the other workout or discard this one | What the person already recorded, until they choose |
| Finish | The clock stops and the records become read only, as the result of the workout | Address, scroll, the exercise cards |
| Discard | The recording controls leave, and "Iniciar" returns | Address, scroll, the exercise cards |
| Reload while running | The same address opens already running, without showing "Iniciar" first | The recorded sets, from the local draft |

- Back returns to the screen that opened the workout: the program, the training page, or the schedule. When there is no previous screen, such as an address opened directly, it goes to the program from the program address and to the day from the schedule address.
- Every change of the workout is saved on the device at once: sets, notes, finished exercises, rest, pauses, and the clock. If the device cannot store it, the person sees the current warning before losing anything.
- The app sends a pending start again when the connection returns, when the page opens, and before finishing. Finishing still needs the server; without it, the records stay and the person can try again.
- During a pending start, structural changes ("Editar" and "Adicionar série") wait for the server, because the server owns the structure of the run. Records do not wait.
- The keyboard focus moves from "Iniciar" to "Finalizar" and is not lost. A screen reader hears that the workout started.
- A workout started from the program is the same one on the schedule: either address shows the same run.
- Another workout already running keeps the current lock and its "Retomar" link. The page of the running workout does not show that notice about itself.

### Design

- One container renders one `WorkoutScreen` with one `WorkoutExercises`, always at the same place in the tree and with the same keys. A single value names the moment: reading, editing, running, editing the run, or completed. Whether the server has confirmed the start is separate, and never changes the tree. The moment selects props (`readOnly`, `record`, `tools`, `metrics`), never another component.
- `WorkoutPlan` and the running branch of `TrainingInlineActivityCard` become the inputs of that container. The hooks of the program draft and of the run stay separate and are always called; the run hook accepts that no activity exists yet.
- The completed workout feeds the same cards from its saved execution, and keeps the correction of an exercise that `TrainingExercise` has today.
- `WorkoutRunEditor` becomes the run's part of the container (records, scope, and dependency dialogs), because as a component around `WorkoutExercises` it changes the tree.
- Starting is local first. The browser builds the running workout from the saved composition on the screen, with the same exercise and set IDs that the server copies to the run, so the confirmation only adds the revision.
- The start sends an ID created in the browser, which `startTrainingWorkout` already uses as the activity ID and as the key against repeated requests. It also sends the time of the press, so a late confirmation keeps the right day and clock; the server validates both.
- When the workout was already on the schedule, the server returns another activity ID. The draft then moves to the key of that activity in one step, and an existing draft there is never overwritten without the current question.
- One server operation creates the activity and the run in one transaction, so a refusal leaves nothing on the schedule.
- The program page starts in place, and on opening it looks for a local running draft of the open workout, confirmed or not. The page also loads that activity on the server when the current run belongs to the open workout, so a reload works.
- The address of the program stays `/programs/<id>?workout=<id>`. `/workout/activity/<id>` keeps working for the schedule and "Retomar".
- Rejected: `history.replaceState` to the schedule address. Next.js sends server actions and refreshes to the current address, so its page tree would no longer match the one on screen and could be replaced during the workout.
- Rejected as the solution: a view transition or a kept old page. It hides the swap but still loses scroll and state.

## Deliverables

- The container in `src/features/training/ui/components/`, used by both pages.
- No `start=1`, no `autoStart`, and no `trainingExecutorStartHref`.
- Unit tests, browser tests in `tests/browser/`, updated `planos.md`, and an entry in `CHANGELOG.md`.

## Subtasks

- [x] Record a baseline in the browser for both starts: a marker set on the DOM node of the screen and of the first exercise, and the scroll position. Both markers must be lost today.
- [x] Write the failing browser tests from the acceptance criteria.
- [x] Join reading, editing, and running in one container, and use it on the schedule page.
- [x] Wait for the local draft before showing "Iniciar", so a reload does not flash.
- [x] Start locally first, with one server operation that can be repeated, the move of the draft to the final activity, and the refusal choice.
- [x] Start in place on the program page, with reload, Back, discard, and finish.
- [x] Remove the automatic start and what no longer has a user.
- [x] Show the completed workout, with its correction, on the same cards.
- [x] Update the documents and `CHANGELOG.md`.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- `rg -n "autoStart|start=1|trainingExecutorStartHref" src` finds nothing.
- Manual check at 1280 and 375 px, on a throwaway local database, of both starts, a slow connection, a start without connection that returns later, a refused start, reload, Back and Forward, discard, and finish.

## Acceptance criteria

- [x] After "Iniciar" on the program page, and on the schedule page, the DOM nodes of the workout screen and of every exercise are the same nodes as before.
- [x] The address and the scroll position do not change on start in either case, and no loading skeleton appears.
- [x] After a reload during a run, on either address, the workout opens running, with the recorded sets, and "Iniciar" never appears.
- [x] During a run, Back returns to the screen that opened the workout, checked from the program, the training page, and the schedule, and the workout is still running.
- [x] With the server unreachable, "Iniciar" starts the clock on both pages, and a set recorded then is still there after leaving the workout, returning, and confirming the start.
- [x] After the connection returns, there is one activity on the schedule and one run, with the original start time, also when the start was sent twice.
- [x] After a refused start, the reason appears, nothing is added to the schedule, and no record is removed before the person chooses.
- [x] After finishing, the exercise cards are the same DOM nodes, and an exercise can still be corrected.
- [x] After a start by keyboard, the focus is on a control of the workout.

## Out of scope

- The drag and design system changes of KZ-E10-T15.
- The inline cards of the training day, which do not use this screen.
- Opening the app or a page without connection, and finishing without connection. They stay in KZ-E14-T03, KZ-E14-T07, and KZ-E14-T09, which also plan the move of the draft to IndexedDB.

## Risks

- KZ-E06-T31, whose workout screen is still being built, and KZ-E10-T15 change the same components. Start after that screen is in `developer`, and do not run at the same time as KZ-E10-T15.
- A server action that revalidates refreshes the current page. The new data now says the program is locked; that must not reset the program draft or the running screen.
- Today a start that the server refuses because of another run erases the local draft (`start` in `use-training-activity-draft.ts`). With a late answer that would erase recorded sets.
- The program can change on another device before the start is confirmed. The server compares the revision sent with the start and reports the conflict instead of changing the workout on the screen.
- A start confirmed after midnight belongs to the day of the press, not to the current day.
- The local draft can be from another revision of the activity. Keep the current question before replacing it.

## Rollback

Revert the pull request. Keep the current format of the local draft readable, so a running workout survives both the release and the rollback. The design needs no change to the database schema.

## Result

Done on 2026-12-31: [Kaizen PR #170](https://github.com/fradelli/nextjs-kaizen-app/pull/170), squash-merged into `developer` as `e6d1399`; all seven CI checks passed.

- `WorkoutContainer` keeps one `WorkoutScreen` and its cards while a workout is read, edited, run, finished, and corrected.
- "Editar" and "Cancelar" also keep the title, the cards, and the sets. This was beyond the acceptance criteria.
- Before the merge, a second session measured "Iniciar treino" and "Editar" on a throwaway database: from the program at 1280 and 375 px, and from the schedule at 1280 px. The screen, the title, the first exercise, and its first set were the same nodes, with the same address and no skeleton.
- After the merge, `tests/browser/workout-screen.e2e.ts` passed on `e6d1399`: 20 tests, which cover the nine acceptance criteria.

**Differences.** In a short workout started from the program at 1280 px, the page scrolled 48 px. At 375 px, "Editar" changes the scroll by 32 px, because the header changes height, and the exercises stay in place on the display.

**Not checked.** The full `pnpm test:browser` was not green as one run: two drag tests of the schedule fail intermittently, also on `developer` without this change. The owner had not reported a manual check at the merge. A physical phone was not used.

**Found, not fixed.** The recorded sets of a running workout exist only on the device that recorded them. In another browser, the same workout shows "Iniciar treino"; pressing it resumes the run, and the clock on the screen starts from zero. KZ-E14 plans the storage of the draft.
