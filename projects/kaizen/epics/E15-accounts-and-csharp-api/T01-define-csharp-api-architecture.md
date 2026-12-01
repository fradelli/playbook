---
id: KZ-E15-T01
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
external: [Owner sends the prior C# API architecture]
---

# Define the C# API architecture

## Objective

Approve one architecture for the Kaizen C# API and its sign-in, starting from the owner's prior architecture.

## Context

- The owner already has a prior architecture for the API. Unknown: where it is recorded and what it decides.
- `docs/architecture/TARGET-ARCHITECTURE.md` rejects a separate backend, an internal REST API, and authentication.
- Suna keeps the access token in browser memory. Kaizen pages and Server Actions run on the server and cannot read it there.
- Suna prevents duplicate renewals only inside one tab. Two tabs that renew together can revoke the session as a reused token.

## Decisions

- 2026-11-30, owner: the prior architecture is the starting point.
- 2026-11-30, owner: one C# API with authentication as its first module.

## Inputs

- The prior architecture, from the external condition.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Forma do sistema", "Next.js", "Segurança", and "Alternativas rejeitadas no P0".
- `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — section "Preparação para autenticação futura".
- `docs/decisions/PRIVACY-AND-OPERATIONS.md` — section "Classificação do acesso".
- `docs/decisions/DATABASE-AND-ORM.md` — Neon and Prisma decisions.
- `fradelli/nestjs-suna-api: docs/ai/architecture/authentication-session-pattern.md` — sign-in and session rules to reuse.
- `fradelli/nestjs-suna-api: openapi/suna-api.json` — the `/auth` contract to reuse.

## Deliverables

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`, approved by the owner.
- `docs/architecture/TARGET-ARCHITECTURE.md` with the new system shape.

## Subtasks

- [ ] List each choice of the prior architecture as kept or changed, with the reason.
- [ ] Decide the repository name, .NET version, layers, data access, and tests. Proposal: `fradelli/dotnet-kaizen-api`, .NET 10, ASP.NET Core, and EF Core.
- [ ] Decide database ownership. Proposal: the API owns an `auth` schema in the Kaizen PostgreSQL, Prisma keeps its schema, and each table has one writer.
- [ ] Decide where the browser keeps the session. Proposal: `HttpOnly` cookies on the Kaizen domain, with Next.js forwarding `/auth/*` to the API.
- [ ] Decide how Next.js verifies access tokens, and for how long a revoked session may still be accepted. Proposal: the API signs with a private key and Next.js verifies with the public key, for up to 15 minutes.
- [ ] Decide how simultaneous renewals keep the session. Proposal: a short tolerance after each rotation.
- [ ] Decide the sign-in methods, which pages stay public, and how a new account gets a workspace.
- [ ] Compare API hosting options by cost and cold start.
- [ ] Update `docs/architecture/TARGET-ARCHITECTURE.md`.

## Validation

- Inspect the decision document: every "Decide" subtask has one answer and a reason.
- The documentation checks of the Kaizen CI pass.

## Acceptance criteria

- [ ] The owner approved `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`.
- [ ] The document marks every choice of the prior architecture as kept or changed.
- [ ] The document names one owner for each database schema and for each session cookie.
- [ ] `docs/architecture/TARGET-ARCHITECTURE.md` no longer rejects the approved backend or authentication.

## Out of scope

- Application code.
- The order in which workouts, the schedule, and nutrition move: KZ-E16-T01.

## Result

Not started.
