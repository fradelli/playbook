---
id: KZ-E06-T65
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T54]
---

# Use one card for programs and workouts

## Objective

The card of a program and the card of a workout are the same component, with the same parts, look, and behavior.

## Context

- Read in the code on 2026-12-31: every card uses `LinkCard`, but three places build the marker, the title, the summary, and the menu again: `plan-card`, `training-workout-card`, and `program-editor`, which builds it inside the page.
- `LinkCard` receives each part as free content, so the places can differ. Today only the workout card of the program page has a drag handle and "Duplicar".

## Decisions

- 2026-12-31, owner: the card of a program and the card of a workout are exactly the same component, with the same features. Do not repeat code where it is not needed.

## Inputs

- `docs/product/telas/guia-de-estilo.md`: the row of the card that opens a page.
- `docs/architecture/TARGET-ARCHITECTURE.md`: sections "Organização dos componentes React", "Boundaries", and "Semântica e legibilidade do código".
- `src/components/shared/link-card/` and `src/components/shared/plan-list/components/plan-card/`.
- `src/features/training/ui/components/training-workout-card/` and `src/features/training/ui/components/program-editor/`.
- `src/features/training/ui/components/training-plan-view/components/training-plan-workout-card/`: another user of the workout card; check whether a page still shows it.

## Deliverables

- One shared card that builds the drag handle, the marker, the title with its pencil, the badge, the summary, and the menu from data.
- The training programs, the nutrition programs, and the workouts on that card.
- No other component that builds the same card, and no unused card left.
- Tests, the style guide, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] List what each of the three cards shows and does, and record each difference that must stay.
- [ ] Build the card, and move the three uses to it.
- [ ] Remove the old components and their tests that the new ones replace.

## Validation

- `pnpm run ci` passes.
- `rg -ln "LinkCard" src -g '!*.test.*'` lists only the shared card.
- A browser check at 375 and 1280 px of the programs, the nutrition programs, and the workouts of a program, by keyboard, in pt-BR and en.

## Acceptance criteria

- [ ] The same parts have the same size, place, and spacing in the three lists.
- [ ] Renaming, opening, and the menu work the same way in the three lists.
- [ ] A change of the card in one file changes the three lists.

## Out of scope

- Dragging programs: [KZ-E06-T66](T66-order-programs-by-dragging.md).
- Duplicating a program: [KZ-E06-T40](T40-add-program-list-actions.md).
- The muscle figure: [KZ-E06-T63](T63-show-program-muscle-map.md).

## Rollback

Revert the pull request. The task changes no data.

## Result

Not started.
