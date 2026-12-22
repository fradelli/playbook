---
id: SU-E05-T03
epic: SU-E05
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E05-T02]
---

# Build the player profile edit screen

## Objective

A player changes their name, main sport, and level.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/player-profile.md` — SU-BR-013, SU-BR-015, SU-BR-018, and SU-BR-075.
- `src/app/(player)/app/profile/page.tsx` — the current page.
- `docs/frontend/sandicts-mvp-screens-spec.md` — the profile screen.
- The onboarding feature of SU-E05-T02 — form and selectors to reuse.

## Deliverables

- The edit form on `/app/profile`.
- An end-to-end test of the edit.

## Subtasks

- [ ] Show the owner the screen in the running app before finishing.
- [ ] Build the form with the onboarding selectors.
- [ ] Add the end-to-end test.

## Validation

- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- `npm run test:e2e` covers a saved change and a refused change.

## Acceptance criteria

- [ ] A saved change is visible after a reload.
- [ ] A change back to an earlier sport shows its saved level.
- [ ] Leaving with unsaved changes asks for confirmation.

## Result

Not started.
