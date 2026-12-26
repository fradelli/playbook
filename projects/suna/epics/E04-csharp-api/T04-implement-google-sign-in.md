---
id: SU-E04-T04
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T03]
---

# Sign in with Google

## Objective

An invited person signs in with Google and reaches the same account as with a magic link.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-004, SU-BR-006, SU-BR-009, and SU-BR-066.
- `fradelli/nestjs-suna-api: src/modules/auth/presentation/http/google-sign-in/` and `src/modules/auth/infrastructure/gateways/` — behavior reference.

## Deliverables

- `POST /auth/google/sign-in`.
- The external identity table.
- The Google client ID variable in the example configuration.

## Subtasks

- [x] Verify the ID token behind a port.
- [x] Link the identity to an existing or new account.
- [x] Port each NestJS Google test case, or record why it changes.

## Validation

- Integration tests cover an unverified email, a wrong audience, an expired token, an email that is not invited, and an account that already has another Google identity.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [x] A Google account whose email Google has not verified cannot sign in.
- [x] The same email reaches one account through Google and through a magic link.
- [x] A second Google identity on one account is refused.

## Result

Done on 2026-12-25 with [API PR #4](https://github.com/fradelli/dotnet-suna-api/pull/4), merged into `develop` as `1815cf6`.

- The seven CI checks passed. An independent review found two problems about an outage of Google, both corrected before the merge.
- 147 tests pass, 100 of them integration tests with a disposable PostgreSQL. Twelve planted errors each made a test fail.
- With the real public keys of Google, the running API refused a forged token that had a real key ID. A sign-in with a real Google account was not tested.
- `docs/authentication.md` of the API lists what changed from the NestJS API.
