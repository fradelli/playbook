---
id: PB-E03-T08
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T07, DS-E01-T06, DS-E02-T09, DS-E02-T10, DS-E02-T11, DS-E02-T12]
---

# Use design system components in the roadmap viewer

## Objective

Every interface component of the roadmap viewer, the tooltip included, is a `@fradelli/ui` component.

## Context

- The viewer is plain JavaScript. It takes tokens from the design system, but its buttons, badges, cards, tables, selects, switches, progress, and `kbd` are copies in `viewer/styles.css`.
- Its tooltips are the native `title` attribute, in `statusBadge`, `priorityMark`, and `taskChip` of `viewer/app.js`.
- `@fradelli/ui` ships React components that need React 19 and a Tailwind CSS 4 build.
- The page code is about 1,300 lines (`app.js`, `map.js`, `markdown.js`, `icons.js`) and 1,200 of CSS. The server, the data generator, and `npm run roadmap:check` do not depend on it.

## Decisions

- 2026-11-29, maintainer: every component of the playbook comes from the design system. Priority `P3`.
- 2026-11-29, maintainer: install the package without a token; DS-E01-T06 makes it possible.
- 2026-11-29, maintainer: rewrite the page in React. The viewer may need installed packages and a build; `npm run roadmap:check` may not.
- Implementation choice: build with Vite after PB-E03-T07, preserving existing routes; new operational features follow the contract task sequence.

- Use the exact public release that includes all four design system prerequisites. Verify its declarations and anonymous installation before starting the migration.
- Use the existing gates and manual browser checks.

## Inputs

- `viewer/app.js`, `viewer/map.js`, `viewer/markdown.js`, `viewer/icons.js`, `viewer/live.js`, `viewer/index.html`, and `viewer/styles.css` — the page to replace.
- `viewer/server.mjs`, `viewer/start.mjs`, and `viewer/watch-changes.mjs` — how the page is served and reloaded.
- `docs/decisions/roadmap-visual-map.md` — the approved design from PB-E03-T07.
- `scripts/design-system-check.mjs` and `.github/workflows/design-system-check.yml` — the pinned tag to compare.
- `README.md` — section "Roadmap viewer".
- `docs/decisions/playbook-operational-dashboard-brief.md` — "15. Confirmed live update requirement": preserve automatic updates and verify served-checkout changes during the React migration.
- `fradelli/design-system: README.md` — sections "Tokens and Storybook" and "Components".
- `fradelli/design-system: src/components/tooltip/index.tsx` — the tooltip API.

## Deliverables

- A component table in the `Result`: each viewer component, its `@fradelli/ui` component, or the reason that none exists.
- The page in React, with exact versions in a `package.json` and lockfile of its own under `viewer/`.
- `scripts/design-system-check.mjs` and its tests, comparing the installed version with the latest release.
- `README.md` with the new setup.

## Subtasks

- [ ] Map each viewer component to the design system, and propose a `DS-` task to the maintainer for each one it lacks, such as the segmented control and the search box.
- [ ] Set up Vite, Tailwind CSS, and the package under `viewer/`, with `npm run roadmap:view` as the only command after the install.
- [ ] Rewrite the pages one at a time, the tooltip first, keeping every route.
- [ ] Remove the copied component styles.
- [ ] Keep the live reload and the `--host` option; preserve automatic data/UI updates, server restart on its assigned port, and browser reconnection when the served checkout changes.

## Validation

- `npm run roadmap:check` and `npm test` pass without the viewer packages.
- `npm run roadmap:view` opens every route with no console error.
- Pointing at and focusing a task chip shows the `@fradelli/ui` tooltip.
- The pages at 390 and 320 px have no horizontal scroll.

- Verify the scenarios in the brief section "15. Confirmed live update requirement" in an isolated worktree: data, UI, server/generator, pull/merge, and compatible branch changes update the existing page automatically; manifest/bootstrap changes expose any required action.

## Acceptance criteria

- [ ] `rg -n "title=" viewer --glob '!node_modules'` finds no native tooltip on a status, priority, or task chip.
- [ ] Every row of the component table names a `@fradelli/ui` component or an exception that the maintainer approved.
- [ ] `npm run roadmap:check` runs in a fresh clone with no install.
- [ ] Installing the viewer needs no token.

- [ ] The live update scenarios pass without manual page refresh for supported changes; dependency/bootstrap exceptions identify any required install or restart.

## Out of scope

- The SVG drawing of the map, which is not a component of the design system.
- New pages, which belong to the tasks of PB-E03-T07.

## Risks

- The viewer stops working with no installed packages, which PB-E03-T04 required. The maintainer accepted this with the rewrite.
- The Mira migration (DS-E03) changes recipes. Pin an exact version and update it in its own pull request.

## Result

Not started.
