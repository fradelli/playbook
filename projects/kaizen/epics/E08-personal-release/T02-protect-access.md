---
id: KZ-E08-T02
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E08-T01]
---

# Validate access control

## Objective

Prove in preview that only a signed-in account reaches its own workspace data.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md`: privacy and operations decision.
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`: three methods, cookies, and public routes.
- `fradelli/dotnet-kaizen-api: docs/operations/auth-deploy.md`: restricted preview qualification and provider settings.
- `src/lib/security/workspace.ts`: workspace resolution after KZ-E17-T05.
- `next.config.ts`: headers and configuration.
- Preview environment published in KZ-E08-T01.

## Deliverables

- Access control validated over HTTPS and hardened configuration for production.

## Subtasks

- [ ] Confirm that reads and mutations without a session reach no workspace data.
- [ ] Confirm that two accounts cannot reach each other's data.
- [ ] Confirm the attributes of the session cookies, sign-out, and session revocation.
- [ ] In an owner-authorized, restricted preview window, verify Google, magic-link and password signup with synthetic accounts, linking to one account, reset revocation in a second browser context, and the owner workspace binding. Check that an unapproved visitor cannot create a preview account.
- [ ] Verify that a failed API session check closes protected access and that disabling public signup still allows permitted existing sign-in.
- [ ] Test that a client-supplied `workspace_id` does not change ownership.
- [ ] Verify private cache, indexing, headers, logs, and errors.
- [ ] Confirm origin, input, and revision validation in mutations.
- [ ] Confirm that credentials, `DO_NOT_PUBLISH` sources, and data from other environments are not exposed.

## Validation

- Run the read and mutation smoke test against the preview URL without a session and with two accounts, and inspect the persisted workspaces. Record real Google and SMTP, the session after a reload, and the boundaries between the two workspaces.

## Acceptance criteria

- [ ] A mutation sent with another `workspace_id` changes only the workspace of the signed-in account.
- [ ] A request without a session reads and changes no workspace data.
- [ ] Responses from the preview URL carry private-cache, noindex, and security headers.
- [ ] No response, log, or error from the preview exposes credentials, `DO_NOT_PUBLISH` sources, or data from other environments.
- [ ] After sign-out, the previous session cookie opens no session.

## Result

Not started.
