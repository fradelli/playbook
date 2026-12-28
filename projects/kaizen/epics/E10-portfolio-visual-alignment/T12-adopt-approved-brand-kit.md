---
id: KZ-E10-T12
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Replace the Kaizen logo with the approved kit

## Objective

Kaizen shows the approved Aurora sphere, name, and icons everywhere the old sun appears.

## Context

- Checked on `developer` (`ecbb632`): `public/brand/kaizen-solar.png`, the old orange sun, is used in the header (`kaizen-logo.tsx`) and in the install hint (`install-hint.tsx`). The browser and home screen icons show the same sun.
- The CSS of the header logo paints a yellow disc, a moving light, and a halo over the image. Over the Aurora sphere, they would hide its gradient, and the light moves in an 11-second cycle.
- The header writes "kaizen" in Figtree 600. The approved guide asks for 800.
- `src/app/manifest.webmanifest` already lists the three icon paths of the kit with the right purposes.

## Decisions

- 2026-12-26, owner: show the new Aurora logo without added shadow, glow, halo, or light effects in any state, including hover and keyboard focus. Retain a visible focus indicator on the link.
- 2026-12-26, owner: the Aurora kit in `fradelli/playbook: brands/kaizen/` is the approved brand. The logo and its explanation belong to the project; shared colors and fonts belong to the design system.
- 2026-12-26, plan: the kit replaces the icons of [KZ-E13-T01](../E13-installable-web-app/T01-remove-icon-background.md), including its sizes and its `#000000` icon background. Tab icons stay transparent and home screen icons stay opaque.
- 2026-12-26, plan: the header keeps the name as text, with the proportions of the horizontal lockup.

## Inputs

- `fradelli/playbook: brands/kaizen/README.md` — sections "Symbol", "Name", "Motion", and "Next.js".
- `fradelli/playbook: brands/kaizen/exports/symbol/kaizen-transparent-256.png` — symbol of the interface.
- `fradelli/playbook: brands/kaizen/exports/lockup/kaizen-horizontal-on-dark-2048.png` — reference for the proportions of the header.
- `fradelli/playbook: brands/kaizen/nextjs/` — `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, and the three files of `public/icons/`.
- `src/components/shared/app-shell/components/kaizen-logo/` — `kaizen-logo.tsx` and `kaizen-logo.module.css`, the header symbol and its layers.
- `src/components/shared/app-shell/app-shell.tsx` — the header link and the name.
- `src/components/shared/app-shell/components/install-hint/install-hint.tsx` — the second use of the old image.
- `src/app/globals.css` — the static motion rule that exempts `data-kaizen-solar-layer`.
- `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`, and `public/icons/` — icons to replace.
- `src/app/manifest.webmanifest` — icon paths and purposes, read to confirm that they stay valid.

## Deliverables

- `public/brand/kaizen-symbol.png`, copied from `kaizen-transparent-256.png`, in place of `public/brand/kaizen-solar.png`.
- `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`, and `public/icons/icon-192.png`, `icon-512.png`, and `maskable-512.png`, copied from the kit.
- `KaizenLogo` with the Aurora sphere and without the yellow disc, the moving light, and the colors of the old sun.
- The header name in Figtree 800.
- The install hint with the new symbol.
- `src/app/globals.css` without the `data-kaizen-solar-layer` exemption.
- A `CHANGELOG.md` entry.

## Subtasks

- [x] Record the owner's decision about logo effects.
- [x] Copy the kit files and compare their SHA-256 with the playbook.
- [ ] Replace the header symbol and its layers, and keep at least 25% of the sphere diameter between the sphere and the name.
- [x] Change the name to weight 800 and update the install hint.
- [x] Record the change in `CHANGELOG.md`.
- [ ] Show the owner the header at 390 and 1440 px, the browser tab, and the home screen icons, beside the kit.

## Validation

- `sha256sum` of the seven copied files matches the playbook files.
- `git grep -nE "kaizen-solar|solar-(gold|halo)" -- src public` returns nothing.
- `pnpm format:check`, `pnpm lint`, `pnpm structure:check`, `pnpm typecheck`, `pnpm test`, and `pnpm build` pass.
- In the browser at 320, 390, and 1440 px, the header shows the sphere and the name in Figtree 800, with no horizontal page scroll.
- With `prefers-reduced-motion: reduce`, no layer of the logo has an animation or a transition.
- `maskable-512.png` passes the preview at <https://maskable.app> with the circle mask, with no part of the sphere cut.

## Acceptance criteria

- [x] The header, the install hint, and the browser tab show the Aurora sphere, and no file in `src/` or `public/` shows or names the old sun.
- [x] The seven image files in Deliverables are byte-identical to the kit files.
- [x] The header name has the computed font Figtree with weight 800.
- [x] The sphere remains still with no added shadow, glow, halo, or light effect at rest, on hover, and on keyboard focus. The link retains a visible focus indicator.
- [x] The owner approved the header, the tab icon, and the home screen icons.

## Out of scope

- A social image: Kaizen has none, and its pages are not indexed.
- The manifest fields, the behavior of the install hint, and the service worker.
- Old evidence and research documents that show or mention the sun.
- Changes to the kit or to `@fradelli/ui`.

## Risks

- KZ-E10-T09 also changes `src/app/globals.css` when the static motion rule moves to the design system. Coordinate that line if both are in progress.

## Result

- [Kaizen PR #151](https://github.com/fradelli/nextjs-kaizen-app/pull/151) merged into `developer` at `4ce2bf1`. All seven CI jobs and 1,054 local tests passed.
- Chrome checks at 320, 390, and 1440 px confirmed Figtree 800 and no logo effects in the resting, hover, and keyboard focus states. The seven files matched the kit by SHA-256. The maskable artwork fits the safe zone.
- [Kaizen PR #152](https://github.com/fradelli/nextjs-kaizen-app/pull/152) merged into `developer` at `82dcd5b`. The header removes 8 px between the sphere and wordmark. The targeted shell test and all seven CI jobs passed.
- The owner authorized closure after the spacing follow-up merged. Home screen icons were verified by file hash and safe-zone measurement.
