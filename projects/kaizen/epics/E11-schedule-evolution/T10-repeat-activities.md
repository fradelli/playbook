---
id: KZ-E11-T10
epic: KZ-E11
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E11-T09]
---

# Repeat common activities

## Objective

Let a common activity repeat by a rule and let a change reach one occurrence or that occurrence and the following ones.

## Context

- Workout projection does not implement general recurrence.
- The conceptual model already defines the identity of an occurrence by its original date.

## Decisions

Owner, 2026-11-29:

- "Repeat" opens these options, described from the activity date: every day, every weekend day, every week, every 2 weeks, every month on the day, every month on the weekday position, every year, and custom.
- "Custom" opens a dialog with the interval, the unit, the weekdays, and the end: never, on a date, or after a number of times. The dialog keeps Cancel and Done.
- Changing a recurring activity, including its color and its deletion in the context menu, asks "only this one" or "this one and the following". The product rules already use these two scopes.

Proposal:

- Store the rule in the iCalendar `RRULE` format.

## Inputs

- `docs/architecture/MODELO-CONCEITUAL-DA-AGENDA.md` — occurrences and exceptions.
- `docs/plans/agenda/AJUSTES-DA-AGENDA.md` — section "Plano vigente, consulta semanal e alterações diárias".
- `docs/product/telas/agenda-regras-de-produto.md` — section 5.
- `src/features/schedule/application/schedule-range.ts` — range read by the grid.
- `src/features/schedule/data/schedule-writer.ts` — writes.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections that the `CLAUDE.md` table requires for React, mutations, and the database.

## Deliverables

- The recurrence contract: rule, occurrence identity, exceptions, split of a series, and history.
- A migration for rules and exceptions, with rollback.
- Occurrences projected in the range read, and the commands with scope.
- The repeat button, its options, the custom dialog, and the scope dialog, in the editor and in drag gestures.
- The rule and its text as code with no dependency on schedule components, so that sleep can reuse them.

## Subtasks

- [ ] Write the contract and confirm it with the owner, including linked items of a repeated activity.
- [ ] Add the rule code with its tests.
- [ ] Add the migration, the projection, and the commands.
- [ ] Build the options and the dialogs.
- [ ] Ask the scope on edit, drag, color, and delete; nothing is written when the dialog is closed.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- Rule tests cover day 31, leap years, the fifth weekday, month and year changes, and each kind of end.
- Opening a week writes nothing.

## Acceptance criteria

- [ ] Each option and the custom dialog create the dates that their text describes.
- [ ] "Only this one" keeps the other occurrences, and "this one and the following" keeps the past and earlier individual exceptions.
- [ ] An occurrence moved to another week appears once, when only one of the weeks is loaded.
- [ ] A series with no end does not store future occurrences.

## Out of scope

- Recurrence of to-dos and time records, which stay in KZ-E11-T07.
- The sleep cycle component and the external calendars.

## Rollback

Revert the pull request and run the down migration. Series become single activities; exceptions are listed before it runs.

## Result

Not started.
