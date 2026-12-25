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

- 2026-12-20, owner: a VPS hosts Suna, with Docker, automatic HTTPS, and DNS on Cloudflare. [SU-E03](../../projects/suna/epics/E03-domain-and-hosting/README.md) holds this decision and the frontend move.
- 2026-12-22, owner: the preview runs on Render with Docker, with Neon for PostgreSQL, and the frontend stays on Vercel. Replaced for the API and the frontend on 2026-12-25; the database part is open again.
- 2026-12-25, owner: the VPS is bought and its configuration is not finished. Everything moves to it, so it hosts the API in preview and production.
- Unknown: whether the preview and production databases stay on Neon or move to the VPS. The owner decides before [SU-E04-T07](../../projects/suna/epics/E04-csharp-api/T07-deploy-api-preview.md) starts for the preview, and in [SU-E15-T01](../../projects/suna/epics/E15-launch-hardening/T01-plan-launch-hardening.md) for production.

## Business rules

The [Suna business rules](../../projects/suna/business-rules/README.md) do not depend on the stack and win over the NestJS behavior. The closed Beta accepts only invited emails ([SU-BR-006](../../projects/suna/business-rules/accounts-and-access.md#su-br-006)).
