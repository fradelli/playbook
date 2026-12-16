---
id: DS-E02-T18
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a caption type token and an interactive Card state

## Objective

Give consumers a 12/16 caption type token and a hover state for a `Card` that works as a link, so that Kaizen stops filling both gaps locally.

## Context

- The Kaizen style guide defines 12/16 for captions, but `0.9.0` has type tokens only down to `fd-text-interface` (14/20). Kaizen keeps `text-xs` where a caption goes (KZ-E10-T09).
- Kaizen's shared `LinkCard` makes a whole `Card` the link to a page and sets `hover:bg-surface-interactive` itself, because `Card` has no interactive state (KZ-E10-T09).
- DS-E02-T14 adds a 10px size below `xs`; this task adds the 12/16 caption role, which is a different token.

## Inputs

- `src/styles/styles.css` — the `fd-text-*` classes and the `--text-*` theme sizes.
- `src/components/card/index.tsx` — the `Card` recipe.
- `fradelli/nextjs-kaizen-app: src/components/shared/link-card/link-card.styles.ts` — the local hover.

## Deliverables

- An `fd-text-caption` class, 12/16, with the size, line height, weight, and tracking variables the other `fd-text-*` classes have.
- A documented way for a `Card` to show the interactive surface on hover, such as an `interactive` variant.
- Stories for both and a minor Changeset.

## Subtasks

- [ ] Add the caption variables and class.
- [ ] Add the interactive Card state.
- [ ] Add the stories and the Changeset.

## Validation

- `npm run test:unit` passes.
- The caption class renders 12px with a 16px line height in Storybook.

## Acceptance criteria

- [ ] `fd-text-caption` exists and is documented with the other type tokens.
- [ ] A `Card` can show the interactive surface on hover without a consumer class.

## Out of scope

- Replacing `text-xs` and the local hover in Kaizen; that happens when Kaizen adopts the release.

## Result

Not started.
