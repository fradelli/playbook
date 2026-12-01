---
id: KZ-E15-T02
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T01]
external: [Owner creates the API repository]
---

# Create the C# API repository

## Objective

Deliver an API that builds, tests, and runs locally with the approved layers and no product rule.

## Context

- `fradelli/dotnet-kaizen-api` is a proposed name. KZ-E15-T01 confirms it before the owner creates the repository.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — approved architecture.
- `fradelli/playbook: standards/general/playbook-integration.md` — section each project repository copies.
- `fradelli/playbook: standards/general/branches-and-releases.md` — branches and environments.
- `fradelli/nestjs-suna-api: src/infra/http/errors/http-error-contract.ts` — error contract to reuse.
- `fradelli/nestjs-suna-api: src/infra/health/health.controller.ts` — health endpoints to reuse.

## Deliverables

- The solution with the approved layers, a pinned SDK in `global.json`, and locked NuGet dependencies.
- Validated configuration, structured logs without secrets, the error contract, and health endpoints.
- A local PostgreSQL and the first migration of the API schema.
- A versioned OpenAPI file.
- A CI workflow, a pull request template, `AGENTS.md`, and `CLAUDE.md`.

## Subtasks

- [ ] Create the solution and the layers.
- [ ] Validate the configuration at startup.
- [ ] Add logs, errors, and health endpoints.
- [ ] Add the database and the first migration.
- [ ] Generate the OpenAPI file.
- [ ] Add CI with format, build, unit tests, integration tests, migration check, OpenAPI check, dependency audit, and task ID check.

## Validation

- `dotnet format --verify-no-changes`, `dotnet build -warnaserror`, and `dotnet test` pass.
- The migration applies to an empty PostgreSQL and changes no Prisma table.
- A missing required setting stops the API with an error that shows no value.

## Acceptance criteria

- [ ] CI passes on a pull request with a `KZ-` task ID and fails without one.
- [ ] The live health endpoint answers `200`, and the ready endpoint answers `503` without the database.
- [ ] CI fails when the OpenAPI file differs from the code.
- [ ] No secret value is versioned.

## Out of scope

- Authentication endpoints and deployment.

## Result

Not started.
