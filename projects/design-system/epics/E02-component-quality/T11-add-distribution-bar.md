---
id: DS-E02-T11
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: [DS-E02-T10]
---

# Add a stacked distribution bar

## Objective

Publish a bar that shows how a total is divided between named parts.

## Context

- The roadmap viewer draws this bar by hand on the overview and epic pages.
- The Mira catalog has no recipe for this bar. The `chart` recipe adds `recharts`.
- DS-E02-T10 changes the same registration files, so it finishes first.

## Decisions

- 2026-12-01, maintainer: build the bar with package tokens as a recorded exception to the Mira recipes, without `recharts`.

## Inputs

- `docs/governance/shared-ui-style.md` — "Recipe source" and "Semantic colors".
- `docs/governance/component-admission.md` — "Required checklist".
- `docs/governance/base-mira-catalog.md` — "Color swatch", the record of a custom primitive.
- `src/components/color-swatch/index.tsx` — palette names and tokens.
- `package.json` — `exports`.
- `scripts/validate-package.mjs` — `expectedFiles` and the `--entrypoints` list.
- `src/testing/public-exports.test.ts` and `src/testing/client-boundaries.test.ts` — reviewed lists.
- `fradelli/playbook: viewer/app.js` — `stackedBar` and `statusLegend`, the behavior to replace.

## Expected behavior

- The width of each segment is its share of the total, and a part with zero has no segment.
- The legend shows the label and the count of each part as text.
- The consumer supplies the label, the count, and the palette color of each part.
- A total of zero shows the empty text that the consumer supplies.

## Deliverables

- `src/components/distribution-bar/` with a public subpath and a test.
- `src/stories/components/distribution-bar/DistributionBar.stories.tsx`.
- The admission record in `docs/governance/base-mira-catalog.md`, with the exception and its reason.
- A minor Changeset.

## Subtasks

- [x] Answer the admission checklist, and record why the bar is a fundamental primitive.
- [x] Add the component with the palette names of ColorSwatch.
- [x] Test the segments, the legend, the accessible name, and the zero total.
- [x] Register the subpath in `package.json`, `scripts/validate-package.mjs`, and the two lists under `src/testing/`.

## Validation

- `npm run ci` passes, including `pack:check` with the new subpath.
- The story at 390 and 320 px has no horizontal page scroll.
- `git diff origin/main -- package.json` adds no entry under `dependencies`, `devDependencies`, or `peerDependencies`.

## Acceptance criteria

- [x] `npm pack --dry-run` lists the declarations and the module of the component.
- [x] A test covers each line of "Expected behavior", and no width is `NaN` or infinite with a total of zero.
- [x] Every count is readable without color, in text or in the accessible name.
- [x] The source has no task status, project name, or other product term.

## Out of scope

- Axes, tooltips, animation, and other chart types.
- The status names and the order of the viewer, which stay in the consumer.

## Result

Done on 2026-12-02 in `fradelli/design-system` PR #38 (`08c2394`).

- `@fradelli/ui/distribution-bar` with source, unit tests, and four stories, built with the ColorSwatch palette and no new dependency. Minor Changeset; release pending in PR #36.
- CI `Validate package` passed on the pull request. Unit tests cover the segment widths, no segment for a zero part, the legend text, the consumer colors, the accessible name, and the empty text for a zero total.
- The four stories measured no horizontal scroll at 390 and 320 px in the built Storybook.
- The catalog records the bar as a custom fundamental primitive and an exception to the Mira recipes.
