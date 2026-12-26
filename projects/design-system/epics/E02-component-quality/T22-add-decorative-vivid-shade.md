---
id: DS-E02-T22
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add a decorative vivid shade to every category color

## Objective

Give each of the 17 category colors a `vivid` shade for gradients and illustrations, with a recorded rule that keeps it out of components.

## Context

- ADR 0009 gives every category color the same six shades. None of them is saturated enough for artwork.
- Ink (`#151515`) on `vivid` misses 4.5:1 for indigo (3.43), purple (3.90), and blue (4.37), so the shade cannot carry text in every color.

## Decisions

- 2026-12-26, owner: `vivid` is only decorative. Text, controls, status, and component states do not use it.
- 2026-12-26, owner: record the rule, show the shade in Storybook, create this task, and open the pull request.
- 2026-12-26, owner: merge when CI is green and publish the version. SemVer minor.

## Inputs

- `tokens/primitives.json` and `tokens/semantic.dark.json` — `color` and `color.category`.
- `src/styles/styles.css` — the `@theme` category names.
- `src/stories/foundations/Foundations.stories.tsx` — the `Colors` story.
- `src/tokens/tokens.test.ts` — the token checks.
- `docs/decisions/0009-complete-category-palette.md` — the six-shade rule.

## Deliverables

- `color.category.<name>.vivid` for the 17 colors, the `primitive.color.vivid` group, the regenerated `src/styles/tokens.generated.css`, and the Tailwind CSS theme names.
- The `Colors` story with the seven shades and the usage rule.
- `docs/decisions/0010-vivid-shade-for-artwork.md`, which supersedes the six-shade rule of ADR 0009.
- A README section and a minor Changeset.

## Subtasks

- [ ] Add the primitives, the semantic tokens, and the theme names, and regenerate the CSS.
- [ ] Update the story and the token tests.
- [ ] Record the ADR, the README section, and the Changeset.

## Validation

- `npm run tokens:check` passes and the diff of `src/styles/tokens.generated.css` removes no line.
- `npm run test:unit` passes, with a test that every category has `vivid`.
- The `Colors` story passes in Chromium and shows seven shades for 17 colors.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [ ] Each of the 17 colors has `--fd-color-category-<name>-vivid` and the Tailwind CSS theme name `category-<name>-vivid`.
- [ ] Every token value published in `0.10.0` is unchanged.
- [ ] No file under `src/components/` or `src/lib/` references a `vivid` token.
- [ ] ADR 0010 states where `vivid` is allowed and where it is not.

## Out of scope

- A use of `vivid` in a component or an application.
- The upgrade of Kaizen, Suna, and the other consumers.

## Result

Not started.
