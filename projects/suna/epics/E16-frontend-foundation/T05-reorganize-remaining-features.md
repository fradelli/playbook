---
id: SU-E16-T05
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E16-T04]
---

# Reorganize the remaining features

## Objective

Every remaining feature and shared component follows the structure that auth proved.

## Inputs

- `src/features/public-home/`, `src/features/not-found/`, `src/features/prototypes/`, `src/components/`, and `src/app/` — the code to move.
- `src/features/auth/` — the example, after SU-E16-T04.
- `scripts/structure-baseline.json` — the files left, delivered by SU-E16-T03.
- `fradelli/playbook: standards/profiles/next-plus-api.md` — layer rules, delivered by PB-E02-T02.

## Deliverables

- The features and shared components in the new structure. A feature gets only the layers it uses.
- Thin routes in `src/app/`.
- `scripts/structure-baseline.json` deleted, with the code that reads it.

## Subtasks

- [ ] Move one feature per pull request.
- [ ] Split `player-profile-onboarding-prototype.tsx`, which has 757 lines.
- [ ] Delete the baseline.

## Validation

- The lint, type, test, build, structure, message, visual system, and end-to-end commands of `package.json` pass on each pull request.
- Headless Chromium at 1280 and 390 px shows the same screens before and after each move.

## Acceptance criteria

- [ ] `structure:check` passes without a baseline.
- [ ] No component file under `src/` has more than 400 lines, tests excluded.
- [ ] No route in `src/app/` holds a business rule or an API call.

## Out of scope

- Building the placeholder screens.
- Renaming the Sandicts brand names in code.

## Result

Not started.
