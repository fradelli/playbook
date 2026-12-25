---
id: SU-E06-T07
epic: SU-E06
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E06-T06]
---

# Add password change and recovery to the API

## Objective

An invited account holder can change or recover a password and the API ends sessions issued before the change.

## Inputs

- `fradelli/playbook: docs/decisions/suna-password-authentication.md` — approved token, proof, and session policy, delivered by SU-E06-T05.
- `docs/authentication.md` — transactional email, session invalidation, and Beta data operations.
- `src/Suna.Application/Auth/RefreshSession.cs` and `src/Suna.Application/Auth/SignOut.cs` — renewal and revocation.
- `src/Suna.Infrastructure/Auth/AuthTransaction.cs` and `src/Suna.Infrastructure/Auth/SessionStore.cs` — current transaction and persistence boundaries.
- `fradelli/playbook: projects/suna/epics/E04-csharp-api/T03-implement-magic-link-and-sessions.md` — the Result records a refresh race to check before reusing session revocation.
- `openapi/suna-api.json` — the contract extended by SU-E06-T06.

## Deliverables

- Password change, reset request, and reset confirmation operations under `/auth/password/` with the updated `openapi/suna-api.json`.
- Brazilian Portuguese reset and password-change notification emails, a documented revocation transaction, and integration tests.

## Subtasks

- [ ] Require an active session and current password for a signed-in change. Apply the same password policy and hasher as enrollment.
- [ ] Acknowledge any well-formed reset request neutrally. Send a reset link only to an eligible account with a password, through the configured Suna sender and URL.
- [ ] Bind the reset challenge to the account, purpose, and credential version. Persist only its token digest. Expire it, replace pending reset challenges on a new request, and reject use in setup or magic-link sign-in.
- [ ] Make the password replacement, challenge consumption and invalidation, and revocation of sessions one transaction. Reject stale credential versions, and handle a racing reset, change, login, or refresh without issuing a surviving session from the old credential.
- [ ] Recheck account and session state inside the refresh lock. Keep its established reuse grace for non-revoked sessions and use the project's existing session invalidation path.
- [ ] Send the notification after commit. Keep replies neutral and telemetry free of email addresses, tokens, and passwords. Ensure email failure handling cannot cause a second credential write.
- [ ] Check invitation revocation, account disablement, Beta data location and deletion, and the password feature flag for all new operations.

## Validation

- Run `dotnet test --solution Suna.slnx` against the PostgreSQL integration fixtures. Cover change with the correct and incorrect current password, known and unknown reset requests, purpose and version mismatch, expiry, replacement, replay, and rollback after a failed write.
- In concurrency tests, race two confirmations and then race reset against login and refresh. Check stored credential version, challenge state, and the validity of access and refresh tokens from before reset.
- Inspect test mail, HTTP responses, and log events with synthetic data. Check that reset cannot open a session and that OpenAPI describes the same errors observed by the tests.

## Acceptance criteria

- [ ] An invited person with an existing password can change it after proving the current password or recover it with a valid reset challenge.
- [ ] Recovery does not disclose whether an account or password exists. A reset challenge expires, works at most once, and cannot be used for another purpose.
- [ ] After a committed password change or reset, the old password and prior sessions fail and the person signs in again through an enabled method.
- [ ] If a write fails or loses a race, the request cannot leave a partially applied credential or session revocation.
- [ ] Revocation of the invitation or disabling the feature stops pending password challenges from completing.

## Result

Not started.
