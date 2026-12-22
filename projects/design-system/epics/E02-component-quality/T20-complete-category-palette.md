---
id: DS-E02-T20
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Complete the category palette and add four colors

## Objective

Give every design system color the same six shades and add coral, lime, indigo, and magenta.

## Context

- `tokens/primitives.json` holds two families: eight colors with `solid`, `subtle`, and `border`, and five pastels with `100`, `300`, `400`, and `600`. `gold` holds `100`, `300`, and `600` of yellow.
- The pastels have no `color.category.*` token, so consumers read primitives.
- ADR 0001 fixes the palette at eight colors.

## Decisions

- 2026-12-22, owner: every color has `100`, `300`, `solid`, `600`, `border`, and `subtle`. No published value or public token name changes.
- 2026-12-22, owner: the pastels keep `400`, and `solid` is equal to it. The gold names stay, and the yellow `100`, `300`, and `600` are equal to them.
- 2026-12-22, owner: the shade recipe is `subtle` 13% solid over `#141416`, `border` 60.5% solid over `#0B0B0C`, `600` 75% solid over black, and `300` and `100` as lighter OKLCH tints of the same hue.
- 2026-12-22, owner: approved values of the new colors, in the order `100`, `300`, `solid`, `600`, `border`, `subtle`:
  - coral: `#F2C6B6` `#F1A084` `#F08D6A` `#B46A50` `#965A45` `#312421`;
  - lime: `#E5F2C9` `#C5DC8F` `#B6D16E` `#899D53` `#728347` `#292D21`;
  - indigo: `#B5BBE1` `#959EE5` `#868FE7` `#656BAD` `#555B90` `#232431`;
  - magenta: `#E5C5E6` `#DB9FDE` `#D58CDA` `#A069A3` `#855989` `#2D242F`.
- 2026-12-22, owner: the new colors get no role. The owner decides roles later.
- 2026-12-22, owner: plan and implement now, as `READY` with `P1`, and merge when CI is green. SemVer minor.
- This delivery also covers [DS-E02-T04](T04-add-semantic-pastel-tokens.md).

## Inputs

- `tokens/primitives.json` and `tokens/semantic.dark.json` — `color` and `color.category`.
- `src/styles/styles.css` — the `@theme` category names.
- `src/lib/palette.ts` — the map that ColorSwatch and DistributionBar read.
- `src/stories/foundations/Foundations.stories.tsx` — the `Colors` story.
- `src/tokens/tokens.test.ts` and `src/tokens/contrast.test.ts` — the token checks.
- `docs/decisions/0001-shared-design-system-foundation.md` — "Colors".

## Deliverables

- The six shades of the 17 colors in `tokens/primitives.json`, and `color.category.*` tokens for each one in `tokens/semantic.dark.json`.
- The regenerated `src/styles/tokens.generated.css` and the theme names in `src/styles/styles.css`.
- `src/lib/palette.ts` reading only semantic tokens, with the four new names.
- The `Colors` story with every color and shade.
- An ADR that supersedes the eight-color palette of ADR 0001, and a minor Changeset.

## Subtasks

- [x] Complete the primitives and the semantic tokens, and regenerate the CSS.
- [x] Add the theme names and the palette names.
- [x] Update the story and the tests.
- [x] Record the ADR and the Changeset.

## Validation

- `npm run tokens:check` passes and the diff of `src/styles/tokens.generated.css` removes no line.
- `npm run test:unit` passes, with tests for complete shades, unchanged values, and contrast.
- The `Colors` story passes in Chromium and shows 17 colors.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] Each of the 17 colors has the six shades as `--fd-color-category-<name>-<shade>` and as a Tailwind CSS theme name.
- [x] Every value published in `0.9.0` for the 13 existing colors and gold is unchanged.
- [x] Ink on `solid` and foreground text on `subtle` reach 4.5:1 for every color.
- [x] `src/lib/palette.ts` references no primitive token and accepts coral, lime, indigo, and magenta.
- [x] No role, status, or control token references a new color.

## Out of scope

- A role for a new color.
- A package release.

## Result

Done on 2026-12-22: [design system PR #43](https://github.com/fradelli/design-system/pull/43), merged into `main` as `b1b5ed1`; planning in playbook PR #135 (`fb07786`).

- The 17 colors have the six shades in `--fd-color-category-<name>-<shade>` and in the Tailwind CSS theme. The generated CSS only gained lines.
- `src/lib/palette.ts` reads only semantic tokens and accepts the four new names. ADR 0009 supersedes the eight-color palette.
- Lowest contrast: ink on `solid` 6.17:1 (indigo); foreground text on `subtle` 12.64:1 (yellow).
- 135 unit tests and the Foundations stories passed locally; the Colors story has no horizontal scroll at 1280, 390, and 320 px. `npm run ci` passed on the pull request and on `main`.
- Not released: the Changeset waits in version PR #42. The owner still has to give the new colors a role.
