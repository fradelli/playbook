---
id: DS-E02-T14
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a font size token below `xs`

## Objective

Give consumers a 10px font size token so that dense labels stop deriving it from `xs`.

## Context

- The smallest font size token is `--fd-font-size-xs` (12px); the primitives start at `primitive.font.size.12`.
- Kaizen's calendar labels need 10px and compute it as `calc(var(--fd-font-size-xs) * 5 / 6)`, kept with a comment by KZ-E10-T10.

## Inputs

- `tokens/primitives.json` — `primitive.font.size` and `primitive.font.lineHeight`.
- `tokens/semantic.dark.json` — `font.size` and `font.lineHeight` scales.
- `scripts/build-tokens.mjs` — generates `src/styles/tokens.generated.css`.
- `src/tokens/tokens.test.ts` — token contract tests.
- `fradelli/nextjs-kaizen-app: src/features/schedule/ui/components/calendar-grid/calendar-grid.module.css` — the two 10px rules, to confirm the value the consumer needs.

## Deliverables

- A 10px primitive and a semantic font size below `xs`, with its line height, in `tokens/`.
- A regenerated `src/styles/tokens.generated.css`.
- A test in `src/tokens/tokens.test.ts` for the new token.
- A minor Changeset.

## Subtasks

- [ ] Add the primitive and the semantic size and line height, then run `npm run tokens:build`.
- [ ] Add the token test.
- [ ] Add the minor Changeset.

## Validation

- `npm run tokens:check` and `npm run test:unit` pass.
- `src/styles/tokens.generated.css` defines a semantic font size of 10px below `--fd-font-size-xs`.

## Acceptance criteria

- [ ] The package CSS exposes a semantic font size token of 10px and its line height.
- [ ] A unit test fails when the token is removed or changes value.

## Out of scope

- Replacing the `calc()` rules in Kaizen; that happens when Kaizen adopts the release.

## Result

Not started.
