# KZ-E07 — Nutrition execution

## Expected outcome
The day's meal plan can be viewed, with choice, adherence, alternative, and comment recordable in the person's workspace.

## Context

- 2026-12-10, owner: the imported nutrition plan and the import from `data/nutrition/` stop existing. [KZ-E17-T07](../E17-google-sign-in-and-hosting/T07-map-account-data.md) plans where nutrition plans live per workspace, and its result changes the tasks of this epic.
- 2026-12-21, owner: people create and edit their nutrition plan in the app, in KZ-E07-T06.

## Product rules

Defined by the owner on 2026-12-22. The owner closed them for the first version on the same day and said to implement it, with the training screens as the visual base: the same card style, and similar inputs and buttons.

- The diet page shows the active plan of the person. The active plan is changed only in Plans.
- The page does not show its own name as a title. As on the training page, the title is the name of the active plan, with "Trocar plano" beside it.
- The day shows one card per meal.
- A meal can have more than one option in the plan. The card opens on the first option, which is the default of the diet, and the person swipes sideways, as in a carousel, to choose the option they will follow.
- Swiping to another option keeps what the person changed in the first one.
- Only one option counts per meal: the one on screen when the meal is recorded. Looking at the others records nothing.
- The card shows the position, such as "1 de 3". There are no arrow buttons: the option cards slide sideways.
- Only one option card can be concluded per meal; the others unlock when it is reopened.
- The quantity inputs all have the same size, and the unit is a subtitle below the food name.
- The date navigation is the one of the calendar. The page reuses the components the app already has.
- The default does not change: on the next day the card opens on the first option again.
- Each card shows the calories of the meal, and the calories and macronutrients of each food in it. This needs a food composition table, from KZ-E07-T07 and KZ-E07-T08; the TACO table is the chosen source, from the owner's example.
- The meal card works like the exercise card of a workout: one row per food, with inputs. The quantity in grams comes filled in from the plan, and the person can change it.
- A drink is measured in volume (litres or millilitres) instead of grams.
- Each food row ends with a toggle that says whether the person ate it. It starts marked, and the person unmarks what they did not eat.
- A meal counts as recorded only after the person turns on "Concluir refeição" on the card, as in the exercise card. It can be reopened and corrected.
- The card has an action to add a food that was eaten and is not in the plan, as a workout has one to add a set. It is recorded on that day only and does not change the plan.
- The person edits their nutrition plan and picks the meals from a fixed list: Café da manhã, Lanche da manhã, Almoço, Lanche da tarde, Jantar, and Ceia. A meal with another name cannot be added.
- Nutrition plans and training plans are never imported. [KZ-E12-T26](../E12-code-health/T26-remove-the-repository-plan-import.md) removes the existing import from the app.

Open:

- Whether a nutritionist writes the plan in the app or the person copies it.

## Order
| Task    | Depends on | Outcome                                           |
| ------- | ---------- | ------------------------------------------------- |
| KZ-E07-T01 | KZ-E05-T05, KZ-E17-T09 | Projection of the workspace plan and execution |
| KZ-E07-T02 | KZ-E04-T04, KZ-E07-T01             | Diet page for the day                            |
| KZ-E07-T03 | KZ-E07-T02    | Choices, adherence, and comments               |
| KZ-E07-T04 | KZ-E07-T03    | Safety and provenance                           |
| KZ-E07-T05 | KZ-E07-T04    | Validated flow                                    |
| [KZ-E07-T06](T06-create-and-edit-nutrition-plans.md) | KZ-E17-T09 | Plan created and edited in the app |
| [KZ-E07-T07](T07-add-the-food-composition-table.md) | KZ-E05-T05 | Shared food table with energy and macronutrients |
| [KZ-E07-T08](T08-choose-foods-from-the-table-in-the-plan.md) | KZ-E07-T06, KZ-E07-T07 | Foods of the plan linked to the table, with quantities |
| [KZ-E07-T09](T09-use-the-training-program-screen-for-nutrition.md) | KZ-E07-T06 | Nutrition programs on the screen of training programs |

Order set by the owner on 2026-12-22: the screens first (T06, T01, T02, and T03), then the food catalogue (T07 and T08). Until the catalogue exists, the screens keep food as text and show no calories or macronutrients.

## Out of scope
- Automatic prescription or nutritional diagnosis.
- Calories or macronutrients guessed for a food without data.

## Closing criteria
- [ ] The active plan is readable and traceable.
- [ ] The user records plan followed, different meal, or skipped meal.
- [ ] Unknowns and caveats remain explicit.
