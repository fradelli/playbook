---
id: DS-E02-T04
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add semantic tokens for pastel colors

## Objective

Make ColorSwatch read only semantic tokens.

## Context

ColorSwatch is a documented exception with no shadcn equivalent. Its categorical colors use `--fd-color-category-*`, but the five pastel colors (lilac, sage, peach, sky, rose) point directly to `--fd-primitive-color-*-400`, bypassing the semantic layer.

## Decisions

- 2026-12-22, owner: [DS-E02-T20](T20-complete-category-palette.md) delivers this task in the same pull request, with its minor Changeset instead of a separate patch one.

## Inputs

- `src/components/color-swatch/index.tsx` — `colors` map.
- `tokens/primitives.json` and `tokens/semantic.visual.json` — pastel primitives and semantic layer.
- `src/tokens/contrast.test.ts` — contrast rules.

## Deliverables

- Semantic pastel tokens in `tokens/` and a regenerated `src/styles/tokens.generated.css`.
- `src/components/color-swatch/index.tsx` using them.

## Subtasks

- [x] Add the semantic tokens and run `npm run tokens:build`.
- [x] Point ColorSwatch to the semantic tokens.
- [x] Add a patch Changeset.

## Validation

- `npm run tokens:check` and `npm run test:unit` pass.
- Searching `src/components` for `primitive-color` returns nothing.

## Acceptance criteria

- [x] No component references a primitive token directly.

## Result

Done on 2026-12-22 by [DS-E02-T20](T20-complete-category-palette.md), in [design system PR #43](https://github.com/fradelli/design-system/pull/43) (`b1b5ed1`). `src/lib/palette.ts`, which ColorSwatch reads, uses only `--fd-color-category-*` tokens, and `src/components` has no `primitive-color` reference. The Changeset is the minor one of DS-E02-T20.
