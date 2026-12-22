# SU-E05 — Player profile

## Expected outcome

Every player has a complete profile, with a level for their sport, before using the Player area.

## Context

- Replaces the Jira epic KAN-47.

## Scope

- Level scales in the API.
- Onboarding and edit screens.

## Out of scope

- Public profiles, photo, bio, and skill archetypes, which stay in the [V2 backlog](../../../../docs/product/sandicts-v2-backlog.md).

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E05-T01](T01-add-level-scales.md) | SU-E04-T05 | Levels follow the scale of each sport |
| [SU-E05-T02](T02-build-profile-onboarding.md) | SU-E04-T08, SU-E05-T01 | New players complete a profile first |
| [SU-E05-T03](T03-build-profile-edit-screen.md) | SU-E05-T02 | Players edit their profile |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] The rows of SU-BR-016 to SU-BR-018, SU-BR-073, and SU-BR-074 are gone from [discrepancies](../../business-rules/discrepancies.md).
