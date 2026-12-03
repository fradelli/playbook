---
id: PB-E03-T12
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T08, PB-E03-T11]
---

# Build the operational dashboard and task panel

## Objective

The maintainer can identify active work, next work, and required actions and copy a task prompt from the React interface.

## Decisions

- 2026-11-30, maintainer: Codex implements this delivery sequence; other work remains assigned to Claude.
- 2026-12-03, maintainer: Claude delivers PB-E03-T12, PB-E03-T13, and PB-E03-T14 instead of Codex.
- 2026-12-03, maintainer: deliver this task in two pull requests: first the home, then the task panel. The task finishes after the second one merges.
- 2026-12-03, maintainer: the home shows only the four sections. Its current content (overall progress, projects, epics, and "To decide the next step") moves to a new `Projects` tab at `#/projects`.
- 2026-12-03, maintainer: each section lists its first five tasks in ranking order, with a "Show all (n)" action; the section count always shows the total.
- 2026-12-03, maintainer: `projects/playbook/operations.json` records the PB-E03-T06 second-computer check as a pending completion condition owned by the maintainer.
- Follow the PB-E03-T08 rules: every component comes from `@fradelli/ui@0.9.0`; a missing one goes to the component table in `Result` with the reason; never build a custom component that imitates a design system component; Lucide icons come only through named imports from `@fradelli/ui/lucide-icons`.

## Inputs

- `docs/decisions/roadmap-visual-map.md` — 2. Questions the home must answer; 4. Canonical data and operational conditions; 5. Task panel and graph; 6. Prompt handoff; 8. Architecture and responsibility boundaries.
- `scripts/roadmap-task-state.mjs` and `scripts/roadmap-operations.mjs` — eligibility, ranking, and conditions.
- `scripts/roadmap-task-prompt.mjs` — the prompt formatter from PB-E03-T11.
- `scripts/build-roadmap-view.mjs` — the read model published as `data.json`.
- `projects/playbook/operations.json` — the first real operational condition.
- `viewer/src/App.tsx`, `viewer/src/lib/route.ts`, `viewer/src/lib/context.ts`, and `viewer/src/data/types.ts` — routes, view state, and data types.
- `viewer/src/pages/Overview.tsx` and `viewer/src/pages/Task.tsx` — the current home and task page.
- `viewer/node_modules/@fradelli/ui/dist/components/sheet/index.d.ts`, `toast/index.d.ts`, and `textarea/index.d.ts` — the panel, feedback, and fallback APIs of the installed release.

## Deliverables

- `scripts/roadmap-home.mjs`: pure section membership with the reason of each section, used by the generator and covered by tests.
- `acceptanceCriteria` on each task of `data.json` (`null` when the section is missing), and viewer types for every field the page reads.
- The home at `#/` with the four sections, overlapping section counts, a unique total, project, status, and priority filters, text search, and filters in the URL.
- The `Projects` tab at `#/projects` with the content of the current home.
- A task panel with the fields of contract section 5, Copy prompt, Open full task, clipboard feedback, and a selectable-text fallback; the selected task in the URL.
- The component table in `Result`, and `README.md` section "Roadmap viewer" updated.

## Subtasks

- [ ] Derive section membership and reasons in `scripts/roadmap-home.mjs` and publish it with the acceptance criteria.
- [ ] Build the home with overlapping counts, the five-item limit, filters, search, and URL state; move the current home to `#/projects`.
- [ ] Add the task panel with direct task links, keeping the full task page.
- [ ] Connect the formatter to clipboard feedback and a selectable-text fallback.
- [ ] Verify keyboard use, narrow layouts, and preserved filters and selection after data updates.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- Node tests with fixtures cover overlap, the unique total, a BLOCKED task without a recorded cause, a PLANNED task with done dependencies, an unknown start condition, and a condition without an owner.
- Browser at 320 px, 390 px, and desktop on the home and the `Projects` tab, with the panel open and closed: `document.documentElement.scrollWidth <= innerWidth`, Tab, Enter, and Escape work, and focus returns to the selected task.
- Copy a prompt with clipboard access denied and over `--host` from the LAN address; `git status --porcelain` stays empty after selecting and copying.
- Edit a task file with filters set and the panel open; filters, selection, and focus stay.

## Acceptance criteria

- [ ] Home membership and counts follow the contract for active tasks awaiting attention.
- [ ] The task panel shows reasons, actions, source links, and available checkpoints.
- [ ] Selecting or copying a task changes no repository files.
- [ ] Denied clipboard access exposes selectable prompt text.
- [ ] Filters and selection survive data updates; keyboard focus works and the page has no horizontal scroll at 320 or 390 px.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Not started.
