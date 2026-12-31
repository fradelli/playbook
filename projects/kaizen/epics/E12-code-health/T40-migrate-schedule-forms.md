---
id: KZ-E12-T40
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T36, KZ-E10-T15]
---

# Migrate the task and name forms of the schedule to React Hook Form

## Objective

Scheduling a task, and naming a task or list, shows the reason of an error at its field.

## Context

- `todo-scheduling-editor` shows one message for the whole form and disables "Salvar" while there is an error. KZ-E12-T36 migrates `reservation-editor`, which has the same rules.
- `inline-name` shows only "Tentar novamente" after a failure and silently returns to the old name when the text is empty.
- KZ-E11-T09 replaces the activity editor of the schedule with a panel that saves each change. Migrating the current one would be thrown away.

## Decisions

- 2026-12-30, owner: the activity editor of the schedule adopts the form standard inside KZ-E11-T09, not here.

## Inputs

- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard.
- `docs/decisions/FORMS.md` — created by KZ-E12-T36.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Client Components" and "Server Actions".
- `src/features/schedule/ui/components/` — `todo-scheduling-editor/`, `inline-name/`, `schedule-clock/`, and `schedule-select/`.
- `src/features/schedule/ui/schedule-intent.ts` — the interval rules and their error codes.
- `src/features/schedule/application/schedule-command.ts` — the schemas of the commands.
- `src/components/shared/editable-text/` and `src/features/training/ui/hooks/use-training-name-save/` — the names edited in place in the lists of programs.

## Deliverables

- The form that schedules a task, with a schema that calls `validateIntent`, each error code tied to the field that solves it.
- `inline-name` and `editable-text` with their error at the field, and the same limits as the server.
- Texts in both languages, tests, and `CHANGELOG.md`.

## Subtasks

- [ ] List every error code of `validateIntent` and its field.
- [ ] Migrate the form that schedules a task and keep "Salvar" available while a field is wrong.
- [ ] Migrate the names, keeping Enter, Escape, leaving the field, and the focus return.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.
- Manual check at 375 and 1280 px, by keyboard, offline, and with a refused save.

## Acceptance criteria

- [ ] An end before the start marks the end time, and correcting either time clears the error.
- [ ] Pressing "Salvar" with an empty date marks the date and sends nothing.
- [ ] Every error code of `validateIntent` has a test that finds its message at a field.
- [ ] A name refused by the server stays in its field with the reason.

## Out of scope

- The activity editor of the schedule (KZ-E11-T09), and the forms of a tag and of a scheduled task (KZ-E12-T36).
- Changing the interval rules.

## Rollback

Revert the pull request. The task changes no data.

## Result

Not started.
