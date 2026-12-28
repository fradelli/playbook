---
id: PB-E06-T02
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T01]
---

# Create the board API foundation

## Objective

The board has a C# API that starts, reports its health, and applies its database migrations with one command.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Architecture" and "Data model".
- `fradelli/dotnet-kaizen-api: docs/architecture.md` and `docs/persistence.md` — layers, errors, roles, and migrations.
- `fradelli/dotnet-kaizen-api: .github/workflows/ci-pr.yml` — the jobs to reproduce.

## Deliverables

- `board/api/` with the four layers and their tests.
- `board/compose.yaml` with the local PostgreSQL 18.
- `board/README.md` with the setup and check commands.
- A workflow in `.github/workflows/` that runs only when `board/` changes.

## Subtasks

- [x] Create the solution with pinned packages.
- [x] Add Problem Details errors, request IDs, logs without personal data, and the origin check.
- [x] Add the liveness and readiness checks.
- [x] Add the `migrate` command, with separate database roles for migrations and for the running API.
- [x] Commit the generated OpenAPI contract, and make CI fail when it is out of date.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Run `migrate` twice on an empty database; the second run changes nothing.

## Acceptance criteria

- [x] A clean clone starts the API with the commands of `board/README.md`.
- [x] The readiness check answers 503 when the database is stopped.
- [x] Starting the API applies no migration.
- [x] A pull request that changes only Markdown does not run the board workflow.

## Out of scope

- Accounts and work items: PB-E06-T03 and PB-E06-T06.

## Result

Merged in PR #188 (`fbabf68`). A clean clone built the API and started it, and 46 of 46 board tests passed. The Board workflow passed on GitHub. A second `migrate` changed nothing.

PR #189 changed only Markdown, and the Board workflow did not run on it. No independent review ran.
