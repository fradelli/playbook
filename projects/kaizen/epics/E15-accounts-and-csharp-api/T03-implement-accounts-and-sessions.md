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
- `fradelli/nestjs-suna-api: prisma/models/auth.prisma` — tables to reuse.
- `fradelli/nestjs-suna-api: src/modules/auth/application/services/tokens/` — token rules and tests.
- `fradelli/nestjs-suna-api: src/modules/auth/application/use-cases/` — folders `create-auth-session`, `refresh-auth-session`, `get-current-auth-session`, `sign-out`, and `sign-out-all`, with their tests.
- `fradelli/nestjs-suna-api: src/modules/auth/application/errors/auth-errors.ts` — error codes to reuse.
- `fradelli/nestjs-suna-api: src/modules/auth/presentation/http/shared/auth-http-rate-limit.constants.ts` — limits to reuse.

## Deliverables

- Tables and migration for accounts, external identities, invitations, sessions, refresh tokens, and magic link challenges.
- `POST /auth/refresh`, `POST /auth/sign-out`, `POST /auth/sign-out-all`, and `GET /auth/me`.
- Signed access tokens and the public key that verifies them.
- Security events for renewal reuse and sign-out of every session.

## Subtasks

- [ ] Create the tables and the migration.
- [ ] Store refresh tokens only as hashes, and rotate them in one transaction.
- [ ] Apply the renewal tolerance, and revoke the family when a token is reused after it.
- [ ] Apply idle and absolute expiration.
- [ ] Reject blocked and disabled accounts.
- [ ] Add key rotation to the token signing.
- [ ] Add the endpoints, their limits, and their OpenAPI.
- [ ] Port the Suna tests of these use cases.

## Validation

- Integration tests on PostgreSQL cover expiration, revocation, reuse, blocked accounts, and two simultaneous renewals.
- A test inspects the logs and finds no access token, refresh token, or cookie.
- The checks of KZ-E15-T02 pass.

## Acceptance criteria

- [ ] Two renewals of the same token inside the tolerance keep the session active.
- [ ] A token reused after the tolerance revokes every token of its family.
- [ ] A revoked session cannot renew.
- [ ] A token signed with the previous key is accepted until it expires.
- [ ] The database stores no raw refresh token.

## Out of scope

- Magic link and Google sign-in: KZ-E15-T04.

## Result

Not started.
