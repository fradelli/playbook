---
id: DS-E02-T03
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Resolve the dark variant and CSS layers

## Objective

Make the dark-only theme independent of the operating system preference and let consumer utilities override package CSS predictably.

## Context

- `src/styles/styles.css` sets `color-scheme: dark`, but components use the Tailwind `dark:` variant 29 times without `@custom-variant`, so rendering changes with the operating system theme.
- Rules live in three places: `fradelli-ui.*` layers, a generic `@layer components` that merges with the consumer layer, and unlayered rules (Button tones and the responsive modal) that beat consumer utilities.
- The base layer styles `body` and applies a global `prefers-reduced-motion` reset with `!important`; Kaizen duplicates the motion reset in `src/app/globals.css`.

## Inputs

- `src/styles/styles.css` — whole file.
- `src/components/*/index.tsx` — `dark:` classes.

## Deliverables

- `@custom-variant dark` matching the dark-only theme, or `dark:` classes removed.
- Every package rule inside a `fradelli-ui.*` layer.
- A recorded decision on the global body and motion rules.

## Subtasks

- [x] Choose between defining the dark variant and folding `dark:` values into the base classes.
- [x] Move generic and unlayered rules into layers of the package.
- [x] Decide whether body and global motion rules stay in the package.
- [x] Add a Changeset.

## Validation

- Storybook renders the same with the operating system in light and dark modes.
- `npm run test:storybook` and `npm run fixtures:check` pass.

## Acceptance criteria

- [x] Component appearance does not depend on the operating system theme.
- [x] A consumer `className` overrides package styles without `!important`.

## Result

Done on 2026-12-30, in two pull requests of the design system.

- 2026-12-29: [PR #59](https://github.com/fradelli/design-system/pull/59), merged into `main` as `b5df465` and published in `0.13.0`. `@custom-variant dark (&)` makes the `dark:` classes always apply. Seven stories, compared by pixel, look the same with the system in light and dark modes, and nothing changes on a dark system.
- 2026-12-30: [PR #64](https://github.com/fradelli/design-system/pull/64), merged into `main` as `a947c3c` and published in `0.14.0` on GitHub Packages and public npm. A class of the application replaces the style of a component without `!important`, and a story tests it on five components.
- Different from the deliverable: component styles are in `components.fradelli-ui`, a sublayer of the Tailwind layer, and not in `fradelli-ui.*`. A separate layer would need every application to declare the order before it imports Tailwind. The variables and `color-scheme` on `:root` have no layer.
- Decision on the global rules, in [ADR 0012](https://github.com/fradelli/design-system/blob/main/docs/decisions/0012-css-layers-and-global-rules.md): the `body` style and the motion reset stay in the package. The focus outline stays above the classes of the application, and `fd-focus-managed` turns it off.
- Comparison with `main` before the merge: 138 stories at 1280 and 390 pixels, at rest, with the pointer, and with the focus, have the same computed styles. The pull request lists the small differences.
- Before Kaizen and Suna update, check the classes that had no effect: in Kaizen, `confirm-dialog`, `training-activity-modal`, and `schedule-panel`; in Suna, the exit dialog of the player profile.
