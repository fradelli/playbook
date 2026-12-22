---
id: SU-E05-T01
epic: SU-E05
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T05]
---

# Add level scales and saved levels per sport

## Objective

Each sport has its own level scale, and a player who returns to a sport gets their earlier level back.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/player-profile.md` — SU-BR-016 to SU-BR-018 and SU-BR-076.
- `fradelli/playbook: projects/suna/business-rules/discrepancies.md` — row of SU-BR-016 to SU-BR-018.

## Deliverables

- Tables for level scales and for the level of each player per sport.
- `GET /sports` and `/players/me` with the scale of each sport, including `rookie`.
- The updated `openapi/suna-api.json`.

## Subtasks

- [ ] Add the tables and the seed of the scales.
- [ ] Extend both contracts and record the change as coordinated with the frontend.
- [ ] Restore the saved level when the main sport changes back.

## Validation

- Integration tests cover a level outside the scale, a deactivated level already in use, and a change of sport and back.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [ ] A level is accepted only when it belongs to the scale of its sport.
- [ ] Returning to a sport restores its level.
- [ ] A deactivated level stays on profiles that already use it and cannot be chosen.

## Result

Not started.
