---
id: KZ-E09-T11
epic: KZ-E09
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Show the product in English, Portuguese, and Spanish

## Objective

A person using Kaizen sees every screen, message, and accessible name in English, Portuguese, or Spanish, chosen from the browser language, with English shown for any text not yet translated.

## Context

- [KZ-E09-T09](T09-localize-current-interface.md) put the current interface on `next-intl` with `messages/en.json` and `messages/pt-BR.json`, browser language detection in `src/i18n/`, and `pnpm i18n:check`. Spanish was left for later.
- [KZ-E09-T05](T05-design-i18n-and-english-policy.md) had confirmed the initial languages as Portuguese, Spanish, and English. Its architecture work is the one KZ-E09-T09 delivered.
- Workout, exercise, and plan names come from the imported plan files in `data/plans/`, not from the message catalogs.

## Decisions

- 2026-12-10, owner: product copy is kept in English, Portuguese, and Spanish through internationalization. The repository itself is written in English ([KZ-E00-T18](../E00-repository-governance/T18-adopt-english-only-rule.md)).
- 2026-12-10, owner: priority `P1`. This task is anticipated from the post-MVP backlog, as KZ-E09-T09 was.
- 2026-12-10, owner: this task takes over the product scope of KZ-E09-T06 and the validation of KZ-E09-T08, both cancelled.

## Inputs

All paths are in `fradelli/nextjs-kaizen-app`, branch `developer`.

- `messages/en.json` and `messages/pt-BR.json`: the current catalogs.
- `src/i18n/locale.ts`, `src/i18n/browser-locale.ts`, and `src/i18n/request.ts`: the supported locales, detection, and request configuration.
- `scripts/` and `package.json`: `pnpm i18n:check`.
- `data/plans/` and `data/exercises.json`: the canonical workout and exercise content.
- `docs/plans/i18n/I18N-PT-EN-PLAN.md`: the plan of KZ-E09-T09.
- `fradelli/playbook: projects/kaizen/epics/E09-future-evolution/T06-internationalize-product-content.md` and `T08-validate-multilingual-experience.md`: the cancelled scope this task takes over.

## Expected behavior

- A browser set to Spanish opens Kaizen in Spanish; Portuguese and English keep working as today.
- Dates, times, numbers, and units follow the chosen language.
- A key missing from the Spanish or Portuguese catalog shows the English text, never the key name.
- Workout and exercise names follow the decision recorded for canonical content, without changing imported IDs or plan versions.

## Deliverables

- `messages/es.json` with every key of `messages/en.json`.
- Spanish in the supported locales and in browser detection.
- `pnpm i18n:check` failing when any of the three catalogs misses a key.
- A recorded decision on canonical content: translated names per language, or the plan's own names in every language.
- Tests for detection, fallback, and formatting in the three languages.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [ ] Record who reviews the Spanish copy and the decision on canonical content.
- [ ] Add `messages/es.json` and Spanish to the supported locales and detection.
- [ ] Make `pnpm i18n:check` compare the three catalogs.
- [ ] Apply the canonical content decision without changing IDs or versions.
- [ ] Add the tests and the CHANGELOG entry.
- [ ] Walk the current journeys in the three languages, on desktop and mobile.

## Validation

- `pnpm run ci` passes.
- `pnpm i18n:check` fails on a key removed from `messages/es.json`, in a test.
- Manual journey in Spanish, Portuguese, and English, on desktop and mobile: schedule, workout executor, and Plans pages show no text of another language, apart from the canonical content decision.

## Acceptance criteria

- [ ] With the browser in Spanish, every current screen shows Spanish product copy.
- [ ] A key missing from a catalog shows the English text, in a test.
- [ ] `pnpm i18n:check` rejects a catalog that misses a key of the English one.
- [ ] Every ID and plan version in `data/` before the change exists unchanged after it.

## Out of scope

- Writing the repository in English: [KZ-E00-T18](../E00-repository-governance/T18-adopt-english-only-rule.md).
- Automatic runtime translation and unreviewed clinical or nutritional content.
- Journeys that do not exist yet, such as nutrition, sleep, and general activities; they follow the three catalogs when they are built.

## Result

Not started.
