---
id: SU-E04-T05
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T03]
---

# Serve the player profile

## Objective

A signed-in person reads, creates, and updates their own player profile in the C# API.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/player-profile.md` — SU-BR-012 to SU-BR-015 and SU-BR-075.
- `fradelli/nestjs-suna-api: src/modules/players/` and `prisma/models/player-profile.prisma` — behavior and test reference.

## Deliverables

- `GET`, `POST`, and `PATCH /players/me`.
- The player profile table.
- A parity table in the pull request, with a reason for each difference.

## Subtasks

- [x] Add the table and the use cases.
- [x] Add the endpoints.
- [x] Port each NestJS profile test case, or record why it changes.

## Validation

- Integration tests cover a missing profile, a second creation, an unknown sport, a name of 1 and of 81 characters, and a request without a session.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [x] An account has at most one player profile, also under two simultaneous creations.
- [x] No request reads or changes the profile of another account.
- [x] Every difference from the NestJS contract is in the parity table.

## Out of scope

- Level scales and saved levels, which SU-E05-T01 adds.

## Result

Done on 2026-12-25 with [API PR #5](https://github.com/fradelli/dotnet-suna-api/pull/5), merged into `develop` as `1f1df9e`.

- The seven CI checks passed, and an independent review of the final commit found nothing open. The first review found that a list such as `"intermediate, advanced"` saved a level that does not exist; it was corrected before the merge.
- 167 tests pass, 111 of them integration tests with a disposable PostgreSQL.
- Another main sport without a level clears the level. SU-E05-T01 restores the level of a sport used before.
- `docs/players.md` of the API lists what changed from the NestJS API. `mainSport.level` can be null, so SU-E04-T08 must handle it in the web app.
