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

- [ ] Align home, sign-in, and the magic link page.
- [ ] Align the profile onboarding.
- [ ] Align the player and Organization areas.
- [ ] Use the action tones of the design system.

## Validation

- The lint, type, test, build, and end-to-end commands of `package.json` pass.
- Browser at 1280, 390, and 320 px, beside a Kaizen screen of the same kind.

## Acceptance criteria

- [ ] No screen has a type size, control size, or action color that differs from the Kaizen pattern of the same kind.
- [ ] The owner approved the screenshots.

## Out of scope

- New product behavior.
- The code layers, which belong to the frontend foundation.

## Result

Not started.
