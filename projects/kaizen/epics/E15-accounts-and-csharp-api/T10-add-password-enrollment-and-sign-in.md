---
id: KZ-E15-T10
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T04]
---

# Add password enrollment and sign-in

## Objective

People can verify their mailbox, set a password, and sign in to the same Kaizen account used by Google and magic link.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — verified-email policy, password rules, and signup controls.
- `docs/authentication.md` and `openapi/kaizen-api.json` — current provider, sign-in, and session contracts from KZ-E15-T03 and KZ-E15-T04.
- `fradelli/playbook: projects/suna/epics/E06-sign-in-and-privacy/T06-add-password-enrollment-and-sign-in.md` — reference plan for credential storage and concurrency.

## Deliverables

- An additive EF Core migration for one credential per account, a credential version, and purpose-bound password challenges.
- Setup request, setup confirmation, and sign-in POST operations with stable Problem Details and updated `openapi/kaizen-api.json`.
- A configured adaptive password hasher, signup and password flags, localized setup mail, and integration tests.

## Subtasks

- [ ] Return the same acknowledgement for well-formed setup requests. Send a short-lived one-use link to eligible mailboxes through the approved provider and trusted Kaizen origin. Store its digest and require POST confirmation.
- [ ] Consume the challenge and create or attach the credential in one transaction. Apply the approved fresh-proof policy for existing accounts. Recheck signup eligibility and account state before writing.
- [ ] Use the approved adaptive hasher, password policy, and blocklist. Keep a versioned hash and rehash on successful login without replacing a newer credential.
- [ ] Return one neutral invalid-credentials result for wrong passwords, unknown addresses, missing credentials, and disabled accounts. Apply equivalent verification work when a stored credential is absent.
- [ ] Reuse the shared session use case and sign-in limits. Apply per-address and per-email throttling without blocking other sign-in methods. Keep credentials and challenges out of telemetry.
- [ ] Guard password write and sign-in routes with the password feature switch. The separate signup switch also applies when password setup would create an account.

## Validation

- Run `dotnet test --solution Kaizen.slnx` against PostgreSQL with local mail capture. Cover signup, existing accounts, refusal cases, retry, expiry, cross-purpose token rejection, and both switches.
- Race password setup against Google and magic-link signup and against another setup confirmation. Check that a single account and credential persist.
- Compare the session cookies, expiry, refresh and sign-out behavior across methods. Verify the updated OpenAPI contract and benchmark the approved password settings on the target host.

## Acceptance criteria

- [ ] With signup enabled, valid mailbox proof can create one new password account. A verified existing account can add a password through the approved linking flow.
- [ ] A stale, invalid, or reused challenge cannot establish or overwrite a credential.
- [ ] Password login returns the shared session and the same stable account ID as Google or a magic link.
- [ ] Password requests reveal no account or credential presence and obey the configured limits.
- [ ] With the password switch off, Google and magic link can still sign in.

## Result

Not started.
