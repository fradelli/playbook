# SU-E04 — C# API

## Expected outcome

The Suna frontend runs only on a C# API, and the NestJS API is retired as a reference.

## Context

- Replaces the Jira items KAN-4, KAN-9, KAN-27, KAN-28, KAN-124, and KAN-216.

## Decisions

- 2026-12-15, owner: the whole Suna backend moves to C#. The choices are in [the decision record](../../../../docs/decisions/suna-csharp-api.md).

## Scope

- The 11 operations the NestJS API has today, rebuilt in C#.
- Preview deployment, the frontend move, and the retirement of the NestJS API.

## Out of scope

- Production hosting of the API.
- New product behavior, which each product epic builds directly in C#.
- Moving data, accounts, or sessions from NestJS.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E04-T01](T01-bootstrap-api-repository.md) | Owner creates the API repository | The API builds, tests, and runs locally |
| [SU-E04-T02](T02-serve-sports-catalog.md) | SU-E04-T01 | The first endpoint reads the new database |
| [SU-E04-T03](T03-implement-magic-link-and-sessions.md) | SU-E04-T02 | Invited people sign in and stay signed in |
| [SU-E04-T04](T04-implement-google-sign-in.md) | SU-E04-T03 | Google and the magic link reach the same account |
| [SU-E04-T05](T05-manage-player-profile.md) | SU-E04-T03 | The profile operations work in the C# API |
| [SU-E04-T06](T06-link-api-to-business-rules.md) | PB-E00-T03, SU-E04-T01 | The API links to the live rules and pins its revision |
| [SU-E04-T07](T07-deploy-api-preview.md) | SU-E04-T03, Owner creates the preview host resources and secrets | The API answers at a stable preview address |
| [SU-E04-T08](T08-move-frontend-to-api.md) | SU-E00-T01, SU-E04-T04, SU-E04-T05, SU-E04-T07, SU-E04-T10, SU-E16-T04 | The frontend uses only the C# API |
| [SU-E04-T09](T09-retire-nestjs-api.md) | SU-E04-T08, Owner archives the repository and removes its hosting resources | The NestJS API is an archived reference |
| [SU-E04-T10](T10-close-parity-gaps.md) | SU-E04-T04, SU-E04-T05 | The error contract and the safeguards are ready for the frontend |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] The frontend calls no NestJS operation.
