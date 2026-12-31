---
id: KZ-E12-T10
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E12-T36]
external: [KZ-E10-T16 is in developer]
---

# Migrate the activity form to the approved pattern

## Objective
Rewrite the activity create and edit form with React Hook Form and the shared field errors of KZ-E12-T36, validating with the same schema as the Server Action.

## Context

`training-activity-form.tsx` has 391 lines, six `useState` calls, manual validation in `onSubmit`, and a `useMemo` that builds the published snapshot for the editor and the draft.

The form shows one message for an unavailable workout, one for the times, and browser messages for the rest. This task creates the shared schema of the activity itself, so it does not wait for KZ-E12-T04, which unifies the other schemas.

## Inputs
- `fradelli/playbook: standards/frontend/react-hook-form.md` — the whole standard.
- `docs/decisions/FORMS.md` — created by KZ-E12-T36.
- `src/app/workout/training-actions.ts` and `src/features/training/ui/lib/training-activity-editor-draft/training-activity-editor-draft.schema.ts` — the two current schemas of the activity.
- `src/features/training/ui/components/training-day-page/components/training-activity-form/` — form, schedule hook, utils, and tests.
- `src/features/training/ui/components/training-day-page/components/training-activity-editor/` — snapshot consumer.
- `docs/product/telas/guia-de-estilo.md` — field and error states.

## Deliverables
- Form on React Hook Form and one activity schema in `src/features/training/application/`, used by the form, its draft, and the Server Action.
- Integration with `useActionState` and the Server Action preserved, with no optimistic confirmation.
- Local draft and editor snapshot fed by the form state.

## Subtasks
- [ ] Create the shared activity schema.
- [ ] Migrate fields, validation, and error messages.
- [ ] Keep the draft, double-submit blocking, and reload on conflict.
- [ ] Update tests.

## Validation
- `pnpm test`, `pnpm typecheck`, and `pnpm i18n:check` pass.
- Manual check: create, edit, conflict, and draft restoration.

## Acceptance criteria
- [ ] The form does not keep one `useState` per field.
- [ ] A missing sport or an end before the start is marked at its field before saving.
- [ ] Client and server validate with the same schema.
- [ ] The existing behavior tests keep passing.

## Result
Not started.
