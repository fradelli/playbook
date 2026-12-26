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

- [x] Confirm the owner-created destination and inventory its files. Use `bootstrap-csharp-api` and check local ports so Kaizen and Suna can run independently.
- [x] Create the solution and the layers. Add an architecture test that enforces their references.
- [x] Validate the configuration at startup.
- [x] Add logs, errors, and health endpoints.
- [x] Add the database and first migration. Give the API a role limited to its schema and run migrations through a command outside API startup.
- [x] Generate the OpenAPI file.
- [x] Add CI with format, build, unit tests, integration tests, migration check, OpenAPI check, dependency audit, and task ID check.

## Validation

- `dotnet restore Kaizen.slnx --locked-mode`, the approved format check, `dotnet build Kaizen.slnx --no-restore`, and `dotnet test --solution Kaizen.slnx --no-build` pass.
- The migration applies to an empty PostgreSQL and changes no Prisma table.
- A missing required setting stops the API with an error that shows no value.

## Acceptance criteria

- [x] CI passes on a pull request with a `KZ-` task ID and fails without one.
- [x] The live health endpoint answers `200`, and the ready endpoint answers `503` without the database.
- [x] CI fails when the OpenAPI file differs from the code.
- [x] The bootstrap migration applies with the API role and that role cannot change a Prisma-owned table.
- [x] No secret value is versioned.

## Out of scope

- Authentication endpoints and deployment.

## Result

- Delivered the foundation in `fradelli/dotnet-kaizen-api` (PR #1, `42e2ee1`), from the Suna foundation at `ea2e691`. The repository has `develop` (default) and `main`; `main` has only the starting commit.
- The seven CI jobs passed on the merged head `97e37ae`. Locally, 14 unit and 26 integration tests passed, and a live run answered 503 on the ready endpoint with PostgreSQL stopped.
- Two CI refusals were checked locally and not on GitHub: a pull request without a task ID, and an OpenAPI file that differs from the code.
- `database/setup-roles.sql` creates the migration and runtime roles. It was tested only with a superuser, so the hosting task must check it on the target database.
- Open: one local integration run failed 1 of 26 tests and its output was not kept. The 13 local runs after it and the CI run passed; the cause is unknown.
- No independent review ran.
