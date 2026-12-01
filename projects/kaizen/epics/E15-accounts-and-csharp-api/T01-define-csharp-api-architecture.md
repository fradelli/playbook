---
id: KZ-E15-T01
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Define the C# API architecture

## Objective

Approve one architecture for the Kaizen C# API and its sign-in, starting from the owner's prior architecture.

## Context

- The owner sent the prior architecture on 2026-12-01: C# backends in private repositories. A read-only review produced the table in `Inputs`.
- None of them accesses a database or manages accounts and sessions. Persistence and migrations have no reference there.
- Those repositories are private. The decision document describes patterns and copies no code, name, or address from them.
- `docs/architecture/TARGET-ARCHITECTURE.md` rejects a separate backend, an internal REST API, and authentication.
- Suna keeps the access token in browser memory. Kaizen pages and Server Actions run on the server and cannot read it there.
- Suna prevents duplicate renewals only inside one tab. Two tabs that renew together can revoke the session as a reused token.

## Decisions

- 2026-11-30, owner: the prior architecture is the starting point.
- 2026-11-30, owner: one C# API with authentication as its first module.
- 2026-12-01, owner: one deployable API, with no separate backend for frontend and no microservices.
- 2026-12-01, owner: the direction of the table in `Inputs` is approved as the proposal to detail. The final architecture still needs approval.

## Inputs

- The prior architecture, reviewed on 2026-12-01:

  | Topic | Prior architecture | Proposal for Kaizen |
  | --- | --- | --- |
  | Request flow | Thin controller, command, validator, handler | Keep |
  | Code organization | One folder per use case; interfaces in the domain, implementations in the infrastructure | Keep, grouped by module |
  | Quality tools | Central package versions, CSharpier, Git hooks, xUnit, HTTP tests | Keep |
  | Endpoint documents | One page per endpoint with test scenarios | Reduce to OpenAPI and the main decisions |
  | Base framework | Packages that are not public | Replace with ASP.NET Core |
  | Mediator and mapper | Library for each | Remove: direct handlers and manual mapping |
  | Dependency injection | Third-party container with static access | Replace with the ASP.NET Core container |
  | Configuration | Static settings object | Replace with typed options validated at startup |
  | Domain | Depends on web, OpenAPI, and token packages | Isolate from them |
  | Errors | Exceptions that carry an HTTP status | Replace with typed results and `ProblemDetails` |
  | Authorization | Custom filter | Replace with ASP.NET Core authorization, required by default |
  | Persistence | None | Define |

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

- [ ] Confirm each row of the prior architecture as kept, changed, or removed, with the reason.
- [ ] Decide the repository name, .NET version, data access, and format check. Proposal: `fradelli/dotnet-kaizen-api`, .NET 10, ASP.NET Core, EF Core, and CSharpier.
- [ ] Decide the projects and their dependencies. Proposal: `Api` (endpoints, sessions, errors, OpenAPI), `Domain` (rules and use cases by module), and `Infrastructure` (EF Core, email, Google), with `Domain` depending on neither of the others.
- [ ] Decide the module boundaries and transactions across modules. Proposal: `Accounts`, `Nutrition`, `Schedule`, and `Workouts` in one database, each the owner of its tables, with the same model for reads and writes.
- [ ] Decide the tests. Proposal: unit tests for rules, and HTTP tests on a real PostgreSQL.
- [ ] Check the license of every proposed package.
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
- [ ] The document marks every row of the prior architecture as kept, changed, or removed.
- [ ] The document states which project and module may depend on which.
- [ ] The document names one owner for each database schema and for each session cookie.
- [ ] `docs/architecture/TARGET-ARCHITECTURE.md` no longer rejects the approved backend or authentication.

## Out of scope

- Application code.
- The order in which workouts, the schedule, and nutrition move: KZ-E16-T01.

## Result

Not started.
