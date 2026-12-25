---
id: SU-E06-T02
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E06-T01]
---

# Test sign-in and the expired session end to end

## Objective

Browser tests prove Google sign-in, magic links, and the shared session lifecycle against the C# API contract.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-006, SU-BR-007, SU-BR-010, and SU-BR-065 through SU-BR-070.
- `docs/frontend/sandicts-expired-session-experience.md` — expected states.
- `e2e/auth-happy-path.spec.ts` and `e2e/fixtures/auth.fixture.ts` — tests to extend.

## Deliverables

- `e2e/google-sign-in.spec.ts`, `e2e/magic-link.spec.ts`, and `e2e/expired-session.spec.ts`.
- The browser fixtures that model the C# auth contract and keep provider credentials out of CI.

## Subtasks

- [ ] Cover a valid, used, expired, and replaced link.
- [ ] Check that an HTTP GET of the callback page without executing JavaScript leaves the link available. The browser callback consumes it through POST.
- [ ] Stub Google in browser tests. Cover success, cancellation, provider failure, and a refused credential with a retry path.
- [ ] Cover refresh after reload, sign-out, and an invitation revoked after sign-in.
- [ ] Cover a session that ends on a page with unsaved changes and in two tabs.

## Validation

- `npm run test:e2e` passes three times in a row with deterministic provider fixtures.
- The live provider and cookie smoke checks run in [SU-E06-T03](T03-configure-auth-providers.md).

## Acceptance criteria

- [ ] The link tests prove that a raw GET leaves the link usable and cover the four link states in the browser.
- [ ] The Google tests prove that a valid credential opens a protected destination and failures give a retry path.
- [ ] Reload renews a valid session, and a revoked invitation or sign-out returns the person to sign-in.
- [ ] A test proves that an ended session tells the person that unsaved changes were lost.

## Result

Not started.
