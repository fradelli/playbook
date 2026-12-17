---
id: KZ-E06-T31
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29]
---

# Add the training plan editor

## Objective

Let the owner create a plan on the Plans page, prescribe workouts, exercises, and sets in an editor, save it, reopen it by its address, and edit it.

## Context

- Split from [KZ-E06-T29](T29-create-and-edit-training-plans.md) by owner decision of 2026-12-15. KZ-E06-T29 delivered the editable data model, the use cases, and `saveTrainingPlanAction` (Kaizen PR #124).
- The first editor uses the 64 exercise definitions the workout screen already understands.
- Editing the composition of the active plan is refused by the server; the editor shows the reason.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `docs/product/telas/planos.md`: sections 1 to 4.
- `docs/product/telas/planos-wireframe.html`: the approved layout.
- `docs/plans/training/PLANOS-DE-TREINO.md`: editor and delivery sequence.
- `src/features/training/application/` and `src/app/plans/training-plan-actions.ts`: the save and read use cases from KZ-E06-T29.
- `messages/pt-BR.json` and `messages/en.json`.

## Expected behavior

- The `/plans` list shows "Criar plano", also when it is empty.
- "Criar plano" opens the editor focused on the plan name. The first save creates an available, inactive plan and returns its permanent address.
- The editor adds workouts, exercises, and sets with type, dose, load, and rest. Items move up and down by keyboard.
- "Salvar plano" saves the whole composition. A concurrent edit keeps the inputs and offers the newer plan.
- Opening a saved plan shows it in reading mode. "Editar" starts a working copy, and leaving with changes asks for confirmation.
- Offline, the editor keeps a local draft and shows a failure when saving is not possible. No offline queue is added.

## Deliverables

- `/plans/new` and an editing mode on `/plans/[planId]`.
- `pt-BR` and `en` messages.
- Unit tests for the editor and a browser test for the acceptance journey.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Add "Criar plano" and `/plans/new`.
- [ ] Add reading and editing modes on the plan page.
- [ ] Add the local draft, the leave confirmation, and the conflict handling.
- [ ] Add messages, tests, and the CHANGELOG entry.
- [ ] Run the acceptance journey in the browser.

## Validation

- `pnpm run ci` passes.
- The acceptance scenario from `docs/product/telas/planos.md` section 4 passes in the browser on a throwaway local database, in pt-BR and en, on desktop and mobile, and by keyboard.

## Acceptance criteria

- [ ] The owner creates "Força na areia" with "Força A", a squat, and three prescribed sets in the editor, then saves it.
- [ ] After reloading, the plan opens by its address in reading mode with the same order, types, doses, loads, and rests.
- [ ] Changing only the second rest to 75 s in the editor and reopening shows 45, 75, and 120 s.
- [ ] Leaving the editor with changes asks for confirmation, and a lost connection keeps the draft.

## Out of scope

- The "⋯" card menus: [KZ-E06-T32](T32-add-plan-card-menus.md).
- The full exercise catalog and equipment groups.
- Editing the active plan while a workout can start.

## Result

Not started.
