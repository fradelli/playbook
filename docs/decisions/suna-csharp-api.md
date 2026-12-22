# Suna C# API

Why and how a C# API replaces the Suna NestJS API. For anyone who plans or builds a Suna task.

## Decision

- 2026-12-15, owner: the whole Suna backend moves to C#. `fradelli/dotnet-suna-api` replaces `fradelli/nestjs-suna-api`.
- 2026-12-22, owner: the repository name, the stack, the preview hosting, and the replacement plan below are approved.
- The NestJS API gets no new behavior. It receives only a fix that blocks current frontend work, and it stays the reference for behavior and tests until [SU-E04-T09](../../projects/suna/epics/E04-csharp-api/T09-retire-nestjs-api.md).
- The replacement happens during development. The two APIs never serve one environment together, share no database, and move no account, session, or data.
- The frontend changes API in one pull request, [SU-E04-T08](../../projects/suna/epics/E04-csharp-api/T08-move-frontend-to-api.md).

## Stack

| Topic | Choice |
| --- | --- |
| Runtime | .NET 10 LTS, ASP.NET Core controllers |
| Data | PostgreSQL, EF Core 10 with Npgsql, one `DbContext`, migrations applied by a deploy step and never at startup |
| Shape | Modular monolith: `Suna.Domain`, `Suna.Application`, `Suna.Infrastructure`, `Suna.Api` |
| Left out | MediatR, a generic repository, automatic mapping, and a backend for frontend |
| Sign-in | Google and magic link, a short access token, and a rotating refresh cookie |
| Contract | OpenAPI generated from the code; the TypeScript client is generated from it |
| Errors | Problem Details with `code` and `requestId` |
| Tests | xUnit, `WebApplicationFactory`, and Testcontainers; Playwright in the frontend |

## Hosting

- Preview: Render with Docker, and Neon for PostgreSQL. The frontend stays on [Vercel](frontend-deployment-target.md).
- Production: not decided. [SU-E15-T01](../../projects/suna/epics/E15-launch-hardening/T01-plan-launch-hardening.md) brings the decision to the owner.

## Business rules

The [Suna business rules](../../projects/suna/business-rules/README.md) do not depend on the stack and win over the NestJS behavior. The closed Beta accepts only invited emails ([SU-BR-006](../../projects/suna/business-rules/accounts-and-access.md#su-br-006)).
