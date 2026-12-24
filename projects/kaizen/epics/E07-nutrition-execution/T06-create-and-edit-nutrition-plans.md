---
id: KZ-E07-T06
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T09]
---

# Create and edit nutrition plans

## Objective

Let a person create a nutrition plan in the app, edit it, and choose the active one.

## Context

- The import from `data/nutrition/` ends, and no other import replaces it. Without this task, a new account has no way to get a nutrition plan.
- Training plans already follow this pattern: the save use case from KZ-E06-T29 and the editor from KZ-E06-T31.

## Decisions

- 2026-12-21, owner: this task is approved, as proposed by KZ-E17-T07 with `P2`.
- 2026-12-22, owner: the screen design is approved, from the clickable prototype. A plan can be saved with a name only; activation needs a day type with a meal that has an option. The active plan can be edited, and the saved version applies right away.
- 2026-12-22, owner: the editor offers ready-made, named meals, from breakfast to the late supper, and the person picks which ones they have. The list is fixed: a meal with another name cannot be added.
- 2026-12-22, owner: the product rules are closed for the first version, and development continues.

## Inputs

- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` (KZ-E17-T07, not published yet) — the map of account data.
- `docs/plans/nutrition/E07.md` — epic plan.
- `docs/product/P0.md` — nutrition rules.
- `prisma/models/nutrition.prisma` — the tables after KZ-E17-T09.
- `src/features/training/application/` and `src/app/plans/training-plan-actions.ts` — the save pattern to follow: one transaction, a repeat-safe key, and an expected revision.
- `messages/pt-BR.json` and `messages/en.json` — message catalogs.

## Expected behavior

- Without a plan, the nutrition page offers to create one.
- A plan has a name, day types, meals in order, and options with quantity and unit. A time, an energy range, and notes are optional.
- The editor offers Café da manhã, Lanche da manhã, Almoço, Lanche da tarde, Jantar, and Ceia. Picking one adds the meal with only its name.
- The app shows an absent value as absent. It never guesses calories, nutrients, or equivalent foods. Calories and macronutrients from a food table follow the product rules of the [epic](README.md) and are not part of this task.
- Saving stores the whole plan. A concurrent edit keeps what the person typed and offers the newer plan.
- Editing a plan does not change what a recorded meal shows as planned.
- A plan written by the person is not shown as reviewed by a professional.

## Deliverables

- An approved screen design for the editor.
- Use cases and Server Actions to create, edit, and activate a nutrition plan in the workspace.
- The editor and the empty state, in Portuguese and English.
- Tests and a Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Get the owner's approval of the screen design.
- [x] Add the rules and the use cases.
- [x] Add the editor, the empty state, and the activation.
- [x] Add messages, tests, and the CHANGELOG entry.

## Validation

- Unit tests cover the plan rules, and integration tests cover repeated and concurrent saving with two workspaces.
- A browser test creates a plan, activates it, reloads, edits it, and finds the change, on phone and desktop widths.
- `pnpm run ci` passes, including the integration tests on a throwaway database.

## Acceptance criteria

- [x] A workspace without a plan can create, save, reopen, edit, and activate one.
- [x] A person can pick meals from the ready-made list and choose which ones belong to each day type.
- [x] A plan is visible and editable only in its workspace.
- [x] A meal recorded before an edit still shows what was planned at that time.
- [x] A plan without an energy range or times can be saved, and the app invents no value for them.

## Out of scope

- Importing a plan: it no longer exists, by the owner's decision of 2026-12-22.
- A food database, intake calculation, prescription, or diagnosis.

## Result

Done on 2026-12-23: [Kaizen PR #136](https://github.com/fradelli/nextjs-kaizen-app/pull/136), squash-merged into `developer` as `dce6b6a`; all CI checks passed on the merged head. Planning in playbook PR #145.

- The owner approved the screen design. The screens were checked in a browser with synthetic data, on phone and desktop widths and by keyboard.
- A save that would leave the active plan without a day type, meal, and option is refused.
- The migration has not been applied to a real database.
