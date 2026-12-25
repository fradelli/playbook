---
id: SU-E06-T01
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E04-T08]
---

# Send every sign-in to the right destination

## Objective

Google and the magic link lead to the same destination after sign-in.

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
- [ ] Use the function in both methods.

## Validation

- Unit tests cover each step of the order and an external address.
- The lint, type, and test commands of `package.json` pass.

## Acceptance criteria

- [ ] A magic link opened from a protected page returns to that page.
- [ ] An address outside Suna is ignored.
- [ ] Refused access never says that a private item exists.

## Out of scope

- Choosing between Organization and Academy contexts, which waits for SU-E07.

## Result

Not started.
