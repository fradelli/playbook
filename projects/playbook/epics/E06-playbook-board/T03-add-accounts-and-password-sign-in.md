---
id: PB-E06-T03
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T02]
---

# Add accounts and password sign-in to the board API

## Objective

Users with an account created by an administrator can sign in to the board API, and nobody else can.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Accounts" and "Access".
- `fradelli/dotnet-kaizen-api: docs/authentication.md` — session, cookie, origin, and limits.

## Deliverables

- The access tables and their migration.
- Operations to sign in, sign out, read the session, create and disable accounts, change a role, and set a password through a one-use link.
- A command that creates the first administrator.
- `board/docs/authentication.md`.

## Subtasks

- [ ] Choose the Argon2id library, and record its version, parameters, and license.
- [ ] Add sessions, one-use links, and limits by address and username.
- [ ] Check the role on every operation.
- [ ] Refuse to disable or demote the last administrator.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Integration tests cover an unknown username, a wrong password, an expired link, a used link, a disabled account, and each role.
- Search the logs of the tests for passwords, tokens, and links; none appears.

## Acceptance criteria

- [ ] Every operation other than health, sign-in, and link use answers 401 without a session.
- [ ] A `reader` receives 403 on every write.
- [ ] An unknown username and a wrong password receive the same answer.
- [ ] Disabling an account ends its open sessions.
- [ ] A link sets a password once.

## Out of scope

- Public signup, email delivery, social sign-in, and a second factor.

## Result

Not started.
