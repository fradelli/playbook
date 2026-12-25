---
id: SU-E06-T03
epic: SU-E06
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E03-T01, SU-E04-T04, SU-E04-T07]
external: [Owner creates the Google and email provider credentials]
---

# Configure Google and email for each environment

## Objective

Google sign-in and magic link emails work on preview and on the Suna domain.

## Context

- Covers the authentication part of the Sandicts to Suna rename, KAN-236.

## Inputs

- `docs/operations/preview.md` — variables and addresses, delivered by SU-E04-T07.
- `docs/authentication.md` — Google token checks, SMTP delivery, and refresh cookie settings.
- `fradelli/nextjs-suna-app: docs/operations/DOMAIN-AND-DNS.md` — DNS records, delivered by SU-E03-T01.
- `fradelli/nestjs-suna-api: docs/ai/architecture/transactional-email-provider-decision.md` — the email provider choice.

## Deliverables

- `docs/operations/auth-providers.md` with the origins, the sender domain, the DNS records, and the variable names.
- The configuration of each environment.

## Subtasks

- [ ] Record the web and API origins, Google client audience, authorized origins, and refresh cookie settings for each environment. Store credential values in the host secret store.
- [ ] Verify the sender domain and TLS settings. Check that generated links point to the intended Suna origin.
- [ ] Use the same invited test address with Google and with a magic link on the C# API. Check that each sign-in issues the refresh cookie and can renew and end the session.
- [ ] Record the provider and cookie checks by environment. Track the password-email smoke check in [SU-E06-T09](T09-qualify-authentication-for-beta.md).

## Validation

- Record the date, environment, same-account result, and cookie and refresh results in the pull request. Keep test addresses, credentials, and tokens out of the evidence.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] Both methods work on preview.
- [ ] Both methods reach the same invited account and issue a cookie that renews its C# session.
- [ ] The email arrives from the Suna domain and passes SPF and DKIM.
- [ ] No Sandicts address is left in the configuration.

## Result

Not started.
