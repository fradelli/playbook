---
id: SU-E04-T03
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T02]
---

# Sign in with a magic link and keep sessions

## Objective

An invited person signs in with a magic link, and the API creates, renews, and revokes their session.

## Decisions

- 2026-12-21, owner: SU-BR-006 keeps the closed Beta to invited emails. It replaces the open sign-up of the earlier architecture review.
- 2026-12-24, owner: a failed email delivery gives the same answer to every email. The NestJS API answers 503 only to invited emails, which reveals the invitation.

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved stack, replacement rules, and hosting.
- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-001, SU-BR-004, SU-BR-006 to SU-BR-008, SU-BR-010, SU-BR-065, and SU-BR-071.
- `fradelli/nestjs-suna-api: src/modules/auth/`, `src/scripts/manage-beta-testers.ts`, and `prisma/models/auth.prisma` — behavior and test reference.
- `fradelli/nestjs-suna-api: docs/ai/operations/beta-tester-access.md` — how testers are invited.
- `fradelli/nextjs-suna-app: src/lib/api/runtime/sandicts-api-auth.ts` — how the client renews a session.

## Deliverables

- `POST /auth/magic-link/request`, `POST /auth/magic-link/consume`, `GET /auth/me`, `POST /auth/refresh`, `POST /auth/sign-out`, and `POST /auth/sign-out-all`.
- The account, session, refresh token, and magic link tables, with only hashes of tokens stored.
- An email sender behind a port, with a local inbox for development.
- Rate limits per operation, and the list of invited emails.
- A command that invites, revokes, finds, and deletes the data of a Beta tester, as SU-BR-006 and SU-BR-071 need.
- `docs/authentication.md` with the cookie, token, and rotation parameters.

## Subtasks

- [ ] Ask the owner what two renewals at the same time return: NestJS revokes the session, which can sign out a person with two tabs open.
- [ ] Record the session and cookie parameters.
- [ ] Add the tables and the use cases.
- [ ] Add the endpoints, the rate limits, and the invitation check.
- [ ] Port each NestJS authentication test case, or record why it changes.

## Validation

- Integration tests cover an expired, a used, and a replaced link, a reused refresh token, two renewals at the same time, and an email that is not invited.
- A log search after the test run finds no token, cookie, or email address.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [ ] A magic link works once and for 15 minutes.
- [ ] An email that is not invited gets the same answer as an invited one and receives no link, also when the email delivery fails.
- [ ] A reused refresh token revokes its session.
- [ ] A session ends after 14 idle days or 30 days in total.

## Out of scope

- Moving NestJS accounts or sessions.
- Google sign-in.

## Result

Not started.
