---
id: KZ-E07-T09
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E07-T06]
---

# Use the training program screen for nutrition programs

## Objective

Let a person create, read, and edit a nutrition program on the same screen, with the same components and functions, as a training program.

## Context

- The two program lists already share `PlanList`. Creating a nutrition program still opens a separate form, and one address reads the program while another edits it.
- The editor orders with arrows, saves in a bar at the bottom, and loses what was typed when the page closes. The training editor drags, saves at the top, and keeps a draft in the browser.

## Decisions

- 2027-01-02, owner: creating a nutrition program and its screen are the same as in training, with the same components and functions.
- 2027-01-02, owner: approved the proposal shown as images at 1100, 390, and 320 px. The names of the meals stay in the fixed list of KZ-E07-T06, so a meal has no pencil and no "Duplicar". Day types come below the meals, because each one chooses among them. On a phone, a food takes two lines.
- 2027-01-02, owner: the work goes in two pull requests, first the creation and the program screen, then the screens of a meal and of a day type.

## Inputs

- `fradelli/playbook: standards/frontend/component-reuse.md` — sibling screens, one screen for many moments, and evidence.
- `fradelli/playbook: standards/frontend/icon-buttons.md` — icon buttons.
- `docs/architecture/TARGET-ARCHITECTURE.md` — code meaning, boundaries, React components, Server Actions, and transactions.
- `docs/product/telas/planos-alimentares.md` and `docs/product/telas/planos.md` — both screens.
- `docs/product/telas/guia-de-estilo.md` — the pattern table.
- `src/features/training/ui/components/program-editor/`, `workout-screen/`, and `workout-exercises/` — the screens to follow.
- `src/features/training/ui/hooks/use-program-draft/` — the working copy of a program.
- `src/features/nutrition/ui/components/` — the editor, the reading page, and the list.
- `src/app/programs/nutrition/` — the routes and Server Actions.

## Expected behavior

- "Novo programa" creates the program in the list with a suggested name, selected for editing.
- A program opens on one screen: the way back and the save at the top, the name with its pencil, then the meals and the day types as cards.
- A card opens its meal or day type inside the same page, with its own address. The browser's Back returns to the program.
- Cards, options, and foods have the functions that workouts, exercises, and sets have, except where a decision above says otherwise.
- "+" in the meals offers only the standard meals that the program does not have.
- Leaving with unsaved changes offers to save, discard, or keep editing. Unsaved changes stay in the browser, and the next visit offers to restore them.
- A save that the server refuses keeps what was typed and says why.

## Deliverables

- The parts that both editors use in `src/components/shared/`, each built by one file.
- The creation in the list, and a Server Action that creates an empty nutrition program.
- The program screen, the meal screen, and the day type screen.
- The reading page, the separate edit route, and the components and texts without use removed. Old addresses open the program.
- Tests, both languages, the screen documents, and the Kaizen `CHANGELOG.md`.

## Subtasks

- [ ] Extract the shared parts of the training editor without changing how it looks or works.
- [ ] Create a nutrition program in the list.
- [ ] Show the program on one screen with cards.
- [ ] Show a meal as a workout is shown, and a day type with the meals it uses.
- [ ] Update texts, tests, documents, and the CHANGELOG.

## Validation

- `pnpm run ci` passes, including the integration tests on a throwaway database.
- A browser test creates a program, adds a meal and a day type, saves, reloads, and finds them, at 1280, 390, and 320 px.
- The training browser tests pass without a change in what they expect.

## Acceptance criteria

- [ ] "Novo programa" in the nutrition list adds a card with its name ready to edit, without leaving the list.
- [ ] A nutrition program has one address to read and to edit, and its earlier edit address opens it.
- [ ] Meals, day types, options, and foods can be ordered by dragging and from the keyboard.
- [ ] Unsaved changes of a nutrition program can be restored after the page is closed.
- [ ] No page scrolls sideways at 320 px.
- [ ] A saved program keeps every meal, option, food, note, time, and energy range that it had before.

## Out of scope

- Changes to the saved data or its rules.
- Choosing foods from the table: KZ-E07-T08.
- Errors of every rule at its field before saving: KZ-E12-T39.
- Duplicating a program: KZ-E06-T40.

## Rollback

Revert the pull requests. The task changes no stored data.

## Result

Not started.
