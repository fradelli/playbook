# KZ-E15 — Accounts and C# API

## Expected outcome

Kaizen accounts and sign-in move to a new C# API, after the Google sign-in of [KZ-E17](../E17-google-sign-in-and-hosting/README.md) runs in the Next.js app.

## Context

- Kaizen has no authentication. Every read and write uses the fixed workspace that `src/lib/security/workspace.ts` resolves.
- Suna already has passwordless authentication in NestJS. It is the behavior reference, not a dependency.

## Decisions

- 2026-11-30, owner: Kaizen comes first. Suna stays in NestJS for now.
- 2026-11-30, owner: the C# API is the definitive Kaizen API, and authentication is its first module. No service exists only for authentication.
- 2026-12-01, owner: one deployable API, with no separate backend for frontend and no microservices.
- 2026-11-30, owner: every task of this epic is `P1`. Replaced on 2026-12-10.
- 2026-12-10, owner: Kaizen keeps its current Next.js stack for now, and Suna is the first product to migrate to C#. Every open task of this epic moves to `P3`.
- 2026-12-10, owner: Kaizen gets Google sign-in in the Next.js app through [KZ-E17](../E17-google-sign-in-and-hosting/README.md). KZ-E15-T05, KZ-E15-T06, KZ-E15-T07, and KZ-E15-T09 are cancelled and replaced by KZ-E17-T04, KZ-E17-T03, KZ-E17-T05, and KZ-E17-T06.

## Scope

- The architecture decision for the C# API, based on the owner's prior architecture.
- The API repository, its CI, and its preview deployment.
- Sessions, magic link, Google sign-in, and invitations, with the Suna behavior.

## Out of scope

- Moving workouts, the schedule, or nutrition to C#: [KZ-E16](../E16-backend-migration/README.md).
- Google sign-in, workspaces owned by accounts, and offline account rules in the Next.js app: [KZ-E17](../E17-google-sign-in-and-hosting/README.md).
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

- [ ] Every task that is not `CANCELLED` is `DONE`.
- [ ] The C# API creates, renews, and revokes Kaizen sessions.
- [ ] Accounts created through KZ-E17 sign in through the C# API without losing their workspace.
