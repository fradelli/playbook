---
id: SU-E16-T04
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [PB-E02-T02, SU-E02-T05, SU-E16-T03]
---

# Reorganize the auth feature in layers

## Objective

The auth feature follows the `domain`, `application`, `data`, and `ui` layers of the separate API profile, with the same behavior.

## Context

- Auth is the only feature that calls the API, so it proves the layers that the other features copy.
- `magic-link-sign-in.tsx` and `magic-link-callback-screen.tsx` import the generated client, which the current documents already forbid.
- Shared components such as `account-menu.tsx` import from auth.

## Inputs

- `fradelli/playbook: standards/profiles/next-plus-api.md` — layer rules, delivered by PB-E02-T02.
- `fradelli/playbook: standards/frontend/react-hook-form.md` — form rules.
- `src/features/auth/`, `src/lib/auth/`, `src/lib/api/runtime/`, and `src/components/shared/` — the code to move and the imports to correct.
- `e2e/auth-happy-path.spec.ts` — behavior to keep.
- `docs/frontend/sandicts-react-component-structure.md` and `sandicts-frontend-tech-decisions.md` in the same folder — documents that describe the current layout.

## Deliverables

- `src/features/auth/` with the four layers. Only `data` imports the generated client.
- The architecture documents in Inputs with the new layout, using auth as the example.
- `scripts/structure-baseline.json` without auth files.

## Subtasks

- [ ] List each auth file with its destination layer.
- [ ] Move the code in steps that keep the tests passing.
- [ ] Remove the imports from shared components to auth internals.
- [ ] Update the documents.

## Validation

- The lint, type, test, build, structure, message, and end-to-end commands of `package.json` pass.
- Headless Chromium shows magic link, Google, an expired session, and sign-out with the same screens as before.

## Acceptance criteria

- [ ] No file outside a `data` folder of `src/features/auth/` imports `src/lib/api/generated/`.
- [ ] The baseline lists no file of `src/features/auth/`.
- [ ] The existing auth end-to-end tests pass without a changed expectation.

## Out of scope

- The change of API and of error format, which SU-E04-T08 makes in the new `data` layer.

## Result

Not started.
