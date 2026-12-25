---
id: SU-E06-T05
epic: SU-E06
project: suna
repository: fradelli/playbook
depends_on: []
external: [Owner approves the password lifecycle and Beta rollout rules]
---

# Decide the password sign-in rules

## Objective

Approve the password lifecycle and the conditions for enabling it as Suna's third sign-in method.

## Context

SU-BR-004 currently allows Google and magic links. The C# API already implements both methods. Adding passwords changes the product rules and adds credential data to the closed Beta.

## Inputs

- `projects/suna/business-rules/accounts-and-access.md` — SU-BR-001, SU-BR-004, SU-BR-006, SU-BR-008, SU-BR-010, SU-BR-067, and SU-BR-071.
- `docs/decisions/suna-csharp-api.md` — current API, identity, and session decisions.
- `fradelli/dotnet-suna-api: docs/authentication.md` — current session, email, Google, and invitation behavior.
- [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), and [Forgot Password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) — password policy, storage, and recovery.

## Expected behavior

- Proposed enrollment. An invited person proves access to the invited mailbox with a one-use setup link. Completing setup creates an account only when that email has none. The same setup flow adds a password to an existing Google or magic-link account.
- Proposed login. An existing password opens the same account, contexts, and session as Google and magic link. All three methods require an active invitation during the closed Beta.
- Proposed credential change. A signed-in person proves the current password to change it. Email recovery uses a dedicated one-use link. Both operations end existing sessions and direct the person to sign in again.
- Proposed release. Enable the method in preview for invited test accounts first. Enable it for the Beta only after the qualification gate in [SU-E06-T09](T09-qualify-authentication-for-beta.md).

| Parameter | Proposal for review |
| --- | --- |
| Password policy | Minimum 15 characters and maximum of at least 64. Support Unicode, spaces, and paste. Reject common or breached passwords against a local blocklist. |
| Hashing | Use a supported .NET Argon2id library. Start the host benchmark with OWASP's 19 MiB, two iterations, and parallelism of one. Record the library version, runtime budget, and rehash rule. |
| Setup and reset links | Use separate purposes, one use, and a 15-minute starting lifetime. A new link of the same purpose supersedes the previous link. |
| Rate limits | Review per-email and per-IP limits. Start the preview calibration at five failures per email in 15 minutes before progressive delay. Keep Google and magic link available. |
| Sessions | Keep the current 14-day idle limit, 30-day absolute limit, and 30-second refresh grace. Review how already-issued password sessions behave when disabling the feature. |

## Deliverables

- `projects/suna/business-rules/accounts-and-access.md` and `projects/suna/business-rules/README.md` with the approved rule change, effective release condition, and examples.
- `docs/decisions/suna-password-authentication.md` with the agreed lifecycle, policy, abuse controls, tradeoffs, privacy treatment, and release gates.

## Subtasks

- [ ] Confirm enrollment for new and existing invited accounts, normalized email ownership, invitations at request and completion, and account state on login.
- [ ] Decide password length and blocklist rules, the supported adaptive hasher, its rehash policy, and rate-limit dimensions and thresholds. Allow paste and password managers.
- [ ] Decide setup and reset token lifetimes, renewal and replay behavior, and the ordering of concurrent credential and session writes.
- [ ] Decide whether a password reset also revokes pending magic links and whether a suspected credential incident requires a forced reset. Record setup, password change, and recovery notifications and their triggers.
- [ ] Confirm whether change and reset revoke every session, how invitation revocation invalidates pending links, and how Beta data location and deletion cover new records.
- [ ] Agree on neutral responses, Brazilian Portuguese copy, session behavior, provider monitoring, preview approval, and who can enable and disable the method.
- [ ] Review the privacy-policy impact and record whether [SU-E06-T04](T04-publish-privacy-policy.md) needs updated text before activation.
- [ ] Record the owner's approval, allocate new rule IDs against the full Suna index, and update SU-BR-004, SU-BR-006, and linked examples in the same PR. Keep SU-BR-004's current behavior in force until the approved release condition is met.

## Validation

- Walk the proposed rules through new and existing invited accounts, an unknown email, a revoked invitation, an account without a password, and a reused setup or reset link.
- Check each approved lifecycle rule against the deliverables and acceptance criteria in SU-E06-T06 through SU-E06-T09.
- Run `npm run roadmap:check` and `git diff --check` in the Playbook.

## Acceptance criteria

- [ ] The owner-approved record defines when an invited person can establish, use, change, and recover a password.
- [ ] The approved business rules keep one account and one session policy across all three methods, with no public signup during the closed Beta.
- [ ] The record gives implementation-ready values for password policy, rate limits, token expiry, and session invalidation.
- [ ] The method has a preview gate, a release gate, and a defined way to disable it while Google and magic link remain available.

## Result

Not started.
