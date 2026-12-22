---
id: SU-E05-T02
epic: SU-E05
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E04-T08, SU-E05-T01]
---

# Build the player profile onboarding

## Objective

A person without a complete profile completes it before using the Player area.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/player-profile.md` — SU-BR-013 to SU-BR-018 and SU-BR-073 to SU-BR-075.
- `docs/frontend/prototypes/player-profile-onboarding/README.md` — approved behavior and copy.
- `docs/frontend/prototypes/player-profile-selectors/README.md` — sport and level selectors.
- `src/features/prototypes/player-profile-onboarding/` — the prototype to replace.
- `src/app/(player)/app/` — the area to protect.

## Expected behavior

- The name comes suggested from the account.
- Sport and level are required; the level list follows the sport.
- A failed save shows the error next to its field.

## Deliverables

- The onboarding feature at `/app/onboarding`, built with `@fradelli/ui` and the generated client.
- The profile check of the Player area.
- An end-to-end test of the onboarding.
- The prototype route removed.

## Subtasks

- [ ] Regenerate the client.
- [ ] Build the screen, with field and rule errors from the API.
- [ ] Add the profile check.
- [ ] Add the end-to-end test and remove the prototype.

## Validation

- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- `npm run test:e2e` covers a new player, a returning player, and an API error.
- No horizontal scroll at 390 and 320 px.

## Acceptance criteria

- [ ] An incomplete profile opened at any Player address leads to the onboarding, then back to that address.
- [ ] Nothing is saved before the player continues.
- [ ] A lost connection keeps the typed values and offers a retry.

## Result

Not started.
