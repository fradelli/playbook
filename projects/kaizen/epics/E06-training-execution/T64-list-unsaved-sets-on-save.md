---
id: KZ-E06-T64
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T54]
---

# List the unsaved sets when a workout edit is saved

## Objective

A user who saves an edit during a workout sees which added sets the program does not have yet, before choosing where the change applies.

## Context

- Saving an edit during a workout asks "Aplicar a mudança a quais treinos?", with "Somente neste treino" and "Neste e nos próximos". The question does not say what changes.
- "Adicionar série" outside the edit adds a set to that workout only, without a question. The program does not have these sets.

## Decisions

- 2026-12-30, owner: one question per save.
- 2026-12-31, owner: the question lists only the sets that are not saved yet. A set that is already in the program is not listed.

## Inputs

- `docs/product/telas/planos.md`: the rules for editing during a workout.
- `docs/architecture/TARGET-ARCHITECTURE.md`: sections "Client Components", "Server Actions", and "Transações e concorrência".
- `src/features/training/ui/components/workout-run-editor/`: the edit and `workout-scope-dialog`.
- The code that saves a workout in progress, found from `RunInput` and its `scope`.

## Deliverables

- The list of unsaved sets in the question, by exercise.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm in the code what "Neste e nos próximos" does today with a set added earlier only to this workout, and record it here.
- [ ] Find the sets of the workout that the program does not have.
- [ ] Show them in the question, and make "Neste e nos próximos" save exactly the ones listed.

## Validation

- `pnpm run ci` passes, with an integration test of both choices.
- A browser check at 375 and 1280 px, by keyboard, in pt-BR and en, on a throwaway database.

## Acceptance criteria

- [ ] The question lists each added set that the program does not have, and no other set.
- [ ] After "Neste e nos próximos", the next save does not list the same sets.
- [ ] After "Somente neste treino", the program does not change.
- [ ] Without an unsaved set, the question shows no list.
- [ ] Saving still asks one question.

## Out of scope

- A question when "Adicionar série" is used outside the edit.
- The visual pattern of the dialogs: [KZ-E10-T16](../E10-portfolio-visual-alignment/T16-change-dialogs-to-one-pattern.md).

## Rollback

Revert the pull request. The task changes no stored format.

## Result

Not started.
