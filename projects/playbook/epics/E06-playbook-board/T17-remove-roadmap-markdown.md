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
- `package.json` and `.github/workflows/roadmap-check.yml` — the commands to change.

## Deliverables

- The repository without `projects/<project>/epics/`, the project indexes, `ACTIVE.md`, `OVERVIEW.md`, `operations.json`, and `viewer/`.
- The checks that remain, for skills, business rules, profiles, and links.
- `README.md` with the board as the entry.

## Subtasks

- [ ] Confirm that no document outside the roadmap links to a removed file, or point the link to the board.
- [ ] Separate the checks that stay from `scripts/roadmap-check.mjs`.
- [ ] Remove the files, scripts, tests, and setting that lose their use.

## Validation

- Every remaining npm command and CI job passes.
- A link check finds no link to a removed file.
- Business rules, profiles, and brand kits still open in the board.

## Acceptance criteria

- [ ] No epic or task file is left in `main`.
- [ ] The tag `roadmap-markdown-final` opens the last Markdown version.
- [ ] No remaining script reads a removed file.
- [ ] `viewer/` does not exist.

## Out of scope

- Business rules, brand kits, and project profiles, which stay in Git.

## Result

Not started.
