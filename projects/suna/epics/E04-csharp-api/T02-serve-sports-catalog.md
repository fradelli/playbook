---
id: SU-E04-T02
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T01]
---

# Serve the sports catalog from PostgreSQL

## Objective

`GET /sports` answers from the new database with the same body as the NestJS API.

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved stack, replacement rules, and hosting.
- `fradelli/playbook: docs/plans/suna-sports-migration-plan.md` — section "Parity matrix and comparison cases", as test reference only.
- `fradelli/nestjs-suna-api: src/modules/players/domain/sport-code/sport-code.constants.ts` and `src/modules/players/domain/player-level/player-level.constants.ts` — values and order.
- `fradelli/playbook: projects/suna/business-rules/player-profile.md` — SU-BR-014 and SU-BR-017, sports and level scales.

## Deliverables

- The `DbContext`, the first EF Core migration, and the seed of the sports catalog.
- The `GET /sports` operation in `openapi/suna-api.json`.
- Integration tests that run on a disposable PostgreSQL.
- `docs/persistence.md` with naming, IDs, timestamps, the PostgreSQL version, and how migrations are applied.

## Subtasks

- [x] Record the persistence conventions.
- [x] Add the migration and the seed.
- [x] Add the endpoint and its tests.
- [x] Measure the latency against the NestJS endpoint on the same machine and record both numbers.

## Validation

- Cases S1 to S5 and S7 of the parity matrix pass; error bodies use Problem Details.
- The integration tests apply every migration to an empty database.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [x] `GET /sports` returns the S1 body, in the same order, without a session.
- [x] Starting the API applies no migration.
- [x] An empty database reaches the current schema with one documented command.

## Out of scope

- The `rookie` level and saved levels per sport, which SU-E05-T01 adds.

## Result

Done on 2026-12-25 with [API PR #2](https://github.com/fradelli/dotnet-suna-api/pull/2), merged into `develop` as `ea2e691`.

- The seven CI checks passed.
- Locally, 54 tests passed on 2026-12-25, 24 of them integration tests with a disposable PostgreSQL. The `/sports` body was byte-identical to the NestJS body.
- `migrate` prepared an empty database in the container image, and a second run passed.
- Latency on the same machine, 50 calls each after warm-up: NestJS p50 9.30 ms and p95 16.48 ms; C# p50 17.55 ms and p95 32.32 ms. NestJS returns constants; C# reads PostgreSQL.
- Soon after a start, 100 calls each: NestJS p50 13.93 ms and p95 27.14 ms; C# p50 44.94 ms and p95 97.24 ms. The first C# call of another run took 6.6 s.
- The machine was at 100% CPU, so the numbers are only a relative comparison. SU-E04-T07 can measure again on the preview host.
- Fixed a defect of SU-E04-T01: on Windows, local readiness answered 503 because `localhost` tried IPv6 first.
