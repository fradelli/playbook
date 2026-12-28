---
id: PB-E06-T17
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: [PB-E06-T16]
external: [Owner confirms that the board replaced the Markdown in daily use]
---

# Remove the roadmap Markdown and the viewer

## Objective

The playbook keeps no second copy of the roadmap and no code that only served it.

## Inputs

- `docs/decisions/playbook-board.md` — sections "What changes and what stays" and "The move".
- `scripts/` — the files that stay, and the code that they repeat.
- `docs/engineering/code-semantics.md` — names of files and functions.
- `package.json` and `.github/workflows/roadmap-check.yml` — the commands to change.

## Deliverables

- The repository without `projects/<project>/epics/`, the project indexes, `ACTIVE.md`, `OVERVIEW.md`, `operations.json`, and `viewer/`.
- The checks that remain, for skills, business rules, profiles, and links, with names that say what each one checks.
- `scripts/` with one folder for each subject, one module for what they share, and each test next to its file.
- The board without the `import-roadmap` command, `board/conversion/`, and their CI job, because nothing exports the roadmap anymore.
- `README.md` with the board as the entry.

## Subtasks

- [ ] Confirm that no document outside the roadmap links to a removed file, or point the link to the board.
- [ ] Separate the checks that stay from `scripts/roadmap-check.mjs`.
- [ ] Remove the files, scripts, tests, and setting that lose their use.
- [ ] Move to one module what two or more scripts repeat: the ID format, the paths of the delivery contract, and the reading of frontmatter, lists, tables, and JSON.
- [ ] Rename the files and functions whose name no longer says what they do, and update every command, CI job, and document that cites them.
- [ ] Remove each `export` that no other file uses.

## Validation

- Every remaining npm command and CI job passes.
- A link check finds no link to a removed file.
- Business rules, profiles, and brand kits still open in the board.

## Acceptance criteria

- [ ] No epic or task file is left in `main`.
- [ ] The tag `roadmap-markdown-final` opens the last Markdown version.
- [ ] No remaining script reads a removed file.
- [ ] `viewer/` does not exist.
- [ ] Each ID format, contract path, and reading function is defined once in `scripts/`.

## Out of scope

- Business rules, brand kits, and project profiles, which stay in Git.

## Result

Not started.
