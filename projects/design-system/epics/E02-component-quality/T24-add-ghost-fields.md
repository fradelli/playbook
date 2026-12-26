---
id: DS-E02-T24
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a ghost variant to the text fields

## Objective

Let a consumer show `Input`, `SelectTrigger`, and `Textarea` as loose text that is edited in place, without a border at rest.

## Context

- In `0.11.0` the three components always draw a border and a background.
- KZ-E11-T09 is the first consumer. DS-E02-T09 published `Textarea` and `ToggleGroup` and left this variant out of its scope.

## Decisions

- 2026-11-29, owner: the Kaizen activity editor shows its fields as loose text, like a ghost input.

## Inputs

- `src/components/input/index.tsx`, `src/components/select/index.tsx`, and `src/components/textarea/index.tsx` — current classes.
- `src/components/button/index.tsx` — the existing `ghost` variant.
- `docs/decisions/0006-mira-component-recipes.md` — rules for a difference from the Mira recipes.
- `docs/governance/base-mira-catalog.md` — where each difference from a recipe is recorded.

## Deliverables

- `variant="ghost"` in `Input`, `SelectTrigger`, and `Textarea`, with the current look as the default.
- Tests and stories for the variant.
- The difference recorded in the Mira catalog, and a minor Changeset.

## Subtasks

- [ ] Record the variant as a difference from the Mira recipes.
- [ ] Add the variant: no border or background at rest, a background on hover, and the focus ring on keyboard focus.
- [ ] Keep the invalid, disabled, and forced-colors states visible.
- [ ] Add the tests, the stories, and the Changeset.

## Validation

- `npm run ci` and `npm run test:storybook` pass.
- The stories of the variant are checked in the light and dark themes and with forced colors.

## Acceptance criteria

- [ ] `Input`, `SelectTrigger`, and `Textarea` accept `variant="ghost"`, and no default story changes.
- [ ] A ghost field shows the focus and invalid states in the light and dark themes.
- [ ] A published version of `@fradelli/ui` has the variant.

## Out of scope

- The activity editor, which KZ-E11-T09 builds.

## Result

Not started.
