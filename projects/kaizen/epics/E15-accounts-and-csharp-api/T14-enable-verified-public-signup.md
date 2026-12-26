---
id: KZ-E15-T14
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E08-T05, KZ-E15-T13, KZ-E17-T06]
external: [Owner authorizes activation of public signup]
---

# Enable verified public signup

## Objective

Enable open signup through all three methods after preview and production gates pass.

## Inputs

- `docs/operations/auth-deploy.md` — environment switch sequence and rollback, delivered by KZ-E15-T08.
- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — account, provider, and session rules.
- `fradelli/nextjs-kaizen-app: docs/operations/ACCOUNT-DATA.md` and `docs/plans/pwa/OFFLINE-MAP.md` — data and device gates, delivered by KZ-E15-T13 and KZ-E17-T06.

## Deliverables

- `docs/operations/public-signup.md` with the activation record, synthetic test matrix, abuse monitoring, owner approval, and rollback procedure.

## Subtasks

- [ ] Use the owner-authorized protected preview procedure to qualify Google, magic link, and email/password registration with synthetic accounts. Link the methods under one verified account, check recovery and session expiry, and prove that another account receives an empty workspace.
- [ ] Prove that the global signup switch stops new accounts while existing accounts can sign in. Rehearse disabling the password method with Google and magic link still available.
- [ ] Check sender DNS, redirect origins, page reload and sign-out, privacy evidence, export and deletion, and cache and queue isolation for a shared device.
- [ ] Verify alerts for signup volume, throttling, failed sign-in and email delivery. Use aggregated counts without account identifiers.
- [ ] Verify that the approved API and web releases with export, deletion, and the privacy notice are deployed while signup is closed. Record the versions, owner authorization, and activation window, then run the synthetic smoke and record the result.

## Validation

- Review preview evidence for verified signup, rejection without proof, cross-account access, credential changes, and independent off switches.
- Rehearse a fail-closed recovery that stops registration and preserves authentication and account-to-workspace boundaries during rollback.

## Acceptance criteria

- [ ] All three signup methods work with verified email and apply shared account-creation limits.
- [ ] The signup switch blocks new accounts without disrupting permitted existing sign-in.
- [ ] Privacy and provider checks, owner authorization, monitoring, and a tested rollback are recorded before production signup is enabled.

## Result

Not started.
