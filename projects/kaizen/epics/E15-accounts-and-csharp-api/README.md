# KZ-E15 — Accounts and C# API

## Expected outcome

The Kaizen C# API owns accounts and sessions from the first sign-in release, and the Next.js app offers Google, magic link, and email and password.

## Context

- Kaizen has no authentication. Every read and write uses the fixed workspace that `src/lib/security/workspace.ts` resolves.
- The Suna C# API supplies the architecture and implementation reference. Kaizen keeps its own identities, data, providers, and release rules.

## Decisions

- 2026-11-30, owner: Kaizen comes first. Suna stays in NestJS for now.
- 2026-11-30, owner: the C# API is the definitive Kaizen API, and authentication is its first module. No service exists only for authentication.
- 2026-12-01, owner: one deployable API, with no separate backend for frontend and no microservices.
- 2026-11-30, owner: every task of this epic is `P1`. Replaced on 2026-12-10.
- 2026-12-10, owner: Kaizen keeps its current Next.js stack for now, and Suna is the first product to migrate to C#. Every open task of this epic moves to `P3`. Replaced on 2026-12-25 for sign-in and for the priorities; the product modules stay in Next.js until KZ-E16.
- 2026-12-10, owner: Kaizen gets Google sign-in in the Next.js app through [KZ-E17](../E17-google-sign-in-and-hosting/README.md). KZ-E15-T05, KZ-E15-T06, KZ-E15-T07, and KZ-E15-T09 are cancelled and replaced by KZ-E17-T04, KZ-E17-T03, KZ-E17-T05, and KZ-E17-T06. Replaced on 2026-12-25 for where sign-in runs; the cancelled tasks stay cancelled.
- 2026-12-25, owner: sign-in runs in the C# API from the first release, and Next.js connects to it. KZ-E17 retains the web integration, workspace access and offline work.
- 2026-12-25, owner: people sign in with Google, a magic link, or email and password. Signup is open after email verification, and only after the owner authorizes its activation.
- 2026-12-25, owner: use the Suna C# API stack and four-layer modular monolith as the baseline. KZ-E15-T01 records Kaizen's implementation details.
- 2026-12-26, owner: the session is one opaque token in a cookie, checked by the API on each request, instead of the Suna access and refresh tokens. The API uses the Next.js PostgreSQL database with its own schema and role. The owner approved the remaining proposals of KZ-E15-T01 on the same day.
- 2026-12-25, owner: initial authentication is `P1`. Preview, production, and the privacy and activation gates for public signup are `P2`. The later module migration in KZ-E16 stays `P3`.

## Scope

- The architecture decision and Auth-only foundation. Future product modules run in the same API.
- The API repository, its CI, and its preview deployment.
- Accounts, one session contract for the three sign-in methods, verified signup, Google, magic link, password setup and recovery, and Auth account data operations.
- Production signup qualification and safe rollback, coordinated with the web and hosting work in KZ-E17 and KZ-E08.

## Out of scope

- Moving workouts, the schedule, or nutrition to C#: [KZ-E16](../E16-backend-migration/README.md).
- Web sign-in, workspaces owned by accounts, and offline account rules in Next.js: [KZ-E17](../E17-google-sign-in-and-hosting/README.md).
- Apple sign-in, passkeys, and multi-factor authentication.
- One account shared by Kaizen and Suna.
- Workspaces shared by several accounts.

## Delivery skills

Use the Fradelli delivery catalog. [Bootstrap a C# API](../../../../docs/agents/workflows/bootstrap-csharp-api.md) covers the repository foundation. Use [Create an endpoint](../../../../docs/agents/workflows/create-endpoint.md), [Change a database](../../../../docs/agents/workflows/change-database.md), [Add an integration](../../../../docs/agents/workflows/add-integration.md), and [Add logging](../../../../docs/agents/workflows/add-logging.md) for Auth. [Map a backend feature](../../../../docs/agents/workflows/map-backend-feature.md) and [Plan a backend migration](../../../../docs/agents/workflows/plan-backend-migration.md) cover the later module work.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E15-T01](T01-define-csharp-api-architecture.md) | — | The C# API architecture and the sign-in design are approved |
| [KZ-E15-T02](T02-create-csharp-api-repository.md) | KZ-E15-T01, Owner creates the API repository | The API builds, tests, and runs locally |
| [KZ-E15-T03](T03-implement-accounts-and-sessions.md) | KZ-E15-T02 | The API creates, checks, extends, and revokes sessions |
| [KZ-E15-T04](T04-implement-sign-in-methods.md) | KZ-E15-T03, Owner creates the local Google OAuth client | Verified people sign up and sign in with Google or a magic link |
| [KZ-E15-T05](T05-link-workspaces-to-accounts.md) | KZ-E15-T01 | Each account resolves its own workspace |
| [KZ-E15-T06](T06-add-sign-in-to-web-app.md) | KZ-E15-T04 | People sign in and out of the Kaizen web app |
| [KZ-E15-T07](T07-require-session-for-workspace-data.md) | KZ-E15-T05, KZ-E15-T06 | No workspace data is reachable without a session |
| [KZ-E15-T08](T08-publish-api-preview.md) | KZ-E15-T11, KZ-E17-T02, Owner confirms the preview database location, Owner provides preview Google and email credentials | All three methods pass direct API preview checks |
| [KZ-E15-T09](T09-add-accounts-to-offline-map.md) | KZ-E15-T01 | The offline map states what happens to device data per account and session |
| [KZ-E15-T10](T10-add-password-enrollment-and-sign-in.md) | KZ-E15-T04 | A person sets a password after verifying their mailbox and signs in |
| [KZ-E15-T11](T11-add-password-change-and-recovery.md) | KZ-E15-T10 | A person changes or recovers a password and old sessions end |
| [KZ-E15-T12](T12-add-auth-account-data-operations.md) | KZ-E15-T11 | The API can export and delete verified Auth account data |
| [KZ-E15-T13](T13-complete-public-signup-privacy-gates.md) | KZ-E15-T12, KZ-E17-T05, Owner approves the public privacy policy and account data process | The privacy notice, export, and deletion are ready across both stores |
| [KZ-E15-T14](T14-enable-verified-public-signup.md) | KZ-E08-T05, KZ-E15-T13, KZ-E17-T06, Owner authorizes activation of public signup | Verified public signup works through all three methods |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task that is not `CANCELLED` is `DONE`.
- [ ] The C# API creates, checks, extends, and revokes Kaizen sessions.
- [ ] All three methods use the same C# session contract and preserve the verified owner's current workspace.
- [ ] Public signup opens only after preview and privacy checks pass and the owner authorizes activation.
