---
id: SU-E06-T01
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E04-T08]
---

# Send every sign-in to the right destination

## Objective

Google and magic link sign-in use one destination resolver that the password flow can reuse.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-005, SU-BR-067, and SU-BR-068.
- `docs/frontend/sandicts-post-login-routing.md` — destination order.
- `src/features/auth/sign-in/` and `src/features/auth/protected-route/` — current behavior.

## Deliverables

- One function that resolves the destination, used by each sign-in method.
- The page for an account with no usable context.

## Subtasks

- [ ] Resolve the requested address, then the last context, then the only context, then the choice or the no-context page.
- [ ] Reject addresses outside Suna.
- [ ] Call the resolver after Google and magic link sign-in, once the shared session and its contexts are available.
- [ ] Keep the resolver independent of the sign-in method so [SU-E06-T08](T08-add-password-sign-in-to-web.md) can use it.

## Validation

- Unit tests cover each step of the order and an external address.
- The lint, type, and test commands of `package.json` pass.

## Acceptance criteria

- [ ] Google and magic link sign-in from the same protected page return to that page when the account can open it.
- [ ] Both methods return to the same context choice or no-context page when there is no usable requested page.
- [ ] An address outside Suna is ignored.
- [ ] Refused access never says that a private item exists.

## Out of scope

- Choosing between Organization and Academy contexts, which waits for SU-E07.

## Result

Not started.
