---
id: KZ-E11-T11
epic: KZ-E11
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E11-T10]
---

# Copy, cut, and duplicate activities

## Objective

Let the user copy, cut, paste, and duplicate an activity from the context menu and the keyboard.

## Decisions

- 2026-11-29, owner: these options come after the menu of KZ-E11-T09.

## Inputs

- `src/features/schedule/ui/components/schedule-card/schedule-card.tsx` — card with the context menu of KZ-E11-T09.
- `src/features/schedule/application/schedule-command.ts` — commands.
- `docs/product/telas/agenda-regras-de-produto.md` — linked items and recurrence.

## Deliverables

- Cut, copy, paste, and duplicate in the menu, with Ctrl+X, Ctrl+C, Ctrl+V, and Ctrl+D.
- Product rules for linked items and for one occurrence of a series.

## Subtasks

- [ ] Confirm with the owner what happens to linked items and to an occurrence of a series.
- [ ] Add the commands and the menu items.
- [ ] Choose the destination of a paste by pointer and by keyboard.

## Validation

- `pnpm run ci` and `pnpm test:browser` pass.

## Acceptance criteria

- [ ] A duplicate and a paste create a new identity and keep the title, duration, tag, color, and description.
- [ ] A cut changes nothing until the paste, and Undo reverses each action.
- [ ] The shortcuts do not act while the user edits text.

## Out of scope

- Copying between Kaizen and other applications.

## Result

Not started.
