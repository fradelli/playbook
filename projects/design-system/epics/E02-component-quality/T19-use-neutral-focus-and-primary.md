---
id: DS-E02-T19
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Use the light neutral for the primary color and the focus ring

## Objective

Make `primary` and the focus ring use the light neutral instead of yellow, let a component set its own focus ring color, and keep the Accordion focus outline visible.

## Context

- `0.9.0` maps `color.primary`, `color.focusRing`, and `focus.color` to `primitive.color.yellow.solid`, so the default `Button`, other primary fills, and every focus ring are yellow.
- The Accordion clips overflow, so the outward shared focus outline of its trigger is hidden when closed and shows only its bottom line when open. This predates the change; the neutral color makes it more visible as a gap.
- ADR 0001 lists "Primary yellow" as a role. The owner never chose yellow as the main color.

## Decisions

- 2026-12-20, owner: `primary`, `focusRing`, and `focus.color` become `neutral.50`.
- 2026-12-20, owner: a component may set its own ring color through `--fd-ring-color`, with the neutral as fallback. Button uses its own color; inputs use neutral, and destructive when invalid.
- 2026-12-20, owner: yellow stays for the warning status, the yellow category, and the navigation tone.
- 2026-12-20, owner: SemVer minor.
- 2026-12-21, owner: include the Accordion focus fix in this task.
- 2026-12-21, owner: plan and implement now, as `READY` with `P1`.

## Inputs

- `tokens/semantic.dark.json` — `color.primary`, `color.focusRing`, and `focus.color`.
- `src/styles/styles.css` — the `--color-focus-ring` theme variable and the shared focus outline.
- `src/components/button/index.tsx` — the destructive variant focus.
- `src/stories/components/accordion/Accordion.stories.tsx` — the `Keyboard` story.
- `docs/decisions/0001-shared-design-system-foundation.md` — the "Primary yellow" role this change supersedes.

## Deliverables

- `tokens/semantic.dark.json` and the regenerated `src/styles/tokens.generated.css` with the neutral values.
- `src/styles/styles.css` reading `--fd-ring-color` with a neutral fallback, and drawing the Accordion trigger outline inward.
- `docs/decisions/0008-neutral-focus-and-primary.md` superseding the yellow primary role.
- A unit test for the token values and the fallback, and a minor Changeset.

## Subtasks

- [x] Change the three tokens and regenerate the CSS.
- [x] Read `--fd-ring-color` in the focus ring utility and the shared outline.
- [x] Set `--fd-ring-color` on the destructive Button.
- [x] Draw the Accordion trigger focus outline inward and assert it in the `Keyboard` story.
- [x] Record the ADR, the test, and the Changeset.

## Validation

- `npm run tokens:check` passes and `npm run tokens:build` reproduces the committed CSS.
- `npm run test:unit` passes, including the token contrast test.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [x] `color.primary`, `color.focusRing`, and `focus.color` resolve to `neutral.50` on `main`.
- [x] The focus ring utility and the shared outline use `--fd-ring-color` when set and the neutral otherwise.
- [x] Under keyboard focus, the Accordion trigger has a solid outline with a negative offset, closed and open, in the browser story test.
- [x] Yellow stays in the warning status, the yellow category, and the navigation tone.
- [x] The pull request carries a minor Changeset that names the visual change.

## Out of scope

- A package release.

## Result

Done on 2026-12-21: [design system PR #41](https://github.com/fradelli/design-system/pull/41), merged into `main` as `3f2054a`; planning in playbook PR #131 (`7b0ca1f`).

- `color.primary`, `color.focusRing`, and `focus.color` alias `neutral.50`; `tokens:build` reproduced the committed CSS. A unit test asserts the values and the `--fd-ring-color` fallback.
- The destructive Button sets `--fd-ring-color`; ADR 0008 supersedes the yellow primary role of ADR 0001; minor Changeset included.
- The Accordion trigger draws its outline inward: in Storybook (Chromium), computed `outline-offset: -2px`, closed and open, with a full ring on screenshots. The `Keyboard` story asserts it.
- GitHub CI passed `npm run ci` on the pull request and on the merge commit. The Release workflow opened version PR #42, which is not merged.
