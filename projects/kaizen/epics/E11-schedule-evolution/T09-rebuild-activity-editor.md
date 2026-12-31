---
id: KZ-E11-T09
epic: KZ-E11
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E11-T03, KZ-E12-T36, DS-E02-T24]
---

# Rebuild the activity editor with automatic saving

## Objective

Replace the activity form with a panel in sections that saves each change at once, can undo it, and stores data compatible with external calendars.

## Context

Checked on 2026-12-26 in `developer` (`ecbb632`):

- The editor has Cancel, Delete, and Save buttons, disabled while a write is pending. A new revision of the activity restarts the form.
- The database accepts only quarter-hour times, an activity without a time covers a single date, and `schedule-time.ts` uses a fixed `-03:00` offset.
- An activity has no description, and saving it copies the tag color over its own color.
- The web app has no sign-in until [KZ-E17](../E17-google-sign-in-and-hosting/README.md), so a calendar integration is not possible yet.

## Decisions

Owner, 2026-11-29:

- A change is saved when it is made. There is no Save, Cancel, Delete, or Add button.
- Cancel becomes Undo, in a toast and with Ctrl+Z, also for drag gestures. Delete moves to the "⋯" menu and the Delete key, with Undo.
- Selecting a period creates a draft on the grid. The draft is stored when it gets a title and discarded when the panel closes without one.
- A dialog appears only when linked items are affected, or for the recurrence scope of KZ-E11-T10.
- The panel has three sections. Section 1: type, create tag, "⋯", and name. Section 2: start, end, duration, day, all day, and repeat, with no time zone. Section 3: description.
- "All day" and "Repeat" look like one button. Clicking it expands into an all-day switch and a repeat button.
- Every entry is an activity. The tag is optional, starts empty, and its list ends with a "Create tag" button. Delivered in the current editor with KZ-E11-T03; keep it in the new panel.
- A right click on an activity in the grid opens a menu with the colors and Delete. Both follow the rule of every change: saved at once, with Undo, and a dialog only when linked items are affected.
- Fields look like loose text (ghost).
- No calendar integration now. The panel and the data are prepared for Google and Outlook.

Owner, 2026-12-30:

- The panel uses React Hook Form and the shared field errors of KZ-E12-T36. A wrong value is not saved: it stays in its field with the reason.

Proposal, to confirm with the owner before building the menu:

- A color chosen for the activity wins over the tag color, and the menu offers to return to the tag color.
- On a scheduled task, the menu offers only to remove it from the schedule, because its color comes from the block or the group.

## Inputs

- `src/features/schedule/ui/components/schedule-activity-editor/schedule-activity-editor.tsx` — current form.
- `src/features/schedule/ui/components/schedule-workspace/hooks/use-schedule-mutations.ts` — write queue, pending state, and retries.
- `src/features/schedule/ui/components/schedule-interactions/schedule-interactions.tsx` — drop and selection, from KZ-E11-T03.
- `src/features/schedule/application/schedule-command.ts` — commands.
- `src/features/schedule/data/schedule-writer.ts` — writes and receipts.
- `fradelli/playbook: standards/frontend/react-hook-form.md` and `docs/decisions/FORMS.md` — the form standard and its use in Kaizen; KZ-E12-T36 creates the second file.
- `prisma/models/agenda.prisma` — activity model and revisions.
- `docs/product/telas/agenda-regras-de-produto.md` — product rules; update them with the decisions above.
- `src/features/schedule/ui/components/todo-group/components/todo-group-menu/` — the context menu of a list, to reuse its pattern.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections that the `CLAUDE.md` table requires for React, mutations, and the database.

## Deliverables

- A context menu on grid activities, by right click, long press, and keyboard, with colors and Delete.
- The new panel on desktop and mobile, with the sections split into their own components.
- Automatic saving with a saved, saving, and failed state per field.
- Undo, with commands that restore a deleted activity and its links.
- A migration for times at any minute, time zone, all-day date intervals, the owning calendar, and the description, with rollback.
- Product rules, evidence, and changelog updated.

## Subtasks

- [ ] Install the `@fradelli/ui` version of DS-E02-T24.
- [ ] Record what automatic saving does without a connection, from the offline map of KZ-E14-T01.
- [ ] Migrate the data; keep the 15-minute step only in gestures and time suggestions.
- [ ] Build the sections; show the repeat button only when KZ-E11-T10 delivers it.
- [ ] Save on selection, and save text after a pause, on blur, and on Enter; never disable the fields.
- [ ] Keep the duration when the start changes, and restore an empty title.
- [ ] Add the draft on the grid.
- [ ] Add Undo and the restore commands.
- [ ] Add a command for the activity color; today the tag overwrites it. Build the context menu.
- [ ] Show the description, and all-day activities of several days in the untimed row.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- The migration runs on a copy with existing activities, and the rollback is exercised.
- The panel is checked at 390 and 1440 px, by keyboard, and with a failed request.

## Acceptance criteria

- [ ] The panel has no Save, Cancel, Delete, or Add button, and a reload shows every change made.
- [ ] Typing a title writes at most once per pause and continues while a write is pending; a draft with no title stores nothing.
- [ ] An end before the start shows the reason at its field and saves nothing.
- [ ] Undo reverses an edit, a drag, and a deletion, and a conflict never overwrites a newer revision.
- [ ] The context menu changes the color and deletes without opening the editor, and a right click never starts a drag.
- [ ] An activity from 10:10 to 10:50 and an all-day activity of three days keep their values after a reload.

## Out of scope

- Recurrence, which is KZ-E11-T10.
- Cut, copy, and duplicate, which are KZ-E11-T11.
- Google, Outlook, authentication, participants, conference, location, links, availability, visibility, and reminders.
- Workout and nutrition editors.

## Risks

- Until KZ-E17 requires a session, anyone with the address reads the description. The task does not change that.
- [KZ-E16](../E16-backend-migration/README.md) moves the backend to C#. The owner decides whether this migration comes before or after the schedule moves.
- Each automatic save creates a revision. The pause before saving text limits the volume.

## Rollback

Revert the pull request and run the down migration. Values with no equivalent in the old schema, such as 10:10, are listed before it runs.

## Result

Not started.
