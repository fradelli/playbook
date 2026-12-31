---
id: KZ-E06-T31
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29, KZ-E06-T50]
---

# Add the training program editor

## Objective

Let the owner create a program on the Programas page, add workouts, pick exercises from the full catalog with fast search and filters, prescribe sets and rest, save the program, reopen it by its address, and edit it.

## Context

- Split from [KZ-E06-T29](T29-create-and-edit-training-plans.md) by owner decision of 2026-12-15. KZ-E06-T29 delivered the editable data model, the use cases, and `saveTrainingPlanAction` (Kaizen PR #124).
- The product name is **Programas** and the route is `/programs`, as in `docs/product/telas/planos.md`. Code identifiers that still say `plan` are not renamed by this task.
- Owner revision of 2026-12-29: the editor uses the full catalog, 1387 exercises, 179 equipment items, and 44 muscles, instead of the 64 exercise definitions the workout screen understands. That earlier limit is superseded.
- The current server rejects direct changes to the active program. Coordinate the server lock with KZ-E06-T41 and KZ-E06-T42 before releasing direct edits. During a workout, only the executor can publish an individual change.
- Owner correction of 2026-12-29: there is no separate editor. Creating, viewing, and running a workout use one screen with the structure of the current workout viewer and player, one exercise renderer, and one set of edit controls.

**Prerequisites**

These must be true before the editor ships. Each is a fact to verify, not a task created here; if no task covers one, `refine-task` splits it before Start.

- The catalog of 1387 exercises, 179 equipment items, and 44 muscles is imported reproducibly into the database from the repository, with stable public IDs, PT and EN names, aliases, equipment links, and primary and secondary muscles.
- Each catalog exercise maps to an execution contract the workout screen understands: measures (reps, time, distance), load applicability, and per-side dose. List unmapped exercises as “Medidas a confirmar” and block selection and saving.
- Muscle links distinguish curated data from inferred data, so the details view can show the difference.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `docs/product/telas/planos.md`: sections 1 to 5.
- `docs/product/telas/planos-wireframe.html`: the proposed interactive layout for review.
- `docs/plans/training/PLANOS-DE-TREINO.md`: editor, catalog search, delivery sequence, and the regression scenarios, dependencies, and limitations of the single workout screen.
- `docs/architecture/MODELO-DE-TREINO-PROPOSTO.md`: "Transações, rascunho e falhas", items 1 to 4.
- The workout viewer and player in `src/features/training/ui/components/training-day-page/`.
- `src/features/training/application/` and the program Server Actions from KZ-E06-T29.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- The `/programs` list shows "Novo programa", also when it is empty.
- "Novo programa" asks for the program name. "Adicionar treino" asks for the workout name, then opens the workout screen, empty; the catalog does not open by itself.
- The workout screen is the same before, during, and outside a run. In every state, place one “+ Adicionar exercício” button after the last exercise or empty state. It scrolls with the list and opens the catalog. Exercises can be removed, replaced, and reordered; sets can be added, removed, and reordered; prescribed type, dose, load, and rest can be edited.
- The page of a saved program opens ready to edit; a saved workout opens to read, with "Iniciar treino" and "Editar". Changes go to a working copy that "Salvar programa" publishes. While a workout runs or is paused, only its executor edits, and every other workout and program is read-only with "Retomar".
- Owner decision of 2026-12-30: during a run, load, reps, the check, and "Adicionar série" work directly, and a set added this way belongs to this workout only. "Editar" opens the whole workout for every other change and locks recording. "Salvar" asks once for "Somente neste treino" or "Neste e nos próximos"; "Cancelar" drops the edit. "Finalizar" never asks. The rest is one value per exercise. The rules for scope, stable IDs, discard, and missing dependencies are in `planos.md` section 3.
- The catalog search is a dedicated full-screen page at every width, as in Hevy. Put “Todos os equipamentos” and “Todos os músculos” side by side under search. Each opens a bottom sheet with a title, an all option and checkmarks on the right. Equipment includes “Sem equipamento”. Apply commits pending choices. Dismissing restores prior choices and focus. No side panels.
- The search matches PT and EN names and aliases, ignoring accents and case. Equipment and muscle-group filters are multi-select: OR inside a filter, AND across filters. Active filters show as removable chips with "Limpar".
- Tabs Todos, Recentes, Frequentes, and Favoritos narrow the list. A saved equipment environment, when chosen, hides exercises whose required equipment is missing; an exercise is available when the environment covers all required items in at least one configuration.
- Keep search first, with equipment and muscle groups always accessible as in the Hevy library. Offer an optional advanced filter for a specific muscle, portion and role. Show the exercise name, primary group and equipment without thumbnails. Filters use text only until [KZ-E06-T53](T53-add-images-to-exercise-picker-filters.md) adds original artwork. Details reuse the Kaizen muscle atlas, show primary and secondary muscles and mark inferred data.
- Selecting several exercises across filter changes keeps one ordered selection. A sticky bar shows the count. Confirming adds them once each, in selection order; an exercise already in the workout is marked and not added twice. Cancelling leaves the workout unchanged.
- Each exercise has compact set rows with type, dose, load, and rest; items reorder by drag and by keyboard; tap the workout card to open it. Reorder by dragging with a keyboard equivalent. Keep Duplicate and Delete in the existing overflow menu. No standalone Open, Reuse or arrow buttons on workout cards.
- The program shows a muscle summary per cycle, counting primary and secondary sets separately.
- "Salvar programa" saves the whole composition. A concurrent edit keeps the inputs and offers the newer program.
- Leaving a program with unsaved changes asks for confirmation.
- Offline, the editor keeps a local draft and shows a failure when saving is not possible. No offline queue is added.

## Deliverables

- `/programs/new` and an editing mode on `/programs/[programId]`.
- Catalog search with filters, tabs, details, and multi-add.
- `pt-BR` and `en` messages.
- Unit tests for search normalization, filter logic, selection order, and the editor, and a browser test for the acceptance journey.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm the prerequisites and the mapping decision.
- [x] Add "Novo programa", `/programs/new`, and the workout name step.
- [ ] Add the catalog search, filters, chips, tabs, environments, details, and ordered multi-add.
- [ ] Add compact sets and rest, reorder, duplicate via overflow, and the muscle summary.
- [x] Turn the workout viewer and player into the single workout screen with shared edit operations, and add "Editar" with one scope choice on save in the executor.
- [x] Add the local draft, the leave confirmation, and conflict handling.
- [ ] Add messages, tests, and the CHANGELOG entry.
- [ ] Run the acceptance journey in the browser.

## Validation

- `pnpm run ci` passes.
- The acceptance journey in `docs/product/telas/planos.md` sections 4 and 5 passes in the browser on a throwaway local database, in pt-BR and en, on desktop and mobile, and by keyboard.

## Acceptance criteria

- [x] Hide “Iniciar treino” while creating a workout or editing an unsaved draft. Only allow a separate start action after the program save succeeds and the workout is eligible. Saving never starts a workout.
- [ ] The owner creates "Força na areia" with "Força A", finds the squat by typing "Agachamento" or "squat", finds "Elevação pélvica" by typing "elevacao pelvica", adds the squat, and saves three prescribed sets.
- [ ] Filtering (Halteres OR Kettlebell) AND Glúteos shows only exercises that use either item and train glutes; removing a chip widens the list; "Limpar" resets filters but keeps the selection.
- [ ] Selecting three exercises across two filter states adds them in selection order; selecting one already in the workout does not duplicate it; cancelling adds nothing.
- [ ] With an environment "Casa" without a barbell, barbell-only exercises are hidden, and an exercise whose alternatives include dumbbells stays.
- [ ] Details distinguish primary, secondary, and inferred muscles; the muscle summary counts primary and secondary sets separately.
- [ ] After reloading, the program opens by its address with the same order, types, doses, loads, and rests.
- [ ] Changing only the second rest to 75 s and reopening shows 45, 75, and 120 s.
- [ ] Leaving the editor with changes asks for confirmation, and a lost connection keeps the draft.
- [x] A new workout opens the empty workout screen after its name, and the same screen edits it before, during, and outside a run.
- [x] During a run, an edit saved with "Somente neste treino" leaves the program unchanged, and one saved with "Neste e nos próximos" adds only that edit to it. "Cancelar" restores the workout, and discarding the run keeps the published change.
- [ ] Editing for future workouts a set added only today lists what will be included and asks for joint confirmation.
- [ ] At 360 px and 1440 px, the catalog fills the screen and both primary filters open from below. In create, view and run, scroll to the end of a long workout to reach the single add button.
- [ ] The regression scenarios in `PLANOS-DE-TREINO.md` pass.
- [ ] No catalog exercise without a confirmed execution mapping can be saved into a program.

## Out of scope

- The "⋯" card menus: [KZ-E06-T32](T32-add-plan-card-menus.md).
- Changing the server lock for direct edits of the active program (KZ-E06-T42). The executor still needs its own scoped save command.
- Supersets, circuits, drop-set stages, custom exercises, exercise media, and the agenda cadence; the wireframe marks them as later.
- Creating the catalog import itself, unless `refine-task` folds it in.

## Result

Partly delivered on 2026-12-31 in [Kaizen PR #161](https://github.com/fradelli/nextjs-kaizen-app/pull/161), squash-merged into `developer` as `99f022c`. All seven CI checks passed. The owner tested the screen, and a browser journey covered creating, editing, running, and leaving a workout at 1280 and 375 px.

Not delivered or not proven:

- The picker has no details view of an exercise, so primary, secondary, and inferred muscles are not shown there.
- An edit for the next workouts does not list the sets added only today. The owner chose one question per save on 2026-12-30, so this criterion needs a decision.
- Whether Ambiente, Recentes, and Frequentes stay is an open decision of the owner.
- Not checked in a browser: the "Força na areia" journey, the combined filters, the "Casa" environment, a lost connection, 360 and 1440 px, English, and scenarios 3, 4, and 10 to 15 of `PLANOS-DE-TREINO.md`.
