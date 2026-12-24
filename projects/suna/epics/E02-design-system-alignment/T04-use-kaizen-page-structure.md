---
id: SU-E02-T04
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E02-T01]
---

# Use the page structure of Kaizen

## Objective

The header, the navigation, and the page width of Suna match Kaizen on desktop and on phones.

## Context

- Kaizen has one header, with icon links on the right on desktop and a bottom bar with the same icon links on phones.
- Suna has a side bar with text on desktop, a bottom bar with icons and text, and a drawer for Organizations.

## Decisions

- 2026-12-24, owner: Suna follows exactly the design pattern of Kaizen, in everything.
- 2026-12-24, owner: the pull request shows Suna beside Kaizen and waits for the owner before the merge.

## Inputs

- `src/components/shared/app-shell/` — the public, player, and Organization shells.
- `src/components/shared/area-placeholder/` and `src/components/shared/page-state/` — the shared states.
- `fradelli/nextjs-kaizen-app: src/components/shared/` — `app-shell`, `page-layout`, `page-header`, `control-tooltip`, and `page-state`.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — section "Content pages — 2026-12-15".

## Deliverables

- `src/components/shared/` with the structure of Kaizen in the three shells, and with the shared page pieces that the screens need.
- `docs/frontend/sandicts-mobile-navigation.md` and `sandicts-mvp-visual-system.md` in the same folder, with the new navigation.

## Subtasks

- [ ] Build the header and the navigation after Kaizen.
- [ ] Keep the account menu, the context switcher, and the Organization areas reachable.
- [ ] Add the page layout and the page header.

## Validation

- The lint, type, test, build, and end-to-end commands of `package.json` pass.
- Browser at 1280, 390, and 320 px, beside the same Kaizen structure.

## Acceptance criteria

- [ ] The header, the navigation, and the page width have the sizes and positions of Kaizen.
- [ ] Every destination stays reachable by keyboard and has an accessible name.
- [ ] No page scrolls horizontally.

## Out of scope

- The content of each screen, which is SU-E02-T05.
- New product behavior.

## Result

Not started.
