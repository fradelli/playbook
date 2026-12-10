---
id: KZ-E15-T04
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T03]
---

# Implement magic link and Google sign-in

## Objective

Let only invited people create a session with a magic link or a Google account.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — approved sign-in methods.
- `fradelli/nestjs-suna-api: src/modules/auth/application/use-cases/` — folders `request-magic-link`, `consume-magic-link`, and `google-sign-in`, with their tests.
- `fradelli/nestjs-suna-api: src/modules/auth/application/services/beta-access/beta-access-policy.ts` — invitation rule.
- `fradelli/nestjs-suna-api: src/modules/auth/infrastructure/gateways/` — email and Google gateways.
- `fradelli/nestjs-suna-api: src/scripts/manage-beta-testers.ts` — invitation commands.
- `fradelli/nestjs-suna-api: docs/ai/operations/beta-tester-access.md` — invitation procedure.

## Deliverables

- `POST /auth/magic-link/request`, `POST /auth/magic-link/consume`, and `POST /auth/google/sign-in`.
- Email gateways for local capture and for the approved provider.
- A command that invites, revokes, locates, and deletes a person, with its procedure under `docs/operations/`.

## Subtasks

- [ ] Port the magic link, Google, and invitation rules.
- [ ] Verify the Google issuer, audience, signature, expiration, and verified email.
- [ ] Consume each magic link once, inside a transaction.
- [ ] Give the same answer to invited and not invited emails.
- [ ] Limit attempts by address and by normalized email.
- [ ] Add the invitation command; revoking also revokes sessions and pending links.
- [ ] Port the Suna tests of these use cases.

## Validation

- Integration tests cover expired, used, replaced, and unknown links, and an invitation revoked after the link was sent.
- Integration tests cover each rejected Google credential and an identity already linked to another account.
- A local sign-in receives the link in the captured email.

## Acceptance criteria

- [ ] An invited person gets a session with a magic link and with Google.
- [ ] A person without an invitation gets no account, email, or session.
- [ ] A magic link opened by a `GET` request is not consumed.
- [ ] A second use of a magic link returns `409`.
- [ ] After an invitation is revoked, the sessions of that account cannot renew.

## Out of scope

- Passwords and other providers.
- Screens: KZ-E17-T03.

## Result

Not started.
