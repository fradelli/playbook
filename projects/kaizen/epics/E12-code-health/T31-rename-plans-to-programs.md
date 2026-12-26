---
id: KZ-E12-T31
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T30]
---

# Rename plans to programs in the interface

## Objective

Kaizen calls a training or nutrition plan "Programa" ("Program" in English) in every text and address a person sees, so that "Plano" is free for the paid subscription plans of the future.

## Decisions

- 2026-12-26, owner: use "Programa" for training and "Programa alimentar" for nutrition, because the app will have plans that users pay for.
- Internal names stay: code identifiers, message keys, tables, stored values, and `data/` files keep "plan". A person never sees them, and renaming tables would need a migration of real data.
- `/plans` becomes `/programs` without a redirect, so that `/plans` can hold the subscription plans later.

## Inputs

- `messages/pt-BR.json` and `messages/en.json`: every text with "plano" or "plan".
- `src/app/plans/`: the routes that move.
- `src/components/shared/app-shell/components/app-shell-navigation/`: the navigation item and the rule for the current page.
- `src/features/training/ui/training-feedback-messages.ts`: server messages matched by their text.
- `docs/product/telas/`: the screen documents that quote the texts and the addresses.

## Expected behavior

- The navigation shows "Programas", and the switch "Treino · Alimentação" opens `/programs` and `/programs/nutrition`.
- A server message that is matched by its text still shows its translation.
- Records already stored keep their names; new workouts added from a program are stored as "Treino do programa".

## Deliverables

- The renamed messages in both languages and the moved routes, with their links and cache revalidation.
- Updated tests, screen documents, route table, and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Rename the texts in both languages.
- [x] Move the routes and update the links.
- [x] Update the tests, the documents, and the CHANGELOG.

## Validation

- A search of `messages/` values for "plano" and "plan" as words returns nothing.
- A search of `src/` for links to `/plans` returns nothing.
- `pnpm run ci` passes.
- A browser opens `/programs`, `/programs/nutrition`, `/training`, and `/nutrition`.

## Acceptance criteria

- [x] No text of the interface uses "plano" or "plan", in Portuguese or in English.
- [x] `/programs` and its pages work, and nothing links to `/plans`.
- [x] No table, migration, or stored value changes.

## Out of scope

- Subscription plans and prices.
- Renaming code identifiers, tables, and `data/` files.

## Result

Done on 2026-12-26: [Kaizen PR #150](https://github.com/fradelli/nextjs-kaizen-app/pull/150), squash-merged into `developer` as `82d9d80`; all seven CI checks passed on the merged head. Planning in playbook PR #174.

- 1054 unit, 172 integration, and 14 schedule browser tests passed locally.
- Ten pages in Portuguese show no "plano" and no link to `/plans`, which answers 404.
- No independent review was done.
- KZ-E06-T31 still quotes "Criar plano" and `/plans/new`; update it before it starts.
