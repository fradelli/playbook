# KZ-E17 — Web sign-in and hosting

## Expected outcome

People sign in to Kaizen at `appkaizen.com.br`, hosted on a VPS, through the C# API and reach only their own workspace.

## Context

- Kaizen has no authentication. Every read and write uses the fixed workspace that `src/lib/security/workspace.ts` resolves.
- `fradelli/nextjs-kaizen-app: docs/decisions/DATABASE-AND-ORM.md` already chooses Neon for preview and production.
- [KZ-E08](../E08-personal-release/README.md) publishes the preview and production on the VPS. This epic gives it the domain and the sign-in it needs.

## Decisions

- 2026-12-10, owner: Kaizen keeps its current Next.js stack. Sign-in does not wait for the C# API of [KZ-E15](../E15-accounts-and-csharp-api/README.md); Suna migrates to C# first. Replaced on 2026-12-25 for sign-in.
- 2026-12-10, owner: Google is the only sign-in method, and sign-up is open. Any Google account creates its own account and workspace. Replaced on 2026-12-25.
- 2026-12-10, owner: Vercel hosts Kaizen for now. A VPS or AWS may replace it later, so the app must not depend on features that only Vercel offers. Replaced on 2026-12-20.
- 2026-12-10, owner: the imported training and nutrition plans and the import from the repository files under `data/` stop existing. KZ-E17-T07 plans the removal, and [KZ-E12-T26](../E12-code-health/T26-remove-the-repository-plan-import.md) completes it. On 2026-12-22 the owner also cancelled the file import that would replace it ([KZ-E09-T12](../E09-future-evolution/T12-import-plans-from-file.md)): plans are never imported.
- 2026-12-10, owner: every task of this epic is `P1`.
- 2026-12-20, owner: a VPS hosts Kaizen, with Docker, automatic HTTPS, and DNS on Cloudflare. It replaces Vercel, and AWS is not used: no customer requires it and no high load is expected at launch. Review this if either changes.
- 2026-12-20, owner: the Kaizen domain is `appkaizen.com.br`, bought on this date.
- 2026-12-25, owner: the VPS is bought and its configuration is not finished. Everything moves to it.
- 2026-12-25, owner: [KZ-E15](../E15-accounts-and-csharp-api/README.md) owns sign-in from the first release. Next.js consumes Google, magic link and email/password from C#. This replaces Google-only authentication in Next.js.

## Scope

- The prior sign-in and hosting decision. KZ-E15-T01 records which authentication choices it replaces.
- The Kaizen domain, its DNS, and its HTTPS entry on the VPS.
- A map of which tables and data sources belong to each account, and the tasks to fix the ones that do not.
- Web sign-in, sign-out, and session access through the C# API.
- Workspaces owned by accounts, with the existing records kept by the owner's account.
- A session required for every read and write of workspace data.
- Account and session rules for offline data.

## Out of scope

- The C# API: [KZ-E15](../E15-accounts-and-csharp-api/README.md).
- Provider and credential implementation belongs to KZ-E15. Other providers, passkeys, and multi-factor authentication are outside this epic.
- Workspaces shared by several accounts, and one account shared by Kaizen and Suna.
- The Suna domain: [SU-E03-T01](../../../suna/epics/E03-domain-and-hosting/T01-connect-suna-domain.md).
- The preview and production releases: [KZ-E08](../E08-personal-release/README.md).
- Importing plans from a file, which the owner cancelled on 2026-12-22.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [KZ-E17-T01](T01-decide-sign-in-and-hosting.md) | — | The sign-in library, the sessions, and the hosting constraints are approved |
| [KZ-E17-T02](T02-connect-kaizen-domain.md) | KZ-E17-T01 | The Kaizen domain points to the VPS with TLS |
| [KZ-E17-T03](T03-add-google-sign-in.md) | KZ-E15-T11, KZ-E17-T01 | People sign in to the web app through the C# API |
| [KZ-E17-T04](T04-link-workspaces-to-accounts.md) | KZ-E17-T03, KZ-E17-T07 | Each account resolves its own workspace |
| [KZ-E17-T05](T05-require-session-for-workspace-data.md) | KZ-E17-T03, KZ-E17-T04 | No workspace data is reachable without a session |
| [KZ-E17-T06](T06-add-accounts-to-offline-map.md) | KZ-E15-T01, KZ-E17-T01 | The offline map states what happens to device data per account and session |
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
