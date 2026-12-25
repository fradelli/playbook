---
id: DS-E02-T21
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Give components their own loading skeleton

## Objective

Publish a loading skeleton for each component that shows loaded content, so that a loading screen has the same shape as the screen that replaces it.

## Context

- 2026-12-22, owner: in Kaizen, opening a workout or going back to the training page shows a loading screen that looks nothing like the page. Each component should have its own loading component. The owner asked for this task in the design system.
- `0.9.0` had one `Skeleton`: a pulsing block that the consumer sizes by hand. A size typed in the consumer stops matching when the component changes.
- [DS-E03-T08](../E03-mira-adoption/T08-replace-loading-region.md) replaces `LoadingRegion`, which announces the loading. This task covers only the shapes.
- The work was delivered before this file reached the playbook `main`. The file was added on 2026-12-25, with the result.

## Inputs

- `src/components/skeleton/index.tsx`: the generic block.
- `src/components/card/`, `item/`, `table/`, `avatar/`, `badge/`, `button/`, `input/`, `tabs/`: first candidates.
- `src/styles/styles.css`: the `fd-text-*` classes, whose line heights a text skeleton follows.
- `src/stories/components/loading-region/LoadingRegion.stories.tsx`: loading example.

## Expected behavior

- A skeleton takes the size, spacing, radius, and border of its component from the same recipe, not from a copy of the values.
- It accepts the props that change the component's size or layout.
- A text skeleton takes the line height of its text style, so the text that replaces it does not move the page.
- A container, such as `Card`, keeps its real surface and border, with skeletons only in place of the content.
- Skeletons are hidden from assistive technology, cannot receive focus, and stop pulsing with reduced motion.

## Deliverables

- The list of components that get a skeleton, with the reason for each group left out, in `docs/governance/base-mira-catalog.md`.
- The skeletons, exported from the subpath of their component, and a text skeleton.
- A story for each one beside the loaded component, and a pattern story of a full page.
- Tests, documentation, and a minor Changeset.

## Subtasks

- [ ] Propose the list and the export names, and get the owner's approval.
- [ ] Show the owner the loading and loaded versions side by side before publishing.
- [x] Share the recipes between each component and its skeleton.
- [x] Add the stories, tests, documentation, and Changeset.

## Validation

- `npm run ci` passes.
- Storybook measurement: each skeleton has the same height as its loaded component.
- Manual check with reduced motion and a screen reader.

## Acceptance criteria

- [x] Every component in the recorded list has a skeleton with the same height as the loaded component.
- [x] A size change in a component recipe changes its skeleton without a second edit.
- [x] A full page of cards can be composed as a loading screen without a hand-typed height.

## Out of scope

- Kaizen's loading screens: [KZ-E12-T28](../../../kaizen/epics/E12-code-health/T28-match-loading-screens-to-pages.md).
- Removing `LoadingRegion`: DS-E03-T08.

## Result

Done: [design system PR #46](https://github.com/fradelli/design-system/pull/46) (`9afc8ee`) and [PR #50](https://github.com/fradelli/design-system/pull/50) (`605f14c`), merged into `main` on 2026-12-22 and 2026-12-23. Published in `0.10.0`, on public npm since 2026-12-24.

- Exports: `ButtonSkeleton`, `BadgeSkeleton`, `AvatarSkeleton`, `CardSkeleton`, `ItemSkeleton`, `InputSkeleton`, `TableRowSkeleton`, and `TextSkeleton`. Each one renders its component or reuses its recipe.
- The stories measure the height of each pair. `src/stories/patterns/PageLoading.stories.tsx` checks that the parts of a full page keep their position and height. The CI of both pull requests passed.
- PR #46 records the checks of reduced motion, the accessibility tree, and the focus order in Chromium.
- PRs #48, #49, and #51 used this ID for border and state color fixes found along the way.
- Not verified: a real screen reader. The pull requests do not record the owner's approval of the list or of the side-by-side view, so those two subtasks stay unchecked.
- Table columns follow their content and can shift when the rows load, unless the consumer sets the widths.
