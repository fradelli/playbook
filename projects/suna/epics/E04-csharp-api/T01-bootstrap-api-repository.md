---
id: SU-E04-T01
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: []
external: [Owner creates the API repository]
---

# Create the C# API repository foundation

## Objective

Deliver a C# API that builds, tests, and runs locally with the approved projects and no product rule.

## Context

- `SU-E01-T05` is `P0` and moves to this API, so the tasks it waits for are `P0` too.

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved stack, replacement rules, and hosting.
- `fradelli/playbook: docs/agents/workflows/bootstrap-csharp-api.md` — how to create the foundation.
- `fradelli/playbook: standards/general/playbook-integration.md` and `branches-and-releases.md` in the same folder — playbook section, `develop` and `main`.
- `fradelli/nestjs-suna-api: src/infra/http/` and `src/infra/health/health.controller.ts` — error codes, request ID, throttling, and health behavior to preserve.
- `fradelli/nextjs-suna-app: orval.config.ts` — the client generator that must read the new contract.

## Deliverables

- The solution with `Suna.Domain`, `Suna.Application`, `Suna.Infrastructure`, and `Suna.Api`, a pinned SDK in `global.json`, central package versions, and locked NuGet dependencies.
- Configuration validated at startup, JSON logs without personal data, Problem Details with `code` and `requestId`, and liveness and readiness endpoints.
- `openapi/suna-api.json`, generated from the running code.
- A `Dockerfile`, a local PostgreSQL in Compose, and a CI workflow.
- `README.md`, `CLAUDE.md`, `AGENTS.md`, and a pull request template that accept `SU-` tasks from the playbook.

## Subtasks

- [ ] Record the module layout and the result and error model in `docs/architecture.md`.
- [ ] Create the solution and the references between projects.
- [ ] Add configuration, logs, errors, and health.
- [ ] Generate the OpenAPI file and check it in CI.
- [ ] Add CI: format, build, tests, OpenAPI drift, dependency audit, and Governance.
- [ ] Run Orval against the new file in a disposable frontend checkout, without a frontend commit.

## Validation

- A clean clone builds, tests, and starts with the commands of `README.md`.
- A change to an endpoint without a regenerated OpenAPI file fails CI.
- Startup with a missing required variable fails and names the variable, not its value.

## Acceptance criteria

- [ ] CI passes on the first `claude/SU-` or `codex/SU-` pull request.
- [ ] `Suna.Domain` references no web, OpenAPI, or database package.
- [ ] Each error response is Problem Details with `code` and `requestId`.
- [ ] Orval generates a client from `openapi/suna-api.json`.

## Out of scope

- Product endpoints, tables, and deployment.

## Result

Not started.
