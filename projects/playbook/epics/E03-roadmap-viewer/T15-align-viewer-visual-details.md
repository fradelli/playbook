---
id: PB-E03-T15
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T12]
---

# Align the viewer visual details with the design system

## Objective

The roadmap viewer uses color only for status, priority, focus, and project, the way the design system intends, names every status with its badge, keeps page descriptions in tooltips, and shows no scroll bar when a header tab is clicked.

## Context

- A yellow `ring-2 ring-primary` outline marks active tasks on task chips and Kanban cards, so the primary color reads as a selection.
- The Kanban shows "waits for…" in the BLOCKED red, and the `ACTIVE` link of the `Projects` tab uses the primary color, unlike the other links.
- Tasks waiting for a dependency fade to 50% on a chip and to 60% on a Kanban card.
- The focused map node draws a 5 px primary stroke instead of the design system focus color.
- Nothing tells the projects apart at a glance.
- The task ID takes the color of its status, and the status badge sits apart from the ID, at the right of the card.
- The `ACTIVE` link on each active task card reads like a status, and interface texts name statuses in capitals (`IN_PROGRESS`, `READY`).
- Epic and task pages highlight the `Home` tab although their breadcrumb starts at `Projects`.
- The header nav has `overflow-x-auto`, which also makes the vertical axis scrollable; the `active:translate-y-px` that `NavigationItem` takes from the button moves the pressed tab 1 px down, and a vertical scroll bar appears.

## Decisions

- 2026-12-03, maintainer: create this task and deliver it in one pull request.
- 2026-12-03, maintainer: the P0 badge uses the red `destructive` Badge variant instead of the primary yellow, to show urgency without yellow; `@fradelli/ui@0.9.0` has no orange Badge variant. P1 to P3 labels stay as they are. This replaces the earlier decision to keep the P0 badge.
- 2026-12-03, maintainer: pages of one level show no breadcrumb, which only repeated the title; nested pages keep it.
- 2026-12-03, maintainer: the Kanban orders its columns Planned, Ready, Blocked, In progress, Done, Cancelled; only the Kanban changes, and the Matrix keeps its order.
- 2026-12-03, maintainer: Blocked is lilac across the viewer instead of red: the status bar and its legend, the map dots, and the status badge. `StatusBadge` in `@fradelli/ui@0.9.0` has no lilac tone, so the Blocked badge paints the neutral tone with the design system lilac tokens, in one place, as a recorded exception. DS-E02-T13 adds the tone to the design system, and PB-E03-T16 replaces the exception with it. Red is left only for the P0 badge.
- 2026-12-03, maintainer: add items 9 to 17 to this task and pull request: a neutral task ID everywhere, status badges wherever a status is named, one `ACTIVE.md` link per project, and page descriptions in tooltips.
- 2026-12-03, maintainer: project colors are sky for Design system, cyan for Kaizen, orange for Suna, and pink for Playbook. They are palette hues that do not compete with the status colors (neutral, blue, yellow, lilac, green, rose) or the primary yellow. Card backgrounds stay neutral. Design system started purple and moved to sky when Blocked became lilac, because purple read as the same color.
- Follow the PB-E03-T08 rules: every component comes from `@fradelli/ui@0.9.0`; a missing one goes to the component table in `Result` with the reason; never build a custom component that imitates a design system component; Lucide icons come only through named imports from `@fradelli/ui/lucide-icons`.

## Inputs

- `viewer/src/components/pieces.tsx` — `TaskChip`, `ProjectFilter`, `TextLink`.
- `viewer/src/components/Header.tsx` — the `Roadmap sections` nav.
- `viewer/src/components/TaskPanel.tsx` — the panel header.
- `viewer/src/pages/Home.tsx`, `viewer/src/pages/Projects.tsx`, `viewer/src/pages/Kanban.tsx`, and `viewer/src/pages/Matrix.tsx`.
- `viewer/src/lib/roadmap.ts` — `STATUS_COLOR` and `createIndex`.
- `viewer/src/styles.css` — `.map-node:focus-visible .map-ring`.
- `viewer/node_modules/@fradelli/ui/dist/lib/palette.d.ts` and `viewer/node_modules/@fradelli/ui/dist/styles.css` — palette names and the `focus-ring` token.

## Deliverables

- The eight visual details below, fixed in `viewer/src/`.
- One project color map in `viewer/src/lib/roadmap.ts`, where a new project adds its color.
- The component table in `Result`.

## Subtasks

- [x] Remove the active-task outline from `TaskChip` and the Kanban cards, the "Yellow outline" line from the Matrix legend, and `activeTaskIds` if nothing else reads it.
- [x] Show the Kanban "waits for…" text in the muted text color, as in Epic and Projects.
- [x] Give the `ACTIVE` link of the `Projects` tab the normal text color of the other links.
- [x] Fade waiting tasks the same way on `TaskChip` and on Kanban cards.
- [x] Draw the focused map node with the design system `focus-ring` color, thinner than today and still clearly visible.
- [x] Show the P0 badge in the red `destructive` Badge variant; P1 to P3 labels stay as they are.
- [x] Show a `ColorSwatch` in the project color before the project name at the top of Home and `Projects` items, in the project filter buttons, in the Kanban group headings, and in the task panel; group the active tasks of the `Projects` tab under one heading per project.
- [x] Add `overflow-y-hidden` to the header nav and vertical room to its list, so no vertical scroll bar appears and the tab focus ring is not cut; keep horizontal scrolling at 390 and 320 px.
- [x] Show the task ID in one neutral badge variant everywhere, keeping the waiting fade, the CANCELLED strike-through, and the status in its tooltip; in Home items, the `Projects` active tasks, and `TaskRow`, put the status badge on the ID line, in the order ID, priority, status, title.
- [x] Link "Open ACTIVE.md", with a file icon, once in each project heading of the `Projects` active tasks, instead of an `ACTIVE` link on each card.
- [x] Show the status as a `StatusBadge` in the Kanban column titles and the Matrix column headings; the status bar legend, the map legend, and the Home status select keep their form.
- [x] Show the "Waiting for" notice of the task page in the neutral `Alert`.
- [x] Highlight the `Projects` header tab on epic and task pages.
- [x] Write "Branch: `<branch>`" in the task page header instead of "active on".
- [x] Show the status of a task result in the header search as a status badge; epics and documents keep their kind as text.
- [x] Move the descriptions of the Home sections and of the Home, Matrix, Map, and Kanban headers into a design system `Tooltip` opened by an `Info` button after the title, keeping the drawing legends visible.
- [x] Name a status in interface text with its status badge, never with the raw value; text that comes from roadmap files stays as it is.
- [x] Render the `PageHeader` breadcrumb only for a path of two or more levels.
- [x] Order the Kanban columns Planned, Ready, Blocked, In progress, Done, Cancelled, without changing the shared `statusOrder` of the generator.
- [x] Make Blocked lilac in `STATUS_COLOR`, the map dots, and the status badge, painting the badge with the design system lilac tokens in one place; move the Design system swatch to a hue that does not read as lilac; create DS-E02-T13 and PB-E03-T16.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- `rg -n "ring-primary|activeTaskIds|Yellow outline" viewer/src` finds nothing.
- Browser at desktop, 390 px, and 320 px on Home, `Projects`, Matrix, Kanban, Map, a task page, and the task panel: `document.documentElement.scrollWidth <= innerWidth`, and the project swatches show where this task lists them.
- Click each header tab and move through them with Tab: no vertical scroll bar appears on the nav, and the focus ring stays visible.
- Focus a map node with the keyboard and see the `focus-ring` stroke.
- Open each Info tooltip with the pointer and with Tab; at 320 px it stays inside the screen.
- Search a task in the header and pick a result with the arrow keys and Enter.

## Acceptance criteria

- [x] No active-task outline remains in the viewer.
- [x] Red appears only for the P0 badge, and the primary color does not mark plain links or selection.
- [x] Waiting tasks fade the same way everywhere.
- [x] The focused map node uses the design system focus color.
- [x] Each project shows its color swatch before its name in the places listed in Subtasks, with neutral card backgrounds.
- [x] Clicking or tabbing through the header tabs shows no vertical scroll bar, and the tabs still scroll sideways at 390 and 320 px.
- [x] No page scrolls horizontally at 320 or 390 px.
- [x] The task ID is neutral everywhere, and the status shows as a badge on the ID line of Home, `Projects`, epic, and task lists, or in the ID tooltip elsewhere.
- [x] Each project heading of the `Projects` active tasks links to its `ACTIVE.md` once.
- [x] Every status named in the interface appears as a status badge, except the drawing legends and the status select.
- [x] Epic and task pages highlight the `Projects` tab, and the task page header says "Branch:".
- [x] Descriptions open from an Info button with the pointer and the keyboard, a screen reader reads them, and the drawing legends stay visible.
- [x] Pages of one level start with their `h1` and no breadcrumb; nested pages keep the breadcrumb.
- [x] The Kanban shows Blocked before In progress; Done and Cancelled still appear only with their switch.
- [x] Blocked is lilac in the status bar, its legend, the map dots, and the status badge, the badge reaches AA contrast, and the Design system swatch does not read as lilac.

## Out of scope

- The P1 to P3 labels, the status colors other than Blocked, and the map lane colors.
- The Matrix column order.

## Result

Done. PR #88 merged on 2026-12-03 (`c6efd62`, items 1 to 20) and PR #89 merged on 2026-12-03 (`36ed2e5`, Blocked in lilac, DS-E02-T13 and PB-E03-T16 created); CI passed on both. Final gates: `npm run roadmap:check` (282 tasks), `npm test` (174), `npm run skill:check`, `git diff --check`, and viewer `typecheck` and `build`; `rg -n "ring-primary|activeTaskIds|Yellow outline" viewer/src` finds nothing.

- Browser at 1280, 390, and 320 px on Home, the task panel, `Projects`, Matrix, Kanban, Map, documents, an epic, and tasks: `scrollWidth` fits, and no console error.
- Header: clicking and tabbing through the six tabs keeps the nav 34 px tall with no vertical scroll bar and a whole focus ring; it still scrolls sideways at 390 and 320 px.
- Map: a focused station shows a 3 px `focus-ring` stroke. Info tooltips open with the pointer and Tab, are linked by `aria-describedby`, and stay inside the screen at 320 px.
- Blocked: lilac in the status bar, legend, map dots, and badge, with 12.56:1 text contrast; the Design system swatch moved from purple to sky.

| Piece | @fradelli/ui |
| --- | --- |
| Project swatch | `color-swatch` (sky, cyan, orange, pink; neutral for a project without a color) |
| Project filters | `toggle-group` items with `color-swatch` |
| Header tabs | `navigation-item`, nav with `overflow-y-hidden` |
| Map station focus | `focus-ring` token and the `fd-focus-managed` opt-out |
| Task ID | `badge`, outline variant |
| Status beside the ID, column headers, search results, status in sentences | `status-badge` |
| Blocked status | Exception: `status-badge` painted with the lilac tokens in `STATUS_BADGE_CLASS` (`pieces.tsx`), because 0.9.0 has no lilac tone; DS-E02-T13 and PB-E03-T16 correct it |
| P0 | `badge`, destructive variant |
| Open ACTIVE.md | `button` (link variant) with the Lucide `FileText` icon |
| Description tooltips | `tooltip` with a ghost icon button and the Lucide `Info` icon |
| Waiting for notice | `alert`, default variant |

No component is missing from 0.9.0; the lilac badge tone is the one recorded exception.
