---
id: KZ-E06-T63
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T54, KZ-E06-T65]
---

# Show the muscle map of a program

## Objective

The program page, the program cards, and the workout cards show the muscles they train, colored from the least to the most used.

## Context

- The workout screen has a muscle map. The program page has none.
- Read in the code on 2026-12-31: `atlasLevel` uses fixed limits, and every muscle above 5 sets gets the strongest color. In a whole program most muscles would look the same.
- `cycleTotals` in `workout-exercises.utils.ts` counts the sets of a program by muscle group. No screen uses it.

## Decisions

- 2026-12-31, owner: the program shows the muscle summary, with the color from the weakest to the strongest according to the muscles most used in the program.
- 2026-12-31, owner: on the program page, the figure stays at the top, beside the title. The card of a program and the card of a workout show it too.

## Inputs

- `docs/product/telas/planos.md`: section 4, the paragraph about the muscle summary by cycle.
- `docs/architecture/TARGET-ARCHITECTURE.md`: sections "Organização dos componentes React", "Client Components", and "Semântica e legibilidade do código".
- `src/features/training/ui/components/program-editor/`: the program page and its workout cards.
- `src/components/shared/link-card/` and `src/components/shared/plan-list/`: the cards. Nutrition programs use them too.
- `src/features/training/ui/components/training-workout-card/`: the other workout card.
- `src/features/training/ui/components/workout-muscle-atlas/`: the map, its colors, and its counting rule.
- `src/features/training/ui/components/workout-exercises/workout-exercises.utils.ts`: `cycleTotals`.

## Deliverables

- The figure beside the title of the program page, which opens the full map, with the existing figures and colors.
- A small figure in the card of a training program and in the card of a workout.
- A color scale relative to the most used muscle of the program. The map of one workout keeps its scale.
- One counting rule for the workout and the program, and no unused function left.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, `docs/product/telas/planos.md`, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Count the planned work sets of every main workout of the program, without warm-up sets.
- [ ] Add the relative scale, with tests for one muscle, a tie, and a program without exercises.
- [ ] Read the muscles for the list of programs on the server, without sending the whole catalog to the browser.
- [ ] Show the map and the list of muscles, and mark the values that use inferred muscles.

## Validation

- `pnpm run ci` passes.
- A browser check at 375 and 1280 px, by keyboard, in pt-BR and en, on a throwaway database.

## Acceptance criteria

- [ ] The most used muscle has the strongest color, and a muscle with fewer sets never has a stronger color than one with more.
- [ ] Adding or removing a set in a workout changes the map of the program.
- [ ] Each muscle also shows its number of sets, so the color is not the only information.
- [ ] A program without exercises explains why the map is empty, and its card shows no figure.
- [ ] At 375 px, the figure leaves the title, the pencil, the drag handle, and the menu of a card visible and usable.
- [ ] The card of a nutrition program does not change.

## Out of scope

- Muscles trained in completed workouts.
- New muscle or exercise images.

## Rollback

Revert the pull request. The task changes no data.

## Result

Not started.
