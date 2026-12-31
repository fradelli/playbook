---
id: KZ-E12-T36
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add React Hook Form and shared field errors to Kaizen

## Objective

Kaizen has one way to build a form, in which each wrong field shows its reason before anything is sent, proven in two small forms.

## Context

- Reported on 2026-12-30: the workout screen says "4 campos precisam de ajuste antes de salvar." and marks no field. KZ-E12-T37 fixes that screen with the parts of this task.
- Read in the code on 2026-12-30: the forms use four different patterns. Only the nutrition program editor and the dialog that adds a food show an error at the field after a failed save. The schedule and activity forms rely on browser messages or on one message for the whole form.
- `zod` 4 is installed. `react-hook-form` and `@hookform/resolvers` are not.

## Decisions

- 2026-12-30, owner: use React Hook Form in every form of the app, the workout screen included, so the person sees where the error is before saving. This replaces the form half of KZ-E12-T08.

- 2026-12-30, owner: approved the recommendations below and the order of the form tasks.

- 2026-12-31, owner: the equipment environments leave the exercise picker (KZ-E06-T58), and their form was the second one of this task. The form of a scheduled task replaces it, moved from KZ-E12-T40.

1. An error shows below its field. After a failed save, a summary above the form lists each error, and choosing one goes to its field.
2. A field is checked when the person leaves it, then on each key while it is wrong. Saving checks everything.
3. The save button stays available when a field is wrong, and pressing it shows what is wrong.

## Inputs

- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard, which every form follows.
- `docs/architecture/TARGET-ARCHITECTURE.md` — sections "Stack escolhida", "Boundaries", "Organização dos componentes React", "Client Components", "Server Actions", and "Semântica e legibilidade do código".
- `docs/product/telas/guia-de-estilo.md` — the rule of `Field`, which groups label, control, help, and error.
- `src/features/nutrition/ui/components/nutrition-plan-editor/nutrition-plan-editor.tsx` — `focusFirst`, the closest behavior in the app today.
- `src/features/schedule/ui/components/tag-editor/tag-editor.tsx` — first form to migrate.
- `src/features/schedule/ui/components/reservation-editor/reservation-editor.tsx` — second form to migrate: the dates and times of a scheduled task.
- `src/features/schedule/ui/schedule-intent.ts` — the interval rules of the second form and their error codes.
- `src/features/schedule/application/schedule-command.ts` — the server rules of both forms.
- `src/components/shared/select-field/select-field.tsx` and `src/components/shared/action-message/action-message.tsx` — shared controls and messages to reuse.

## Expected behavior

| Moment | What the person sees |
| --- | --- |
| Leaves a field with a wrong value | The field is marked, and the reason shows below it. The typed text stays |
| Corrects the field | The error leaves while typing |
| Saves with errors | Nothing is sent. The focus goes to the first wrong field in screen order, and the summary shows the number of fields and one link for each |
| The server refuses a field | The same error at the same field, and what was typed stays |
| The server refuses for another reason, such as a conflict or no connection | A message for the form, never counted as a field |

## Deliverables

- `package.json` and `pnpm-lock.yaml` with exact versions of `react-hook-form` 7 and `@hookform/resolvers` 5, the majors the standard covers.
- `src/components/shared/form-field/` — label, control, help, and error, connected with `aria-invalid` and `aria-describedby`.
- `src/components/shared/form-error-summary/` — the list of errors, each with the place and the reason, that moves the focus to the field.
- One function that turns the server issues (`itemId`, `field`, `code`) into errors of the form, and separates the issues that belong to no field.
- The two forms of Inputs migrated.
- `docs/decisions/FORMS.md` with the owner decision, its entry in the catalog, and the rule in the "Client Components" and stack sections of the architecture.
- Texts in `messages/pt-BR.json` and `messages/en.json`, unit tests, and an entry in `CHANGELOG.md`.

## Subtasks

- [x] Record the decision and the rule in the documents.
- [x] Install the two packages and record how much the client JavaScript of a migrated page grows.
- [x] Build the shared field and the summary, with tests for keyboard and screen reader names.
- [x] Build the function for server issues, with tests for two issues on one field and for an issue without a field.
- [x] Migrate the two forms and remove their `useState` per field.

## Validation

- `pnpm run ci` passes.
- `rg -n "useState" src/features/schedule/ui/components/tag-editor` finds nothing.
- Manual check of both forms at 375 and 1280 px, by keyboard, in pt-BR and en, and with a refused save.

## Acceptance criteria

- [x] In both forms, leaving a required field empty marks that field and shows the reason, with no request to the server.
- [x] Saving with an error moves the focus to the first wrong field.
- [x] In the form of a scheduled task, an end before the start marks the end time, and correcting either time clears the error.
- [x] Two server issues on one field count as one field in the summary.
- [x] `docs/decisions/FORMS.md` says when a form uses React Hook Form and when a control does not.

## Out of scope

- Search boxes, filters, single switches, and buttons that send only hidden values. They have no error to show and keep their code.
- The other forms: KZ-E12-T37 to KZ-E12-T40, KZ-E12-T10, and the activity editor of the schedule in KZ-E11-T09.
- Moving the shared field to `@fradelli/ui`.

## Risks

- KZ-E10-T16 changes the dialogs, the exercise picker included. Forms inside dialogs wait for it, and this task does not run at the same time.

## Rollback

Revert the pull request. The task changes no data.

## Result

Done on 2026-12-31: [Kaizen PR #169](https://github.com/fradelli/nextjs-kaizen-app/pull/169), squash-merged into `developer` as `0fa3607`; all seven CI checks passed.

- `react-hook-form` 7.94.0 and `@hookform/resolvers` 5.9.2.
- The scripts of `/workout` grow by 16.8 kB gzip. Pages without a migrated form do not grow.
- Beyond the deliverables, `FormActions` keeps a click on a button when the error of the field just left moves the screen.
- Both forms were checked in Chromium at 375 and 1280 px, by keyboard, in pt-BR and en, with refused saves.
- The gates of `pnpm run ci` ran one by one, and the backup check ran only in the CI.

**Not checked.** A screen reader and a physical phone.

**Found, not fixed.** In `pnpm test:browser`, "the preview shows the final place, beside or inside, before the drop" also fails on `developer` without this change. "task drop, shared completion and group transfer" failed once and passed in the other runs.
