---
id: KZ-E15-T12
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T11]
---

# Add account data operations to Auth

## Objective

The C# API supports authorized account data export and deletion for its Auth schema.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/PRIVACY-AND-OPERATIONS.md` — requirements before public signup.
- `docs/authentication.md` and `openapi/kaizen-api.json` — Auth data, permissions, and revocation rules.
- `fradelli/dotnet-suna-api: docs/authentication.md` — data location and deletion as an operational reference.

## Deliverables

- An approved interface for exporting Auth account data and disabling and deleting Auth data by verified account ID.
- A procedure in `docs/operations/account-data.md` defining authorization, export fields, revocation, retries, retention, and handoff to KZ-E15-T13.

## Subtasks

- [ ] Inventory Auth tables and identify which fields belong in the export. Keep password hashes, challenges, session secrets, and internal abuse counters outside exports.
- [ ] Require the approved identity proof and authorization for account data requests. Scope each request to one verified account ID and audit the outcome without staged export content.
- [ ] Disable sign-in and revoke sessions and pending challenges before deletion. Use an idempotent finalization step after the workspace operation confirms completion.
- [ ] Define how failures, retention, and backups are handled. Ensure repeat calls cannot restore deleted sessions or leave access enabled.

## Validation

- Run PostgreSQL integration tests for authorization, export field filtering, duplicate requests, partial failure, and data removal. Simulate the workspace handoff and verify that completion requires a matching confirmation. KZ-E15-T13 tests the real end-to-end handoff.

## Acceptance criteria

- [ ] Auth data can be exported for the verified account through the approved interface, with credentials and challenge secrets excluded.
- [ ] Disabling a verified account blocks sign-in and ends its open sessions, and finalization removes the Auth data designated for deletion.
- [ ] API integration tests prove that a pending or mismatched handoff leaves deletion incomplete and that retry after matching confirmation converges on the same result.

## Result

Not started.
