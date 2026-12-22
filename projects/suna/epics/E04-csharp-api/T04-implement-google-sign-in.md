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

- [ ] Verify the ID token behind a port.
- [ ] Link the identity to an existing or new account.
- [ ] Port each NestJS Google test case, or record why it changes.

## Validation

- Integration tests cover an unverified email, a wrong audience, an expired token, an email that is not invited, and an account that already has another Google identity.
- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.

## Acceptance criteria

- [ ] A Google account whose email Google has not verified cannot sign in.
- [ ] The same email reaches one account through Google and through a magic link.
- [ ] A second Google identity on one account is refused.

## Result

Not started.
