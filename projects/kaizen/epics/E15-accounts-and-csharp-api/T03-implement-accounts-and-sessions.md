---
id: KZ-E15-T03
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T02]
---

# Implement accounts and sessions

## Objective

Create, renew, inspect, and revoke account sessions in the C# API.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — tokens, cookies, and renewal tolerance.
- `fradelli/dotnet-suna-api: docs/authentication.md` — session creation, renewal, expiry, and revocation.
- `fradelli/dotnet-suna-api: src/Suna.Application/Auth/SessionOpener.cs` and `RefreshSession.cs` in the same folder — shared issuance and renewal transaction.
- `fradelli/dotnet-suna-api: tests/Suna.IntegrationTests/SessionTests.cs` — refresh rotation, replays, and sign-out cases.

## Deliverables

- An additive EF Core migration for accounts, provider identities, sessions, and refresh tokens in the Auth schema.
- `POST /auth/refresh`, `POST /auth/sign-out`, `POST /auth/sign-out-all`, and `GET /auth/me`.
- An API-owned session verifier and one session issuance use case for Google, magic link, and password.
- `docs/authentication.md` and redacted events for renewal reuse and sign-out of every session.

## Subtasks

- [ ] Create the tables and migration. Use stable account IDs and unique normalized verified email and provider subject bindings. Keep account data independent of workspace tables.
- [ ] Store refresh tokens only as hashes, and rotate them in one transaction.
- [ ] Apply the renewal tolerance, and revoke the family when a token is reused after it.
- [ ] Apply idle and absolute expiration.
- [ ] Recheck account and session state inside the write transaction. Reject blocked accounts and ensure concurrent revocation wins over a stale login or renewal.
- [ ] Apply the approved cookie and request-origin contract. Use the approved token and key lifecycle and provide a server-side session check for the Next.js adapter.
- [ ] Add the endpoints, their limits, and their OpenAPI.
- [ ] Adapt the Suna tests to Kaizen's lifetimes and prove the revoked-session result through the same contract the web app consumes.

## Validation

- Integration tests on PostgreSQL cover expiration, revocation, reuse, blocked accounts, two simultaneous renewals, and renewal racing with revocation.
- A test inspects the logs and finds no access token, refresh token, or cookie.
- The checks of KZ-E15-T02 pass.

## Acceptance criteria

- [ ] Two renewals of the same token inside the tolerance keep the session active.
- [ ] A token reused after the tolerance revokes every token of its family.
- [ ] A revoked session cannot renew.
- [ ] Pages and actions can verify a session through the API, and stale credentials fail after revocation.
- [ ] The database stores no raw refresh token.

## Out of scope

- Sign-in methods: [KZ-E15-T04](T04-implement-sign-in-methods.md) and [KZ-E15-T10](T10-add-password-enrollment-and-sign-in.md).

## Result

Not started.
