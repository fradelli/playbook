---
id: SU-E06-T02
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E06-T01]
---

# Test sign-in and the expired session end to end

## Objective

Browser tests prove the magic link and the expired session.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-007, SU-BR-065, and SU-BR-069.
- `docs/frontend/sandicts-expired-session-experience.md` — expected states.
- `e2e/auth-happy-path.spec.ts` and `e2e/fixtures/auth.fixture.ts` — tests to extend.

## Deliverables

- `e2e/magic-link.spec.ts` and `e2e/expired-session.spec.ts`.

## Subtasks

- [ ] Cover a valid, used, expired, and replaced link.
- [ ] Cover a session that ends on a page with unsaved changes and in two tabs.

## Validation

- `npm run test:e2e` passes three times in a row.

## Acceptance criteria

- [ ] Each link state has a test.
- [ ] A test proves that an ended session tells the person that unsaved changes were lost.

## Result

Not started.
