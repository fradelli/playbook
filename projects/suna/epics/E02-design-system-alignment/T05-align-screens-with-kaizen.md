---
id: SU-E02-T05
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E02-T04]
---

# Align the screens with Kaizen

## Objective

Every Suna screen uses the page, card, form, and action patterns of Kaizen.

## Context

- The screens still use large display titles, wide grids, small labels above titles, and neutral actions.
- Kaizen gives each kind of action its own tone from the design system.

## Decisions

- 2026-12-24, owner: Suna follows exactly the design pattern of Kaizen, in everything.
- 2026-12-24, owner: the pull request shows Suna beside Kaizen and waits for the owner before the merge.

## Inputs

- `src/features/public-home/`, `src/features/auth/`, `src/features/not-found/`, and `src/features/prototypes/` — the screens.
- `src/app/` — the player and Organization pages.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — titles, spacing, tones, states, and "Component patterns".

## Deliverables

- The screens in Inputs with the Kaizen patterns.
- `docs/frontend/sandicts-mvp-visual-system.md` with a link to the Kaizen style guide in place of the rules that differ.

## Subtasks

- [x] Align home, sign-in, and the magic link page.
- [x] Align the profile onboarding.
- [x] Align the player and Organization areas.
- [x] Use the action tones of the design system.

## Validation

- The lint, type, test, build, and end-to-end commands of `package.json` pass.
- Browser at 1280, 390, and 320 px, beside a Kaizen screen of the same kind.

## Acceptance criteria

- [x] No screen has a type size, control size, or action color that differs from the Kaizen pattern of the same kind.
- [x] The owner approved the screenshots.

## Out of scope

- New product behavior.
- The code layers, which belong to the frontend foundation.

## Result

Done on 2026-12-25 with [Suna PR #98](https://github.com/fradelli/nextjs-suna-app/pull/98), merged into `developer` as `86fb4a0`. The owner approved the screenshots before the merge.

- Home, sign-in, the magic link page, and the profile onboarding use the Kaizen patterns. The player and Organization areas already used the Kaizen placeholder since PR #97.
- The Google button is 32 px, the closest size that its script offers. The real button was not checked, because the tests mock the script.
- The first CI run failed in the exit dialog test, which did not wait for the dialog. The test was fixed, and then the six CI checks passed. Locally, 275 unit tests and 32 end-to-end tests passed.
- Safari, Firefox, and screen readers were not tested. SU-E02-T02 covers them.
