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
- `fradelli/nextjs-suna-app: docs/operations/DOMAIN-AND-DNS.md` — DNS records, delivered by SU-E03-T01.
- `fradelli/nestjs-suna-api: docs/ai/architecture/transactional-email-provider-decision.md` — the email provider choice.

## Deliverables

- `docs/operations/auth-providers.md` with the origins, the sender domain, the DNS records, and the variable names.
- The configuration of each environment.

## Subtasks

- [ ] List the origins of each environment.
- [ ] Verify the sender domain.
- [ ] Sign in by each method in each environment.

## Validation

- Sign in with Google and with a magic link on preview, and record the date in the pull request.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] Both methods work on preview.
- [ ] The email arrives from the Suna domain and passes SPF and DKIM.
- [ ] No Sandicts address is left in the configuration.

## Result

Not started.
