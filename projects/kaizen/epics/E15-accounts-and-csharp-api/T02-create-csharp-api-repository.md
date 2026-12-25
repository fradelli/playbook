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
- `fradelli/dotnet-suna-api: docs/architecture.md`, `docs/persistence.md`, and `.github/workflows/ci-pr.yml` — C# architecture, migration, and verification reference.
- `fradelli/dotnet-suna-api: global.json`, `Directory.Packages.props`, `compose.yaml`, and `tests/Suna.UnitTests/ArchitectureTests.cs` — SDK, pinned packages, local services, and layer checks.
- `fradelli/playbook: docs/agents/workflows/bootstrap-csharp-api.md` — destination, bootstrap manifest, and evidence.

## Deliverables

- `Kaizen.slnx`, the four approved projects, matching xUnit test projects, a pinned SDK in `global.json`, and centrally managed locked NuGet dependencies.
- Validated configuration, structured logs without secrets, the error contract, and health endpoints.
- `compose.yaml` with isolated local PostgreSQL and a test inbox, plus the Auth schema baseline migration and a separate migration command.
- `openapi/kaizen-api.json` generated from the code.
- A CI workflow, a pull request template, `AGENTS.md`, `CLAUDE.md`, and the repository map required by the Playbook.

## Subtasks

- [ ] Confirm the owner-created destination and inventory its files. Use `bootstrap-csharp-api` and check local ports so Kaizen and Suna can run independently.
- [ ] Create the solution and the layers. Add an architecture test that enforces their references.
- [ ] Validate the configuration at startup.
- [ ] Add logs, errors, and health endpoints.
- [ ] Add the database and first migration. Give the API a role limited to its schema and run migrations through a command outside API startup.
- [ ] Generate the OpenAPI file.
- [ ] Add CI with format, build, unit tests, integration tests, migration check, OpenAPI check, dependency audit, and task ID check.

## Validation

- `dotnet restore Kaizen.slnx --locked-mode`, the approved format check, `dotnet build Kaizen.slnx --no-restore`, and `dotnet test --solution Kaizen.slnx --no-build` pass.
- The migration applies to an empty PostgreSQL and changes no Prisma table.
- A missing required setting stops the API with an error that shows no value.

## Acceptance criteria

- [ ] CI passes on a pull request with a `KZ-` task ID and fails without one.
- [ ] The live health endpoint answers `200`, and the ready endpoint answers `503` without the database.
- [ ] CI fails when the OpenAPI file differs from the code.
- [ ] The bootstrap migration applies with the API role and that role cannot change a Prisma-owned table.
- [ ] No secret value is versioned.

## Out of scope

- Authentication endpoints and deployment.

## Result

Not started.
