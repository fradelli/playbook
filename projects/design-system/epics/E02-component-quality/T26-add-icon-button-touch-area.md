---
id: DS-E02-T26
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
external: [Maintainer merges the version PR]
---

# Add a 44 px touch area to the icon sizes of Button

## Objective

A person who uses a finger can press any icon-only `Button` in an area of 44 × 44 px, and the button keeps its current look.

## Context

- Read in the code of `0.14.0` on 2026-12-30. The icon sizes measure 20, 24, 28, and 32 px, and none has a larger area for touch.
- An `icon-touch` size existed and left with the Mira recipes. `README.md` and `docs/governance/persistent-status-validation.md` still name it.
- `docs/governance/iconography.md` says that the application owns the touch target size. This task changes that rule for `Button`.
- Kaizen will change text buttons to icons in KZ-E10-T17.

## Decisions

- 2026-12-30, owner: every icon-only button has a touch area of 44 px, and the design system provides it.

## Inputs

- `src/components/button/index.tsx` — `buttonVariants`, sizes `icon`, `icon-xs`, `icon-sm`, and `icon-lg`.
- `src/components/button-group/index.tsx` — buttons without a gap, where two areas would overlap.
- `src/stories/components/button/Button.stories.tsx` — the `IconSizes` story.
- `docs/governance/iconography.md` and `docs/governance/shared-ui-style.md` — the rules about touch.
- `README.md` and `docs/governance/persistent-status-validation.md` — the mentions of `icon-touch`.

## Deliverables

- The touch area in `src/components/button/index.tsx`, only for a coarse pointer and without a change in layout.
- A story in `Button.stories.tsx` that presses outside the visible box and inside the area.
- The four documents of Inputs in agreement with the code.
- A minor Changeset.

## Subtasks

- [ ] Write the story and see it fail.
- [ ] Add the area to the icon sizes. Check that a `className` with `relative` or `absolute`, as Kaizen uses, does not remove it.
- [ ] Define what happens between neighbors closer than 44 px: the area of one button never covers the visible box of another.
- [ ] Correct the documents, add the Changeset, and publish the version.

## Validation

- `npx vitest run --project storybook src/stories/components/button` passes, with the new story and the existing ones.
- `npm run ci` passes in GitHub CI.

## Acceptance criteria

- [ ] With a coarse pointer, a press 20 px from the center of an isolated `icon` button activates it.
- [ ] With two `icon` buttons side by side, a press on the visible box of each one activates that one.
- [ ] The visible size of each icon size is the same as before.
- [ ] No document of the package names `icon-touch` as an available size.
- [ ] The version with the change is on public npm.

## Out of scope

- The text sizes of `Button`.
- The adoption in Kaizen, which is KZ-E10-T17.

## Result

Not started.
