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

- [x] Map each viewer component to the design system, and propose a `DS-` task to the maintainer for each one it lacks, such as the segmented control and the search box.
- [x] Set up Vite, Tailwind CSS, and the package under `viewer/`, with `npm run roadmap:view` as the only command after the install.
- [x] Rewrite the pages one at a time, the tooltip first, keeping every route.
- [x] Remove the copied component styles.
- [x] Keep the live reload and the `--host` option; preserve automatic data/UI updates, server restart on its assigned port, and browser reconnection when the served checkout changes.

## Validation

- `npm run roadmap:check` and `npm test` pass without the viewer packages.
- `npm run roadmap:view` opens every route with no console error.
- Pointing at and focusing a task chip shows the `@fradelli/ui` tooltip.
- The pages at 390 and 320 px have no horizontal scroll.

- Verify the scenarios in the brief section "15. Confirmed live update requirement" in an isolated worktree: data, UI, server/generator, pull/merge, and compatible branch changes update the existing page automatically; manifest/bootstrap changes expose any required action.

## Acceptance criteria

- [x] `rg -n "title=" viewer --glob '!node_modules'` finds no native tooltip on a status, priority, or task chip.
- [x] Every row of the component table names a `@fradelli/ui` component or an exception that the maintainer approved.
- [x] `npm run roadmap:check` runs in a fresh clone with no install.
- [x] Installing the viewer needs no token.

- [x] The live update scenarios pass without manual page refresh for supported changes; dependency/bootstrap exceptions identify any required install or restart.

## Out of scope

- The SVG drawing of the map, which is not a component of the design system.
- New pages, which belong to the tasks of PB-E03-T07.

## Risks

- The viewer stops working with no installed packages, which PB-E03-T04 required. The maintainer accepted this with the rewrite.
- The Mira migration (DS-E03) changes recipes. Pin an exact version and update it in its own pull request.

## Result

Done on 2026-12-03 with [PR #84](https://github.com/fradelli/playbook/pull/84), merged as `7092752`.

- The page is React and TypeScript under `viewer/src/`, built by Vite into `viewer/dist/`, with exact versions in `viewer/package.json` and its own lockfile: `@fradelli/ui` 0.9.0, React 19.3.1, Vite 8.4.1, Tailwind CSS 4.3.5, TypeScript 7.0.2.
- `npm run roadmap:view` runs `vite build --watch` and the package-free `viewer/server.mjs`; routes, `--host`, and the fixed port on restart are kept. A change to the viewer manifest, lockfile, or build configuration shows an alert with `npm ci --prefix viewer` and a restart.
- No component was missing, so no `DS-` task was proposed. `scripts/design-system-check.mjs` compares `viewer/package.json` with the npm `latest` tag without a token.
- Evidence at `a14eb35`: `npm test` 160 passed, `npm run roadmap:check` 279 tasks, `skill:check` and `git diff --check` passed; CI `Roadmap check` and `Viewer build` passed.
- A fresh clone with no install passed `roadmap:check` and `npm test`; `npm ci` in `viewer` with an empty npm user config and no token variables installed 56 packages, and `typecheck` and `build` passed.
- `rg -n "title=" viewer --glob '!node_modules'` finds nothing. Pointer and keyboard focus on a task chip and on a map node show the design system tooltip.
- Browser on overview, epic, task, matrix, kanban, map, documents, and two documents: `scrollWidth` equals the viewport at 320 and 390 px and stays inside it on desktop; no console error.
- Live scenarios in an isolated worktree: task edit, component edit, generator edit, merge, pull, and branch switch updated the open page without a manual refresh; a lockfile change showed the install and restart alert.

| Viewer component | `@fradelli/ui` |
| --- | --- |
| Header section links | `navigation-item` |
| Global search, results, and `/` hint | `combobox` (items filtered by the viewer, `filter={null}`) with `kbd` in `input-group`; the `/` shortcut stays in the viewer |
| Live state | `status-indicator` |
| Page path | `breadcrumb` (`aria-label`) |
| Project filter | `toggle-group`, single value, empty value ignored |
| Epic, lanes, and kind selects | `select` |
| Filter search fields | `field` and `input` |
| Only ready, show finished | `switch` and `label` |
| Cards, stat tiles, table of contents | `card` |
| Task rows, active blocks, kanban items, document items | `item` |
| Status | `status-badge`: PLANNED and CANCELLED neutral, READY info, IN_PROGRESS warning, BLOCKED destructive, DONE success. It has no rose tone, so CANCELLED is neutral here |
| Priority, task chip, project tag | `badge` |
| Task chip and map node details | `tooltip` (it works on the SVG nodes, so no `<title>` remains) |
| Status bar and legend | `distribution-bar` and `color-swatch`; CANCELLED is rose |
| Project and epic progress | `progress` |
| Ready and waiting callouts, viewer action | `alert` |
| Wave sections | `collapsible` |
| Matrix and Markdown tables | `table` |
| Markdown checklists | `checkbox`, read-only |
| Open in editor, Copy ID, inline links | `button` |
| Previous and next task | `pagination` (`text` and `aria-label`) |
| Empty lists, not found, load error | `empty` |
| Loading | `spinner` (`aria-label`) |
| Icons | `lucide-icons`, named imports only |
| Map drawing | Approved exception: SVG, not a design system component |
| Fradelli logo | Approved exception: image |
| Document prose (headings, paragraphs, lists, quotes, code) | `prose` since PB-E03-T16; an approved exception before it |
