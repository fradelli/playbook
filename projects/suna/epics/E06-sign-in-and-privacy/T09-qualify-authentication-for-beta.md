---
id: SU-E06-T09
epic: SU-E06
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E06-T02, SU-E06-T03, SU-E06-T04, SU-E06-T08]
external: [Owner authorizes the password rollout]
---

# Qualify the three sign-in methods for the Beta

## Objective

The Suna team can validate Google, magic link, and password together, then enable password for the closed Beta with an exercised rollback.

## Inputs

- `fradelli/playbook: docs/decisions/suna-password-authentication.md` — rollout gates and session treatment on disablement, delivered by SU-E06-T05.
- `docs/operations/auth-providers.md` — provider credentials, sender DNS, and origins, delivered by SU-E06-T03.
- `docs/operations/preview.md` — preview host and environment, delivered by SU-E04-T07.
- `docs/authentication.md` — password routes, sessions, limits, and flags.
- `fradelli/nextjs-suna-app: e2e/auth-happy-path.spec.ts` and `e2e/fixtures/auth.fixture.ts` — browser smoke inputs extended by SU-E06-T02 and SU-E06-T08.

## Deliverables

- `docs/operations/password-sign-in.md` with the API and web flag sequence, preview smoke matrix, telemetry and threshold table, incident steps, and rollback.
- Preview evidence for all three methods with the flags on and off, plus sanitized activation evidence if the owner authorizes Beta activation after preview.

## Subtasks

- [ ] Deploy the additive schema and clients with both flags off. Check that Google and magic link work, password endpoints refuse requests, and password controls and callbacks are unavailable.
- [ ] Enable the server flag and then the web flag in preview for invited test accounts. Verify the two flags use the documented host configuration and can be disabled independently.
- [ ] Sign in by all three methods for one invited address and compare the account and contexts. Check Google cancellation, magic-link success and reuse, password setup and reset, and refusal after invitation revocation.
- [ ] Exercise the real mailbox for setup and recovery. Check sender authentication, canonical callback URL, one-use completion, and expiry. Check browser refresh and sign-out with the actual deployed origins.
- [ ] Observe aggregated success, failure, throttling, email delivery, password verification duration, and revoke events. Test alerts against approved preview thresholds. Exclude personal data and secrets from all evidence.
- [ ] Rehearse rollback. Disable the API flag to stop password writes and login, then disable the web flag to remove entry points. Check the approved treatment of existing sessions and leave the additive schema in place.
- [ ] Record preview results, rollout owner, approval, flag state, and rollback trigger before enabling password on the Suna domain. Confirm that the published privacy notice covers the approved behavior.

## Validation

- Record the preview matrix against the deployed C# API and web app, using synthetic invited and denied accounts. Include Chromium and WebKit to verify the cookie and renewal behavior.
- Run the flag-off and flag-on browser checks and repeat the preview smoke after rollback. Simulate a delivery error and throttling to verify alerts and user-visible outcomes.
- Inspect the runbook and evidence for the configured environments, exact flags, tested rollback order, and absence of secret values or personal data.

## Acceptance criteria

- [ ] Preview evidence proves one invited account can sign in by all three methods, reaches the same contexts, and follows the same refresh and sign-out behavior.
- [ ] Preview proves that setup and reset email are delivered, a revoked invitation blocks all methods, and reset revokes old sessions.
- [ ] Rehearsed rollback removes password routes and controls while Google and magic link remain available, with the approved treatment of existing password sessions.
- [ ] Password activation on the Suna domain has recorded owner approval after the preview, privacy, and monitoring checks pass.

## Result

Not started.
