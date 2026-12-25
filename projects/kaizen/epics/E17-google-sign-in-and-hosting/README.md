# KZ-E17 — Google sign-in and hosting

## Expected outcome

Anyone with a Google account signs in to Kaizen at its own domain, hosted on Vercel, and reaches only their own workspace.

## Context

- Kaizen has no authentication. Every read and write uses the fixed workspace that `src/lib/security/workspace.ts` resolves.
- `fradelli/nextjs-kaizen-app: docs/decisions/DATABASE-AND-ORM.md` already chooses Neon for preview and production.
- [KZ-E08](../E08-personal-release/README.md) publishes the preview and production on Vercel. This epic gives it the domain and the sign-in it needs.

## Decisions

- 2026-12-10, owner: Kaizen keeps its current Next.js stack. Sign-in does not wait for the C# API of [KZ-E15](../E15-accounts-and-csharp-api/README.md); Suna migrates to C# first.
- 2026-12-10, owner: Google is the only sign-in method, and sign-up is open. Any Google account creates its own account and workspace.
- 2026-12-10, owner: Vercel hosts Kaizen for now. A VPS or AWS may replace it later, so the app must not depend on features that only Vercel offers.
- 2026-12-10, owner: the imported training and nutrition plans and the import from the repository files under `data/` stop existing. KZ-E17-T07 plans the removal, and [KZ-E12-T26](../E12-code-health/T26-remove-the-repository-plan-import.md) completes it. On 2026-12-22 the owner also cancelled the file import that would replace it ([KZ-E09-T12](../E09-future-evolution/T12-import-plans-from-file.md)): plans are never imported.
- 2026-12-10, owner: every task of this epic is `P1`.

## Scope

- The decision on the sign-in library, the sessions, and the hosting constraints.
- The Kaizen domain, its DNS, and its Vercel project.
- A map of which tables and data sources belong to each account, and the tasks to fix the ones that do not.
- Google sign-in, sign-out, and sessions in the web app.
- Workspaces owned by accounts, with the existing records kept by the owner's account.
- A session required for every read and write of workspace data.
- Account and session rules for offline data.

## Out of scope

- The C# API: [KZ-E15](../E15-accounts-and-csharp-api/README.md).
- Magic link, passwords, other providers, passkeys, and multi-factor authentication.
- Workspaces shared by several accounts, and one account shared by Kaizen and Suna.
- The Suna domain: [SU-E03-T01](../../../suna/epics/E03-domain-and-hosting/T01-connect-suna-domain.md).
- The preview and production releases: [KZ-E08](../E08-personal-release/README.md).
- Importing plans from a file, which the owner cancelled on 2026-12-22.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E17-T01](T01-decide-sign-in-and-hosting.md) | — | The sign-in library, the sessions, and the hosting constraints are approved |
| [KZ-E17-T02](T02-connect-kaizen-domain.md) | KZ-E17-T01, Owner buys the Kaizen domain | The Kaizen domain points to its Vercel project with TLS |
| [KZ-E17-T03](T03-add-google-sign-in.md) | KZ-E17-T01, Owner creates the local Google OAuth client | People sign in with Google and sign out of the web app |
| [KZ-E17-T04](T04-link-workspaces-to-accounts.md) | KZ-E17-T03, KZ-E17-T07 | Each account resolves its own workspace |
| [KZ-E17-T05](T05-require-session-for-workspace-data.md) | KZ-E17-T03, KZ-E17-T04 | No workspace data is reachable without a session |
| [KZ-E17-T06](T06-add-accounts-to-offline-map.md) | KZ-E17-T01 | The offline map states what happens to device data per account and session |
| [KZ-E17-T07](T07-map-account-data.md) | — | Every table and data source has an owner, and the changes for per-account data are planned |
| [KZ-E17-T08](T08-give-training-plans-a-workspace.md) | KZ-E17-T07 | Training plans and the active plan belong to one workspace |
| [KZ-E17-T09](T09-give-nutrition-plans-a-workspace.md) | KZ-E17-T07 | Nutrition plans and the active nutrition plan belong to one workspace |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] A request without a session reads and changes no workspace data.
- [ ] Two accounts cannot read or change each other's data.
- [ ] The records that existed before this epic belong to the owner's account.
- [ ] A new account has its own schedule, workouts, plans, and nutrition, with none of the owner's data.
