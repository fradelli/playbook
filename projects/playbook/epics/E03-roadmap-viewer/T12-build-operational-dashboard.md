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

- [x] Derive section membership and reasons in `scripts/roadmap-home.mjs` and publish it with the acceptance criteria.
- [x] Build the home with overlapping counts, the five-item limit, filters, search, and URL state; move the current home to `#/projects`.
- [x] Add the task panel with direct task links, keeping the full task page.
- [x] Connect the formatter to clipboard feedback and a selectable-text fallback.
- [x] Verify keyboard use, narrow layouts, and preserved filters and selection after data updates.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- Node tests with fixtures cover overlap, the unique total, a BLOCKED task without a recorded cause, a PLANNED task with done dependencies, an unknown start condition, and a condition without an owner.
- Browser at 320 px, 390 px, and desktop on the home and the `Projects` tab, with the panel open and closed: `document.documentElement.scrollWidth <= innerWidth`, Tab, Enter, and Escape work, and focus returns to the selected task.
- Copy a prompt with clipboard access denied and over `--host` from the LAN address; `git status --porcelain` stays empty after selecting and copying.
- Edit a task file with filters set and the panel open; filters, selection, and focus stay.

## Acceptance criteria

- [x] Home membership and counts follow the contract for active tasks awaiting attention.
- [x] The task panel shows reasons, actions, source links, and available checkpoints.
- [x] Selecting or copying a task changes no repository files.
- [x] Denied clipboard access exposes selectable prompt text.
- [x] Filters and selection survive data updates; keyboard focus works and the page has no horizontal scroll at 320 or 390 px.

## Out of scope

- Direct agent execution, model routing, and automatic roadmap status changes from the viewer.

## Result

Done on 2026-12-03 in three pull requests: [PR #85](https://github.com/fradelli/playbook/pull/85) refined the task and added `projects/playbook/operations.json` (`4d65ac0`), [PR #86](https://github.com/fradelli/playbook/pull/86) built the home (`d732e3a`), and [PR #87](https://github.com/fradelli/playbook/pull/87) added the task panel and prompt copy (`ac9a299`).

- `scripts/roadmap-home.mjs` decides the four sections and their reasons, and reads the acceptance criteria; the generator publishes `home`, `acceptanceCriteria`, and `prompt` on each task. Node tests in "home sections" cover overlap, the unique total, a BLOCKED task without a cause, a PLANNED task with done dependencies, an unknown start condition, and a condition without an owner.
- The home at `#/` shows the four sections with overlapping counts, five tasks each with "Show all (n)", the unique total, and project, status, priority, and search filters in the URL. The previous overview moved to the `Projects` tab at `#/projects`.
- The task panel (`viewer/src/components/TaskPanel.tsx`) shows eligibility and its reasons, the ACTIVE checkpoint, conditions with who acts, dependencies, open dependents, acceptance criteria, and source links, with Copy prompt and Open full task. The selected task stays in the URL as `?task=<ID>`; a task removed by a data update shows a notice.
- Gates at `1676fbe` (PR #87): `npm test` 165 passed, `npm run roadmap:check` 279 tasks, `skill:check` and `git diff --check` passed, `typecheck` and `build` passed in `viewer`; CI `Roadmap check` and `Viewer build` passed on both code pull requests.
- Keyboard: Enter on a task opens the panel with focus on Copy prompt; Escape closes it, removes `task` from the URL, and returns focus to the opener.
- Clipboard denied in the Browser pane (NotAllowedError) and over `--host 192.168.1.25` from the LAN address (no secure context, no `navigator.clipboard`): the panel shows the prompt selected in a read-only textarea and the toast "Copy is not available". `git status --porcelain` showed no roadmap change after selecting and copying.
- Not proven with a real clipboard: the Browser pane blocks clipboard writes, so the success path was checked with `navigator.clipboard.writeText` stubbed to resolve (one write of the prompt, toast "Prompt copied", no fallback).
- Data update with `#/?project=playbook&q=viewer&task=PB-E03-T06` and focus on Copy prompt: an edit of the task file redrew the open panel; the filters, search text, selection, and focus stayed.
- `scrollWidth <= innerWidth` at 1280, 390, and 320 px on the home with the panel open and closed, `Projects`, an epic, matrix, kanban, map, a task page, and documents; the panel takes the full width at 390 and 320 px. No console error.

| Piece | `@fradelli/ui` |
| --- | --- |
| Section cards and counts | `card`, `badge` |
| Task rows | `item`, `status-badge`, `badge`, `tooltip` |
| Project filter | `toggle-group` |
| Status and priority filters | `select` in `field` |
| Search | `field`, `input` |
| Show all, Copy prompt, Open full task, Select text, Open in editor, Open ACTIVE | `button` |
| Empty section | `empty` |
| Task panel | `sheet` |
| Removal notice | `alert` |
| Acceptance criteria | `checkbox`, read-only |
| Copy feedback | `toast` parts, portaled into the panel dialog |
| Manual-copy fallback | `textarea` in `field` |
| Icons | `lucide-icons` Copy and ExternalLink, by named import |

No component was missing from `@fradelli/ui@0.9.0`, so no `DS-` task was proposed.
