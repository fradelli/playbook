---
id: KZ-E15-T13
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T12, KZ-E17-T05]
external: [Owner approves the public privacy policy and account data process]
---

# Complete the privacy gates for public signup

## Objective

Kaizen publishes its privacy policy and can fulfill verified export and deletion requests across Auth and workspace data before opening signup.

## Inputs

- `docs/decisions/PRIVACY-AND-OPERATIONS.md` — public signup gate.
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` — current account and workspace ownership.
- `fradelli/dotnet-kaizen-api: docs/operations/account-data.md` — Auth operation, delivered by KZ-E15-T12.
- `prisma/models/` — workspace-owned records that remain in Next.js.

## Deliverables

- The public privacy notice in both supported locales and `docs/operations/ACCOUNT-DATA.md` with the approved request, export, deletion, and recovery procedure.
- The workspace-side operations and end-to-end evidence that coordinates with the C# API.

## Subtasks

- [ ] Verify the account before exporting or deleting its workspace data. Resolve the stable workspace from the server-side account binding.
- [ ] Export only data attached to that workspace plus the approved Auth export. Define delivery and artifact expiry.
- [ ] Coordinate deletion with Auth disabling first and Auth finalization after workspace deletion. Record retry and reconciliation steps for either repository.
- [ ] Publish the owner-approved notice and document the privacy, rate-limit, and operational evidence required before enabling signup.

## Validation

- Run Kaizen integration tests with two accounts. Export and delete one account across both stores and confirm the other account's data and sessions are unaffected.
- Rehearse interrupted deletion and verify that the status, access state, and retry procedure agree.

## Acceptance criteria

- [ ] The privacy notice is available in Portuguese and English.
- [ ] A verified request exports or deletes data for exactly one account across both stores.
- [ ] The runbook and evidence cover retries, retention, and the handoff to public activation.

## Result

Not started.
