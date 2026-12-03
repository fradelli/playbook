---
id: PB-E03-T15
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T12]
---

# Align the viewer visual details with the design system

## Objective

The roadmap viewer uses color only for status, priority, focus, and project, the way the design system intends, and clicking a header tab shows no scroll bar.

## Context

- A yellow `ring-2 ring-primary` outline marks active tasks on task chips and Kanban cards, so the primary color reads as a selection.
- The Kanban shows "waits for…" in the BLOCKED red, and the `ACTIVE` link of the `Projects` tab uses the primary color, unlike the other links.
- Tasks waiting for a dependency fade to 50% on a chip and to 60% on a Kanban card.
- The focused map node draws a 5 px primary stroke instead of the design system focus color.
- Nothing tells the projects apart at a glance.
- The header nav has `overflow-x-auto`, which also makes the vertical axis scrollable; the `active:translate-y-px` that `NavigationItem` takes from the button moves the pressed tab 1 px down, and a vertical scroll bar appears.

## Decisions

- 2026-12-03, maintainer: create this task and deliver it in one pull request.
- 2026-12-03, maintainer: the P0 badge stays as it is.
- 2026-12-03, maintainer: project colors are purple for Design system, cyan for Kaizen, orange for Suna, and pink for Playbook. They are palette hues that do not compete with the status colors (neutral, blue, yellow, red, green, rose) or the primary yellow. Card backgrounds stay neutral.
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

- [ ] Remove the active-task outline from `TaskChip` and the Kanban cards, the "Yellow outline" line from the Matrix legend, and `activeTaskIds` if nothing else reads it.
- [ ] Show the Kanban "waits for…" text in the muted text color, as in Epic and Projects.
- [ ] Give the `ACTIVE` link of the `Projects` tab the normal text color of the other links.
- [ ] Fade waiting tasks the same way on `TaskChip` and on Kanban cards.
- [ ] Draw the focused map node with the design system `focus-ring` color, thinner than today and still clearly visible.
- [ ] Keep the P0 badge as it is.
- [ ] Show a `ColorSwatch` in the project color before the project name at the top of Home and `Projects` items, in the project filter buttons, in the Kanban group headings, and in the task panel; group the active tasks of the `Projects` tab under one heading per project.
- [ ] Add `overflow-y-hidden` to the header nav and vertical room to its list, so no vertical scroll bar appears and the tab focus ring is not cut; keep horizontal scrolling at 390 and 320 px.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass, and `npm run typecheck` and `npm run build` pass in `viewer`.
- `rg -n "ring-primary|activeTaskIds|Yellow outline" viewer/src` finds nothing.
- Browser at desktop, 390 px, and 320 px on Home, `Projects`, Matrix, Kanban, Map, a task page, and the task panel: `document.documentElement.scrollWidth <= innerWidth`, and the project swatches show where this task lists them.
- Click each header tab and move through them with Tab: no vertical scroll bar appears on the nav, and the focus ring stays visible.
- Focus a map node with the keyboard and see the `focus-ring` stroke.

## Acceptance criteria

- [ ] No active-task outline remains in the viewer.
- [ ] Red appears only for BLOCKED, and the primary color does not mark plain links or selection.
- [ ] Waiting tasks fade the same way everywhere.
- [ ] The focused map node uses the design system focus color.
- [ ] Each project shows its color swatch before its name in the places listed in Subtasks, with neutral card backgrounds.
- [ ] Clicking or tabbing through the header tabs shows no vertical scroll bar, and the tabs still scroll sideways at 390 and 320 px.
- [ ] No page scrolls horizontally at 320 or 390 px.

## Out of scope

- The P0 badge, the status colors, and the map lane colors.

## Result

Not started.
