---
id: KZ-E15-T03
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T02]
---

# Implement accounts and sessions

## Objective

Create, check, extend, and revoke account sessions in the C# API.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — sections "Data ownership" and "Session".
- `fradelli/dotnet-suna-api: docs/authentication.md` — session creation, expiry, and revocation. Kaizen does not use its access and refresh tokens.
- `fradelli/dotnet-suna-api: src/Suna.Application/Auth/SessionOpener.cs` — shared session issuance.
- `fradelli/dotnet-suna-api: tests/Suna.IntegrationTests/SessionTests.cs` — expiry, revocation, and sign-out cases.

## Deliverables

- An additive EF Core migration for accounts, provider identities, and sessions in the `auth` schema.
- `POST /auth/sign-out`, `POST /auth/sign-out-all`, and `GET /auth/me`.
- An API-owned session verifier and one session issuance use case for Google, magic link, and password.
- `docs/authentication.md` and a redacted event for the sign-out of every session.

## Subtasks

- [ ] Create the tables and migration. Use stable account IDs and unique normalized verified email and provider subject bindings. Keep account data independent of workspace tables.
- [ ] Create a random opaque token at each sign-in, and store only its SHA-256 hash.
- [ ] Apply the 30-day idle and 90-day total limits. Extend the idle limit when the session is checked, writing at most once every 24 hours.
- [ ] Recheck account and session state inside the write transaction. Reject blocked accounts and ensure concurrent revocation wins over a stale login or idle extension.
- [ ] Apply the approved cookie and request-origin contract. Provide the session check that the Next.js reader calls, `GET /auth/me`.
- [ ] Add the endpoints, their limits, and their OpenAPI.
- [ ] Adapt the Suna tests to Kaizen's lifetimes and prove the revoked-session result through the same contract the web app consumes.

## Validation

- Integration tests on PostgreSQL cover both expirations, revocation, blocked accounts, two simultaneous checks, and an idle extension racing with revocation.
- A test inspects the logs and finds no session token or cookie.
- The checks of KZ-E15-T02 pass.

## Acceptance criteria

- [ ] A session ends after 30 days without use, and 90 days after sign-in even with use.
- [ ] Two simultaneous checks of one session both succeed, and write the idle extension at most once in 24 hours.
- [ ] A revoked session stays revoked when a check races with the revocation.
- [ ] Pages and actions can verify a session through the API, and stale credentials fail after revocation.
- [ ] The database stores no raw session token.

## Out of scope

- Sign-in methods: [KZ-E15-T04](T04-implement-sign-in-methods.md) and [KZ-E15-T10](T10-add-password-enrollment-and-sign-in.md).

## Result

Not started.
