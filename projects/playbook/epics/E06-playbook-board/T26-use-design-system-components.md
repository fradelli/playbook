---
id: PB-E06-T26
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T09]
---

# Use the design system components in the board pages

## Objective

The board pages use the components of `@fradelli/ui` where it has one, so the filters open the list of the design system and not the one of the browser.

## Context

On 2026-12-29 the owner saw that the filters open the list of the browser, asked for the change, and asked to look for other places first. The pages already take every control from the package. These places draw by hand something that the package has:

| Place | Today | Component |
| --- | --- | --- |
| Filters of Work | `NativeSelect` | `Select` |
| Accounts, history, and result while they load | A line of text | `LoadingRegion` and `Skeleton` |
| Item that does not exist, in the panel | A line of text | `Alert` |
| Conditions and history of an item | A box with a border | `Item` |
| Part of Now without items | A box with a border | `Empty` |
| Form of the details of an item | A box with a border | `Card` |

## Decisions

- The first delivery kept `NativeSelect` in the item, the panel, and the confirmation. `Sheet` and `AlertDialog` of `@fradelli/ui` 0.11.0 open a native modal `<dialog>`, and `Select` put its list behind it and without clicks, as a browser check confirmed.
- On 2026-12-29 the owner asked to fix the cause in the design system, to put there what the board and the Kaizen schedule share when a person drags, and to use the new version in this same task. `@fradelli/ui` 0.12.0 has both, so every choice of the board is now a `Select`.
- The owner also decided that Kaizen does not install 0.12.0 yet.
- The sortable lists stay in the board, because no other product has them.
- The board column keeps its own box. `Card` changes the border under the pointer, and the column uses the border to show where a dragged card goes.

## Inputs

- `standards/frontend/component-reuse.md` — the search order and the evidence.
- `board/README.md` — section "Structure of the pages".
- `board/web/src/features/work/` — the places of the table above.
- `board/api/src/Board.Api/WebApp/WebAppSetup.cs` — the content policy.

## Deliverables

- `board/web/src/components/shared/select-field/select-field.tsx`, with the `Select` of the design system.
- The other places of the table, with their component.
- The exact style of `Select` in the content policy, and `board/README.md` with both changes.
- `@fradelli/ui` 0.12.0 in the board, with `Select` in every choice and `@fradelli/ui/drag-and-drop` in the board view.
- `standards/frontend/drag-and-drop.md`, with the module of the design system.

## Subtasks

- [x] Change the filters of Work to `Select`.
- [x] Change the other places of the table.
- [x] Change the browser tests that need a native select.
- [x] Install `@fradelli/ui` 0.12.0, and take the drag settings from it.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A browser test opens a filter and chooses an option by mouse and by keyboard, at 390 px and 1280 px, without an error of the content policy.

## Acceptance criteria

- [x] Every filter of Work opens the list of the design system, and the longest option is not cut.
- [x] A filter opens, changes, and closes by keyboard.
- [x] Each place of the table uses its component.
- [x] The selects of the item, in its page and in the panel, and of the confirmation open the list of the design system over the panel and the confirmation.
- [x] Escape closes only the list, the confirmation, or the panel on top.
- [x] A card moves by mouse, touch, and keyboard as before.

## Out of scope

- The update of Kaizen to `@fradelli/ui` 0.12.0.

## Result

Delivered in two parts. The first is merged, and the second waits for the merge.

- **First part** ([playbook#208](https://github.com/fradelli/playbook/pull/208)): the filters use `Select`, and the other places of the table use their component.
- **Design system** ([design-system#56](https://github.com/fradelli/design-system/pull/56)): `Sheet`, `AlertDialog`, and `Popover` use Base UI, and `@fradelli/ui/drag-and-drop` holds the shared drag settings. Version 0.12.0 is on public npm.
- **Second part** ([playbook#211](https://github.com/fradelli/playbook/pull/211)): the board installs 0.12.0, every choice uses `Select`, and the board view takes its drag settings from the package.

**Left for later:** the update of Kaizen to 0.12.0, by a decision of the owner.
