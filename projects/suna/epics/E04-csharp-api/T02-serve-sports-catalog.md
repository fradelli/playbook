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

- [ ] Record the persistence conventions.
- [ ] Add the migration and the seed.
- [ ] Add the endpoint and its tests.
- [ ] Measure the latency against the NestJS endpoint on the same machine and record both numbers.

## Validation

- Cases S1 to S5 and S7 of the parity matrix pass; error bodies use Problem Details.
- The integration tests apply every migration to an empty database.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [ ] `GET /sports` returns the S1 body, in the same order, without a session.
- [ ] Starting the API applies no migration.
- [ ] An empty database reaches the current schema with one documented command.

## Out of scope

- The `rookie` level and saved levels per sport, which SU-E05-T01 adds.

## Result

Not started.
