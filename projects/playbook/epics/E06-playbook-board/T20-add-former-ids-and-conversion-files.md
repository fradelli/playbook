---
id: PB-E06-T20
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T07]
---

# Add the old IDs and the conversion files to the roadmap import

## Objective

The import can give items a new ID, epic, title, and text from an approved file, and the old ID still finds the item.

## Inputs

- `docs/decisions/playbook-board.md` — sections "Reorganization" and "Import".
- `board/README.md` — how the import and its report work.

## Deliverables

- The `former_key` table.
- The format of `board/conversion/<project>.json`, described in `board/docs/conversion.md`, and its check.
- The import and its comparison, which apply the files.

## Subtasks

- [ ] Refuse a file with a repeated new ID, an unknown old ID, a parent of another project, or a changed text in a `DONE` item.
- [ ] Join and split items as the file says.
- [ ] Set the project counter after the highest new ID.
- [ ] Find and open an item by its old ID, and show that ID on the item.
- [ ] List the items without a row, and each difference that the file caused.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, and `npm test` pass.
- Import twice with a test file that renames, moves, joins, and splits items; both imports give the same rows.
- Import without a file; the result is the same as before this task.

## Acceptance criteria

- [ ] The address and the search of an old ID open the item with the new ID.
- [ ] Both old IDs of two joined items open the same item.
- [ ] A dependency on an old ID points to the item with the new ID.
- [ ] CI fails when a conversion file breaks a rule of its format.
- [ ] The report separates the differences caused by a conversion file from the others.

## Out of scope

- The content of the files: PB-E06-T21 to PB-E06-T25.

## Result

Not started.
