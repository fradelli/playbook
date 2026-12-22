---
id: SU-E06-T04
epic: SU-E06
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01]
external: [Owner approves the policy wording]
---

# Publish the privacy policy

## Objective

Anyone can read the privacy policy of the closed Beta before signing in.

## Inputs

- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-071 and SU-BR-072.
- `fradelli/playbook: projects/suna/business-rules/discrepancies.md` — row of SU-BR-071, the pending decision.
- `src/app/(public)/` — public routes.
- `src/i18n/messages/pt-BR.json` — message catalog.

## Deliverables

- The `/privacy` page.
- Links to it from the sign-in page and the public footer.

## Subtasks

- [ ] Publish the approved wording.
- [ ] Add the links.
- [ ] Add the page to the sitemap when indexing is on.

## Validation

- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- Open `/privacy` without a session at 390 px.

## Acceptance criteria

- [ ] `/privacy` opens without a session.
- [ ] The sign-in page links to it.
- [ ] The text matches the wording the owner approved.

## Result

Not started.
