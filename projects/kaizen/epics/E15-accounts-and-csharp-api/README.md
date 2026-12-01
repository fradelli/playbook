# KZ-E15 — Accounts and C# API

## Expected outcome

An invited person signs in to Kaizen through a new C# API and reads and changes only their own workspace.

## Context

- Kaizen has no authentication. Every read and write uses the fixed workspace that `src/lib/security/workspace.ts` resolves.
- Suna already has passwordless authentication in NestJS. It is the behavior reference, not a dependency.
- Open decision: the offline work that [KZ-E14-T02](../E14-progressive-web-app/T02-plan-offline-work.md) plans needs the account rules of KZ-E15-T09. Making a `P0` task depend on it raises KZ-E15-T09 and KZ-E15-T01 to `P0`.

## Decisions

- 2026-11-30, owner: Kaizen comes first. Suna stays in NestJS for now.
- 2026-11-30, owner: the C# API is the definitive Kaizen API, and authentication is its first module. No service exists only for authentication.
- 2026-12-01, owner: one deployable API, with no separate backend for frontend and no microservices.
- 2026-11-30, owner: every task of this epic is `P1`.

## Scope

- The architecture decision for the C# API, based on the owner's prior architecture.
- The API repository, its CI, and its preview deployment.
- Sessions, magic link, Google sign-in, and invitations, with the Suna behavior.
- Workspaces owned by accounts, and sign-in in the Kaizen web app.
- Account and session rules for offline data.

## Out of scope

- Moving workouts, the schedule, or nutrition to C#: [KZ-E16](../E16-backend-migration/README.md).
- Passwords, Apple sign-in, passkeys, and multi-factor authentication.
- One account shared by Kaizen and Suna.
- Public sign-up and workspaces shared by several accounts.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E15-T01](T01-define-csharp-api-architecture.md) | — | The C# API architecture and the sign-in design are approved |
| [KZ-E15-T02](T02-create-csharp-api-repository.md) | KZ-E15-T01, Owner creates the API repository | The API builds, tests, and runs locally |
| [KZ-E15-T03](T03-implement-accounts-and-sessions.md) | KZ-E15-T02 | The API creates, renews, and revokes sessions |
| [KZ-E15-T04](T04-implement-sign-in-methods.md) | KZ-E15-T03 | Invited people sign in with a magic link or Google |
| [KZ-E15-T05](T05-link-workspaces-to-accounts.md) | KZ-E15-T01 | Each account resolves its own workspace |
| [KZ-E15-T06](T06-add-sign-in-to-web-app.md) | KZ-E15-T04 | People sign in and out of the Kaizen web app |
| [KZ-E15-T07](T07-require-session-for-workspace-data.md) | KZ-E15-T05, KZ-E15-T06 | No workspace data is reachable without a session |
| [KZ-E15-T08](T08-publish-api-preview.md) | KZ-E15-T04, Owner approves the API hosting | The API answers at a stable preview address |
| [KZ-E15-T09](T09-add-accounts-to-offline-map.md) | KZ-E15-T01 | The offline map states what happens to device data per account and session |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] A request without a session reads and changes no workspace data.
- [ ] Two invited accounts cannot read or change each other's data.
- [ ] The records that existed before this epic belong to the owner's account.
