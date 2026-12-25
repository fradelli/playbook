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

## Authorization

- 2026-12-24, owner: build the foundation locally in `su/dotnet-suna-api` before the GitHub repository exists. The pull request and its CI wait for the repository.

## Context

- `SU-E01-T05` is `P0` and moves to this API, so the tasks it waits for are `P0` too.

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved stack, replacement rules, and hosting.
- `fradelli/playbook: docs/agents/workflows/bootstrap-csharp-api.md` — how to create the foundation.
- `fradelli/playbook: standards/general/playbook-integration.md` and `branches-and-releases.md` in the same folder — playbook section, `develop` and `main`.
- `fradelli/nestjs-suna-api: src/infra/http/` and `src/infra/health/health.controller.ts` — error codes, request ID, throttling, and health behavior to preserve.
- `fradelli/nestjs-suna-api: src/config/cors/` and `src/bootstrap/setup-cors.ts` — allowed origins, credentials, and Vercel preview rule.
- `fradelli/nextjs-suna-app: orval.config.ts` — the client generator that must read the new contract.

## Deliverables

- The solution with `Suna.Domain`, `Suna.Application`, `Suna.Infrastructure`, and `Suna.Api`, a pinned SDK in `global.json`, central package versions, and locked NuGet dependencies.
- Configuration validated at startup, JSON logs without personal data, Problem Details with `code` and `requestId`, and liveness and readiness endpoints.
- CORS with credentials for an exact list of origins, plus the previews of one Vercel project outside production.
- A default rate limit of 120 requests per minute for each client, with `rate_limited` as the error code. Health endpoints have no limit.
- `openapi/suna-api.json`, generated from the running code.
- A `Dockerfile`, a local PostgreSQL in Compose, and a CI workflow.
- `README.md`, `CLAUDE.md`, `AGENTS.md`, and a pull request template that accept `SU-` tasks from the playbook.

## Subtasks

- [x] Record the module layout and the result and error model in `docs/architecture.md`.
- [x] Create the solution and the references between projects.
- [x] Add configuration, logs, errors, CORS, rate limits, and health.
- [x] Generate the OpenAPI file and check it in CI.
- [x] Add CI: format, build, tests, OpenAPI drift, dependency audit, and Governance.
- [x] Run Orval against the new file in a disposable frontend checkout, without a frontend commit.

## Validation

- A clean clone builds, tests, and starts with the commands of `README.md`.
- A change to an endpoint without a regenerated OpenAPI file fails CI.
- HTTP tests cover an allowed origin, a refused origin, an allowed preview, and a request over the limit.
- Startup with a missing required variable fails and names the variable, not its value.

## Acceptance criteria

- [x] CI passes on the first `claude/SU-` or `codex/SU-` pull request.
- [x] `Suna.Domain` references no web, OpenAPI, or database package.
- [x] Each error response is Problem Details with `code` and `requestId`.
- [x] Orval generates a client from `openapi/suna-api.json`.

## Out of scope

- Product endpoints, tables, and deployment.

## Result

Done on 2026-12-24 with [API PR #1](https://github.com/fradelli/dotnet-suna-api/pull/1), merged into `develop` as `fabf31e`.

- The seven CI checks passed. Locally, 45 tests passed on Windows and in the .NET SDK container, one of them with a real PostgreSQL.
- Orval 8.22.0 generated a client from `openapi/suna-api.json` in a disposable frontend copy.
- The container image started, reached PostgreSQL, and stopped with the variable name when the configuration was missing.
- Readiness answers 503 with Problem Details, where the NestJS API answered `{"status":"unavailable"}`.
- Contract drift was proven locally in SU-E04-T02: the CI command returned an error while the OpenAPI file was out of date. No pull request has failed for this reason yet.
