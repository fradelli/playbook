---
id: SU-E06-T06
epic: SU-E06
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T04, SU-E06-T05]
---

# Add password enrollment and sign-in to the API

## Objective

An invited person proves ownership of their email, sets a password on their Suna account, and signs in with the shared session contract.

## Inputs

- `fradelli/playbook: docs/decisions/suna-password-authentication.md` — approved policy and API constraints, delivered by SU-E06-T05.
- `docs/authentication.md` — operations, invitation handling, sessions, and email.
- `src/Suna.Application/Auth/SessionOpener.cs` and `src/Suna.Domain/Auth/EmailNormalizer.cs` — shared session creation and email identity.
- `src/Suna.Api/Controllers/AuthController.cs` and `src/Suna.Api/Contracts/AuthContracts.cs` — HTTP and OpenAPI conventions.
- `tests/Suna.IntegrationTests/MagicLinkTests.cs`, `tests/Suna.IntegrationTests/GoogleSignInTests.cs`, and `tests/Suna.IntegrationTests/SessionTests.cs` — existing method and session coverage.

## Deliverables

- An additive EF Core migration for one password credential per account and purpose-bound password challenges.
- Password setup request, setup confirmation, and sign-in operations under `/auth/password/` with typed contracts, documented errors, and an updated `openapi/suna-api.json`.
- Password integration tests, authentication documentation, and server configuration with password endpoints disabled by default.

## Subtasks

- [ ] Define setup request, setup confirmation, and sign-in POST operations in OpenAPI. Define allowed origins, cookie and CSRF controls, cache controls, and stable Problem Details codes. Use an accepted response for any well-formed setup request and one neutral invalid-credentials result for refused login.
- [ ] Send setup email through the existing transactional email configuration after invitation and account-state checks. Use a fixed Suna origin and a short-lived one-use token stored only as a digest. Make GET render confirmation without changing account state.
- [ ] In one transaction, validate and consume the challenge, recheck invitation and account state, and create or attach one credential. Reuse the normalized email key and database uniqueness guarantees when password setup races with Google or magic-link account creation.
- [ ] Store only a versioned password hash from the approved adaptive hasher. Follow the approved policy, verify an equivalent dummy hash on the missing-credential path, and rehash conditionally so an in-flight rehash cannot replace a newer credential.
- [ ] Open a session through `SessionOpener` with a password source. Recheck credential version and account and invitation state when creating the session so an intervening revocation or credential change wins.
- [ ] Apply server-side throttling by the approved email and address dimensions, with storage that works for the target instance count. Keep the response neutral and isolate password buckets from Google and magic link.
- [ ] Check that invitation revocation invalidates pending password setup. Include new data in Beta locate and delete and keep identifiers, secrets, and email addresses out of auth telemetry.

## Validation

- Run `dotnet test --solution Suna.slnx` with PostgreSQL integration tests. Cover migration from an existing database, verification, duplicates, retries, missing credentials, suspended accounts, revoked invitations, and feature-off behavior.
- Exercise simultaneous account creation by different methods and simultaneous completion of one challenge. Inspect persisted accounts, credentials, and sessions.
- Benchmark the approved hasher on the target host and exercise the per-email and per-address limits with the intended instance count.
- Regenerate OpenAPI and check that Google, magic link, refresh, and sign-out contracts retain their behavior.

## Acceptance criteria

- [ ] An invited address can establish one password after proving mailbox ownership and then reach the same account and contexts with Google, magic link, and password.
- [ ] Duplicate, expired, or superseded setup challenges cannot add or overwrite a credential, and a revoked invitation prevents setup and sign-in.
- [ ] Invalid sign-in and setup requests expose no account, invitation, or password-presence signal beyond documented input validation and throttling.
- [ ] Password sign-in issues the existing session response and refresh cookie, with the same expiry, renewal, and revocation rules.
- [ ] Existing accounts and sessions remain valid after migration, and disabling the method prevents password writes and sessions while Google and magic link continue to work.

## Result

Not started.
