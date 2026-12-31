---
id: KZ-E06-T50
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T29]
---

# Add the full exercise catalog to the program editor

## Objective

Let a user find any exercise of the full catalog in the program editor and add it to a workout.

## Context

- The catalog has 1,387 exercises in `data/catalogs/`, with tables and a seed script. No screen and no training rule reads it.
- The legacy executor uses 64 definitions. The first editor reads the full catalog. A comparison by movement on 2026-12-29 found 29 identical to a catalog exercise, 18 close to one (another grip, equipment, or execution), and 17 missing.
- In the small library, 49 of the 64 exercises have instructions, 17 of them in English, and 38 also have cues and risks. The catalog has a short description and muscle data instead.
- 24 catalog exercises are measured by distance, which a prescribed set does not accept (KZ-BR-023): 19 loaded carries and 5 sled exercises. All of them also take a load.
- Every catalog profile is still marked `proposta_editorial`.

## Decisions

- The owner approved catalog integration before the editor. T50 owns the catalog query and mapping to execution. T31 owns picker UI, saving and shared workout editing. Keep existing definitions available. Retirement of the old import in T25 follows separately.
- 2026-12-21, owner: the catalog is shared, loads from repository files, and no account changes it (KZ-BR-022).
- 2026-12-21, owner: equipment stays out of the training rules and remains catalog data.
- 2026-12-29, owner: existing workout history is test data. This task does not need to keep it or match it to catalog exercises.
- 2026-12-29, owner: when an exercise of the small library is identical to a catalog exercise, the catalog one stays, because it comes from a larger study.
- 2026-12-29, owner: each muscle of an exercise has a level from its catalog role, and each working set counts by level. Level 1 (`principal`) counts 1 set, level 2 (`secundario`) counts 0.5, and level 3 (`estabilizador_relevante`) appears but counts 0. KZ-E06-T49 uses the same weights for levels 1 and 2.
- 2026-12-29, owner: the instructions that exist are reviewed and kept, also on the catalog exercise that replaces the current one. An exercise without instructions shows no instructions button.
- 2026-12-29, owner: exercises measured by distance enter programs and workouts like any other, as in Hevy, where the type of the exercise defines the fields of its sets. A carry or a sled takes a load and a distance.
- 2026-12-29, owner: running and cycling take a distance and a time. Climbing stairs takes only a time.
- 2026-12-29, owner: open points follow Hevy when Hevy solves them. The owner decides the ones that exist only in Kaizen.
  - The note of an exercise in the program appears on the exercise during the workout, without opening the instructions.
  - An exercise assisted in kilograms records the assistance. Its volume uses the body weight minus the assistance, and has no value when the body weight is unknown.
- 2026-12-29, owner: of the 18 close exercises, 13 are replaced by the catalog one below, and 5 enter the catalog in KZ-E06-T51.

  | Small library | Catalog | Note kept in the program |
  | --- | --- | --- |
  | `loaded_squat` | `agachamento_goblet` | — |
  | `romanian_deadlift` | `levantamento_terra_romeno_com_barra` | — |
  | `nordic_hamstring` | `nordic_curl_assistido_elastico` | — |
  | `standing_calf_raise` | `elevacao_de_panturrilha_em_pe_com_peso_corporal` | — |
  | `seated_calf_raise` | `elevacao_de_panturrilha_sentada_com_anilha` | — |
  | `pallof_press` | `pallof_press_tradicional_com_elastico` | — |
  | `australian_row` | `remada_invertida_pronada` | — |
  | `barbell_row` | `remada_curvada_com_barra_pronada` | — |
  | `box_dip_chairs` | `mergulho_no_banco` | — |
  | `commando_pull_up` | `barra_fixa_com_pegada_alternada` | — |
  | `negative_dragon_flag` | `dragon_flag_excentrico_no_banco` | — |
  | `lateral_hop_and_stick` | `saltos_laterais` | Stop for 2 seconds on each landing |
  | `progressive_vertical_jump` | `agachamento_com_salto` | 60, 75, and 90% of the effort |

## Inputs

- `docs/product/telas/planos.md` — section 2, how a user adds an exercise.
- `docs/product/telas/planos-wireframe.html` — `openPicker`, `filterSheet`, and `draw`: search, body part, and multiple selection.
- `docs/plans/training/PLANOS-DE-TREINO.md` — "Editor e navegação", the picker on phone and desktop.
- `docs/plans/catalog/CATALOG-IMPORT-PLAN.md` — "Uso da primeira seed" and "Pendências delimitadas".
- `prisma/models/catalog.prisma` and `scripts/seed-catalog.mjs` — the catalog tables and their load.
- `prisma/models/training.prisma` — `ExerciseDefinition`, which programs use today.
- `src/features/training/data/prisma-training-plan-composition-repository.ts` — how a saved program finds its exercises.
- `fradelli/playbook: projects/kaizen/business-rules/exercises-and-sets.md` — KZ-BR-022, KZ-BR-023, KZ-BR-030, and KZ-BR-033.

## Expected behavior

- The T31 picker opens full screen at every width. Equipment and muscle groups open bottom sheets. Return all catalog entries and block unmapped items with “Medidas a confirmar” on both client and server. A proposed profile alone neither confirms nor disqualifies a supported combination.
- The user searches by name or synonym and filters by body part. The selection survives a change of search or filter.
- The user selects one or more exercises and adds them in the selected order. Focus moves to the first one added.
- The exercise defines the measure of its sets and whether they take a load.
- The muscles of each catalog exercise and their levels are available to the muscle summary of the workout (KZ-E06-T49).
- The sets of an exercise measured by distance ask for the load in kilograms and the distance in meters, in the program editor and in the workout.
- Running and cycling ask for the distance and the time of each set.
- An exercise assisted in kilograms asks for the assistance, with a label that tells it apart from a load.
- The program note appears on the exercise.
- An exercise with instructions shows a button to open them. An exercise without them shows no button.
- Leaving the catalog without confirming changes nothing in the program.

## Deliverables

- A paginated catalog search on the server for the T31 picker, including equipment and muscle groups.
- Programs and workouts that accept catalog exercises, with a migration if the chosen model needs one.
- `messages/pt-BR.json` and `messages/en.json` entries, tests, and a `CHANGELOG.md` entry.

## Subtasks

- [ ] Preserve the legacy chair dip until the support position is confirmed. Show proposed profiles with an explicit mapping status.
- [ ] Record the catalog exercise that replaces each of the 29 identical ones, apply the 13 replacements above, and keep the 22 exercises of KZ-E06-T51 available to the programs that use them.
- [ ] Correct the load type of `remada_invertida_pronada` in the catalog: it uses body weight, not an external load.
- [x] Decide how a program refers to a catalog exercise, and map each catalog measure and load type to the fields of a set.
- [ ] Review the 49 existing instructions, write them in pt-BR and en, and attach each one to its catalog exercise.
- [ ] Add to a set, in the prescription and in the record, the distance, the distance with time, and the assistance in kilograms, and update KZ-BR-023, KZ-BR-030, and KZ-BR-033 with them. Propose to the owner how distance counts in the volume (KZ-BR-035).
- [x] Add server search and verify the contract used by the T31 picker.
- [x] Save, reopen, and run a workout with catalog exercises.
- [ ] Add messages, tests, and the CHANGELOG entry.

## Validation

- `pnpm run catalog:check` and `pnpm run ci` pass, including the integration tests on a throwaway database.
- An integration test loads the catalog into an empty database, saves a program with a catalog exercise, and reads it back.
- A browser check covers the picker on phone and desktop, in pt-BR and en, and by keyboard.
- A unit test with three working sets of `supino_reto_com_barra` gives 3 sets to the chest and 1.5 to the triceps, and one with `agachamento_com_barra_nas_costas` adds none to the spinal erectors.
- An integration test saves a set of `farmers_walk_bilateral_com_halteres` with 24 kg and 30 m and reads both values back.
- A component test shows the instructions button for an exercise with instructions and no button for one without.
- A test selects two exercises under different filters and finds both in the workout, in the selected order.

## Acceptance criteria

- [x] A user finds a catalog exercise that is not in the small library, adds it to a workout, saves the program, and sees it after reloading.
- [x] Searching by a synonym of an exercise shows that exercise.
- [ ] An exercise without load shows no load field in its sets.
- [x] A user completes a workout that has a catalog exercise.
- [ ] Searching for "Barra fixa pronada", which both lists have, shows one exercise, the catalog one.

## Out of scope

- Keeping or converting existing workout history.
- Picker controls and equipment environment management belong to T31.
- Exercises created by a user.
- The editorial review of the catalog content.
- Adding to the catalog the 17 missing exercises and the 5 close ones that stay separate: [KZ-E06-T51](T51-add-missing-exercises-to-catalog.md).

## Result

Partly delivered on 2026-12-31 in [Kaizen PR #161](https://github.com/fradelli/nextjs-kaizen-app/pull/161), squash-merged into `developer` as `99f022c`. The catalog search, the mapping of measures, and saving, reopening, and running a workout with catalog exercises are in the app. The backup validation covers the new tables.

Not delivered or not proven:

- The catalog exercise that replaces each of the 29 identical ones and the 13 close ones is not recorded.
- `remada_invertida_pronada` still has an external load type.
- The 49 instructions are not reviewed or attached to catalog exercises.
- The update of KZ-BR-023, KZ-BR-030, and KZ-BR-033 is not done.
- An exercise without load shows a disabled load field instead of none.
- The label of an assistance in kilograms, the search for "Barra fixa pronada", and a full workout by distance were not checked.
