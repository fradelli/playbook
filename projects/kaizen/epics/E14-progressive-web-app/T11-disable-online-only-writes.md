---
id: KZ-E14-T11
epic: KZ-E14
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E14-T03, KZ-E14-T06, KZ-E14-T07]
---

# Disable online-only writes without a connection

## Objective

Show that a write needs a connection before the user tries it, and keep what was typed.

## Inputs

- `docs/plans/pwa/OFFLINE-MAP.md` — every `online-only` row of "Built actions".
- `src/app/workout/training-actions.ts` and `src/app/workout/schedule-actions.ts` — actions to cover.
- `src/features/schedule/ui/components/schedule-interactions/schedule-interactions.tsx` — gestures.
- `src/features/schedule/ui/components/schedule-activity-editor/` — activity editor.
- `src/features/training/ui/components/training-day-page/` — workout forms.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- Offline, gestures, editors, and workout corrections are disabled with a short reason that a screen reader announces.
- When the connection drops with an editor open, the editor stays open with its values and can be saved when the connection returns.

## Deliverables

- The disabled state for every `online-only` action, in Portuguese and English.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] List each control that calls an `online-only` action.
- [ ] Disable the controls and the gestures offline, with the reason.
- [ ] Keep the values of an open editor when the connection drops.
- [ ] Record the change in `CHANGELOG.md`.

## Validation

- Unit tests cover each control offline and an editor open during a connection drop.
- Keyboard gestures are also disabled offline.
- `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass.

## Acceptance criteria

- [ ] Offline, no `online-only` control sends a request.
- [ ] Each disabled control shows the reason in Portuguese and English.
- [ ] An editor open when the connection drops keeps its values.

## Out of scope

- The offline notice of an `online-only` page, which KZ-E14-T03 adds.

## Result

Not started.
