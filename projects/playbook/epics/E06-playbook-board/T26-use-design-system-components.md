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

- The panel and the confirmation keep `NativeSelect`. `Sheet` and `AlertDialog` of `@fradelli/ui` 0.11.0 open a native modal `<dialog>`, and `Select` puts its list in the `body`, behind it and without clicks, as a browser check confirmed. `SelectContent` has no option to change the place.
- The page of an item keeps `NativeSelect` too, because it shows the same component as the panel.
- The board column keeps its own box. `Card` changes the border under the pointer, and the column uses the border to show where a dragged card goes.

## Inputs

- `standards/frontend/component-reuse.md` — the search order and the evidence.
- `board/README.md` — section "Structure of the pages".
- `board/web/src/features/work/` — the places of the table above.
- `board/api/src/Board.Api/WebApp/WebAppSetup.cs` — the content policy.

## Deliverables

- `board/web/src/features/work/work-filters/filter-field.tsx`, with the `Select` of the design system.
- The other places of the table, with their component.
- The exact style of `Select` in the content policy, and `board/README.md` with both changes.

## Subtasks

- [ ] Change the filters of Work to `Select`.
- [ ] Change the other places of the table.
- [ ] Change the browser tests that need a native select.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- A browser test opens a filter and chooses an option by mouse and by keyboard, at 390 px and 1280 px, without an error of the content policy.

## Acceptance criteria

- [ ] Every filter of Work opens the list of the design system, and the longest option is not cut.
- [ ] A filter opens, changes, and closes by keyboard.
- [ ] Each place of the table uses its component.
- [ ] The selects of the item, in its page and in the panel, and of the confirmation still work.

## Out of scope

- `Select` in the item, `Sheet`, and `AlertDialog`: it needs a change in `@fradelli/ui` first.

## Result

Not started.
