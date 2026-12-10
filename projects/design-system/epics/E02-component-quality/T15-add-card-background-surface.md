---
id: DS-E02-T15
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a Card surface that uses the page background

## Objective

Let consumers render a Card on the page background color through a `surface` option instead of overriding its CSS.

## Context

- `Card` has two surfaces: `glass` and `solid` (`bg-surface`, neutral-900). The page background, `--fd-color-background`, is neutral-950.
- Kaizen's dedicated workout view overrides `[data-slot="card"]` with `background: var(--fd-color-background)`, kept with a comment by KZ-E10-T10.

## Inputs

- `src/components/card/index.tsx` — `cardVariants` and the `surface` variant.
- `src/components/card/card.test.tsx` — Card tests.
- `src/stories/components/card/Card.stories.tsx` — Card stories.
- `tokens/semantic.visual.json` — `background` and `surface` colors.
- `fradelli/nextjs-kaizen-app: src/features/training/ui/components/training-day-page/components/training-activity-card/training-activity-card.module.css` — the override, to confirm the consumer need.

## Deliverables

- A new `surface` value in `src/components/card/index.tsx` that uses `--fd-color-background`, with the border of the `solid` surface.
- A test and a story for it.
- A minor Changeset.

## Subtasks

- [ ] Add the surface value and its `data-surface` attribute.
- [ ] Add the test and the story.
- [ ] Add the minor Changeset.

## Validation

- `npm run test:unit` and `npm run test:storybook` pass.
- The story shows the Card on the page background color.

## Acceptance criteria

- [ ] `Card` accepts a `surface` value whose background is `--fd-color-background`.
- [ ] A unit test fails when that surface stops using `--fd-color-background`.
- [ ] Storybook has a story for the new surface.

## Out of scope

- Removing the override in Kaizen; that happens when Kaizen adopts the release.

## Result

Not started.
