---
id: KZ-E06-T51
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T50]
---

# Add the exercises missing from the catalog

## Objective

Let a user find in the full catalog the 22 exercises that exist only in the small library.

## Context

- A comparison on 2026-12-29 of the 64 exercises of `data/exercises.json` with the 1,387 of the catalog found 17 with no equivalent. They are mostly warm-up, mobility, and futevôlei preparation. Another 5 have only a close exercise in the catalog, which is not the same movement or measure.
- Files in `data/plans/` use them, so they stay in the small library until this task is done.
- `around_the_world` and `box_extended_leg_walk` have no description in the small library.

## Decisions

- 2026-12-29, owner: record the 17 missing exercises in the backlog and add them later.
- 2026-12-29, owner: add also the 5 close exercises that the catalog does not replace.

## Inputs

- `data/exercises.json` — names, steps, cues, and risks of the exercises listed in Subtasks.
- `data/training-execution-metadata.json` — `exercises`, how each one is measured.
- `data/catalogs/exercicios.json` — the format of a catalog exercise: profile, equipment, and muscles.
- `scripts/seed-catalog.mjs` — the fields the load requires.

## Deliverables

- The missing exercises in `data/catalogs/exercicios.json`, and any missing equipment in `data/catalogs/equipamentos.json`.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Ask the owner which movements `around_the_world` and `box_extended_leg_walk` are, and whether the five sand blocks enter the catalog as single exercises.
- [ ] Add the prevention exercises: `snap_down_stick`, `cervical_isometric_four_way`, `hip_flexor_march`.
- [ ] Add the mobility exercises: `wrist_rock`, `quadruped_thoracic_rotation`, `knee_to_wall`, `hip_90_90_transition`.
- [ ] Add the warm-up exercises: `general_locomotion_warmup`, `warmup_march_arms`, `warmup_march_or_jog`.
- [ ] Add the close exercises that stay separate:
  - `negative_handstand_push_up`: only the lowering; the catalog has the full movement.
  - `australian_chin_up_hold`: a hold in seconds; the catalog counts repetitions.
  - `jump_lunge_one_leg`: one leg at a time, measured per side.
  - `dynamic_lunge_with_rotation`: the lunge with a trunk rotation.
  - `lateral_weight_shift`: a light warm-up; the Cossack squat is much harder.
- [ ] Add or discard, as the owner decides: `sand_jog_movements`, `sand_leg_preparation`, `sand_dynamic_mobility`, `sand_progressive_moves_jumps`, `sand_ball_contact`, `around_the_world`, `box_extended_leg_walk`.

## Validation

- `pnpm run catalog:check` and `pnpm run ci` pass.
- Loading the catalog twice into a throwaway database creates no duplicate.

## Acceptance criteria

- [ ] Each of the 22 exercises is in the catalog or has a recorded owner decision to discard it.
- [ ] Searching for "Knee-to-wall" in the program editor shows the exercise.
- [ ] Every added exercise has its measure, load type, equipment, and muscles filled in.

## Result

Not started.
