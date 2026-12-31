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

- [x] List what each of the three cards shows and does, and record each difference that must stay.
- [x] Build the card, and move the three uses to it.
- [x] Remove the old components and their tests that the new ones replace.

## Validation

- `pnpm run ci` passes.
- `rg -ln "LinkCard" src -g '!*.test.*'` lists only the shared card.
- A browser check at 375 and 1280 px of the programs, the nutrition programs, and the workouts of a program, by keyboard, in pt-BR and en.

## Acceptance criteria

- [x] The same parts have the same size, place, and spacing in the three lists.
- [x] Renaming, opening, and the menu work the same way in the three lists.
- [x] A change of the card in one file changes the three lists.

## Out of scope

- Dragging programs: [KZ-E06-T66](T66-order-programs-by-dragging.md).
- Duplicating a program: [KZ-E06-T40](T40-add-program-list-actions.md).
- The muscle figure: [KZ-E06-T63](T63-show-program-muscle-map.md).

## Rollback

Revert the pull request. The task changes no data.

## Result

Done on 2026-12-31: [Kaizen PR #171](https://github.com/fradelli/nextjs-kaizen-app/pull/171), squash-merged into `developer` as `186db16`; all seven CI checks passed. It was the first pull request with interface files under the evidence rule of KZ-E12-T42.

- `ItemCard`, in `src/components/shared/item-card/`, builds the handle, marker, name, badge, facts, and menu from data. The training programs, the nutrition programs, the workouts of a program, and the training page use it.
- `LinkCard`, `PlanCard`, and `TrainingWorkoutCard` are gone, so the search of Validation finds no `LinkCard`; `ItemCard` has one builder. The former program page, `training-plan-view`, had no route since KZ-E06-T31 and is also gone.
- 132 card readings, at 375 and 1280 px, in pt-BR and en, are equal before and after. A workout starts 36 px to the right, because of its handle and gap.
- One visible change: a workout without a name shows "Treino sem nome" in the quieter color, and its field opens empty.

**Differences kept.** The training page is read only, so its card has no pencil and is 4 px lower. Only that page shows the duration and the icons of the facts.

**Not checked.** A physical phone, a screen reader, and `schedule-interactions.e2e.ts`, which does not use these cards.

**Found, not fixed.**

- No page has offered "Vincular a um treino" for a warm-up since KZ-E06-T31. The server actions `linkTrainingWarmupAction` and `deleteTrainingWorkoutAction` have no caller.
- After a rename, the accessible name of the "⋯" button keeps the old name until the new data arrives.

**Test of `reuse-components`.** The list of differences, the count of builders, and the continuity probe did the work. The skill does not ask to measure before the code, to check that a route still shows each use, to compare the less common states, or to remove what an extraction leaves without use. It also does not say that passing ready icons or menus is still building the component. Step 2 does not apply when no screen is created, and step 5 repeats step 3.
