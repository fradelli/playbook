---
id: KZ-E12-T32
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T31]
---

# Change the warm-up and workout texts in the interface

## Objective

Kaizen shows "Aquecimento" for every warm-up and "Treino" for every workout of a program, and keeps "Atividade" for what is outside the program.

## Context

Checked on 2026-12-27 in `developer` (`82dcd5b`):

- Four messages say "preparação" for the warm-up: `training.preparation`, `training.optionalPreparation`, `training.retrospectivePreparation`, and `training.preparationGuidance`. The last two also say "aquecimento".
- The `training` and `feedback` messages say "atividade" for a workout of the program, as in "Iniciar atividade" and "Excluir atividade?".
- The same messages also serve entries that are not workouts, such as a sport recorded afterwards.

## Decisions

Owner, 2026-12-26:

- "Preparação" and "aquecimento" mean the same; the word is "aquecimento" ("warm-up" in English).
- An activity is anything the user does that is not in their training program.

Open questions for the owner, before this task is READY:

- What does a message say when it serves both workouts and activities: one neutral text, or one text for each? Recommendation: one text for each when the screen knows the type, and a text without either word otherwise, such as "Iniciar".
- Which word names a list that mixes both, as in "Nenhuma atividade programada"? The glossary has "Item da agenda", which no screen shows yet.

## Inputs

- `docs/glossary/glossary.yaml` — entries `warm-up`, `workout`, `activity`, and `schedule-item`.
- `fradelli/nextjs-kaizen-app: messages/pt-BR.json` and `messages/en.json` — the `training` and `feedback` texts.
- `fradelli/nextjs-kaizen-app: src/features/training/ui/training-feedback-messages.ts` — server messages matched by their Portuguese text.
- `fradelli/nextjs-kaizen-app: docs/product/telas/treino.md` and `docs/product/telas/execucao.md` — the screen documents to compare with the new texts.

## Deliverables

- The changed texts in `messages/pt-BR.json` and `messages/en.json`.
- The tests and screen documents that quote the changed texts, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] List each `training` and `feedback` message with "preparação" or "atividade", and mark it as workout, activity, or both.
- [ ] Change the texts in both languages.
- [ ] Update the tests, the screen documents, and the CHANGELOG.

## Validation

- A search of the values in `messages/` for "preparação" and "preparation" returns nothing.
- `pnpm run ci` passes.
- A browser shows a program workout and a sport entry, from start to finish, in both languages.

## Acceptance criteria

- [ ] No text of the interface uses "preparação" or "preparation".
- [ ] No screen calls a workout of the program "atividade" or "activity".
- [ ] A sport entry outside the program still says "atividade" or "activity" where its text names it.
- [ ] Every server message that had a translation still shows it.

## Out of scope

- Code identifiers, message keys, tables, and stored values.
- The `schedule` messages: KZ-E11-T09 rebuilds the activity editor.

## Result

Not started.
