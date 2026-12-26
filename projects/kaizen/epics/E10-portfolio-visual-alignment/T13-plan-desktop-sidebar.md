---
id: KZ-E10-T13
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Plan the Kaizen desktop sidebar

## Objective

Define how Kaizen moves its desktop app navigation from the header to a sidebar while keeping the current mobile navigation.

## Decisions

- Owner: keep the institutional header only on the public home before sign-in.
- Owner: use Suna as the reference for the sidebar inside the desktop app.
- Owner: preserve the current Kaizen mobile navigation.
- Owner: deliver the plan only. Implementation requires a separate task.

## Inputs

- `src/components/shared/app-shell/app-shell.tsx` and `src/components/shared/app-shell/app-shell.module.css` — current shell, header placement, and responsive rules.
- `src/components/shared/app-shell/components/app-shell-navigation/app-shell-navigation.tsx` — current navigation behavior and rendering.
- `fradelli/nextjs-suna-app: src/components/shared/app-shell/player/player-shell.tsx` and `src/components/shared/app-shell/player/player-shell.styles.ts` — desktop sidebar and responsive behavior used as a reference.

## Deliverables

- `docs/plans/design-system/desktop-sidebar.md` — route and layout matrix, responsive behavior, component reuse, accessibility, rollout, and verification plan.

## Subtasks

- [ ] Inventory the current public and app layouts and the mobile navigation behavior to preserve.
- [ ] Compare the Suna player shell with Kaizen and identify the components to reuse.
- [ ] Specify the layout for the home, sign-in, and app routes, including the transition between sidebar and mobile navigation.
- [ ] Specify active links, keyboard focus order, landmarks, and responsive acceptance checks.

## Validation

- Compare the route matrix with the current Kaizen layouts and the Suna player shell.
- Review the plan at mobile, intermediate, and desktop widths. Confirm the plan covers keyboard navigation and active links.
- Check that the delivery changes planning documentation only.

## Acceptance criteria

- [ ] The route matrix places the institutional header exclusively on the public home before sign-in.
- [ ] The desktop app layout specifies a Suna-inspired sidebar and maps the existing Kaizen destinations to it.
- [ ] The mobile baseline identifies the current controls and interactions to preserve.
- [ ] The document explains how a reviewer can verify the layout and keyboard behavior before approving an implementation.

## Result

Not started.
