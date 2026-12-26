---
id: KZ-E15-T11
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T10]
---

# Add password change and recovery

## Objective

People can change or recover an existing password, and prior sessions lose access after the credential changes.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — reset policy, challenge expiry, and session treatment.
- `docs/authentication.md` and `openapi/kaizen-api.json` — session and credential contracts from KZ-E15-T03 and KZ-E15-T10.
- `fradelli/playbook: projects/suna/epics/E06-sign-in-and-privacy/T07-add-password-change-and-recovery.md` — reference plan for atomic revocation.

## Deliverables

- Password change, reset request, and reset confirmation operations in `openapi/kaizen-api.json`.
- Purpose-bound reset challenges, localized reset and change notifications, and a documented credential and session revocation transaction.

## Subtasks

- [ ] Require the current password for authenticated changes. Reuse the policy and hasher from KZ-E15-T10.
- [ ] Accept well-formed reset requests uniformly. Send only for eligible existing credentials, with per-address and per-email limits and a Kaizen-owned callback.
- [ ] Bind reset to the account and credential version. Expire it, replace older reset links, store only a digest, and reject it at other challenge endpoints. A page fetch leaves the challenge usable.
- [ ] In one transaction, replace the password, consume the challenge, invalidate competing challenges and revoke prior sessions. Recheck current session and credential state under the persistence boundary when a login, session check, change or reset races.
- [ ] Send notifications after commit without exposing account state in public responses. Require a new sign-in after reset and apply the approved change-session behavior.

## Validation

- Run the API test suite against PostgreSQL and the test inbox. Cover known and unknown requests, account states, purpose and version mismatch, old and wrong passwords, provider failure, expiry, and replay.
- Race reset with a second reset, login, rehash, session check, and change. A failed transaction preserves the prior credential and session state.
- Inspect response and log fixtures for secrets and check that browser confirmation submits POST before consuming a challenge.

## Acceptance criteria

- [ ] An authenticated person can change the password with the current password, and an eligible person can reset it with verified mailbox proof.
- [ ] A reset challenge works once and only for its account, purpose, and current credential version.
- [ ] After a change or reset commits, the old password and every session opened before it fail.
- [ ] When password access is disabled, outstanding password challenges cannot change credentials, and Google and magic link remain available.

## Result

Not started.
