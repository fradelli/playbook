---
id: PB-E00-T09
epic: PB-E00
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Fix the module, link, and CI gaps of the playbook

## Objective

The repository follows its own rules for modules, words, links, and layout before the board web app starts.

## Decisions

- 2026-12-28: the owner approved these fixes in the fast track.
- 2026-12-28: the owner left the repeated code of `scripts/` to PB-E06-T17, which removes part of it.

## Inputs

- `docs/engineering/code-semantics.md` — names and files.
- `docs/glossary/glossary.yaml` — the entry `owner`.
- `fradelli/dotnet-kaizen-api: docs/architecture.md` — section "Modules", the rule of one folder for each module.
- `scripts/roadmap-check.mjs` — the folders whose links it reads.
- `.github/workflows/board-ci.yml` — the jobs of the board.

## Deliverables

- `board/api/src/Board.Infrastructure/Roadmap/` with the importer.
- A CI job that exports the roadmap and tries its import.
- `npm run roadmap:check` reading the links of `docs/`.
- `README.md` and `docs/agents/rules.md` with the current layout.
- `.gitattributes` with one line ending for every text file.
- PB-E06-T04 with the folders and the lint of `board/web/`, and PB-E06-T17 with the organization of `scripts/`.

## Subtasks

- [x] Move the importer files, and change their namespace.
- [x] Add the CI job, and run it also when `scripts/` changes.
- [x] Include `docs/` in the link check, with a test.
- [x] Update the layout and the history in `README.md`.
- [x] Replace "maintainer" with "owner" in the rules and standards.
- [x] Add the line ending rule for every text file.
- [x] Change PB-E06-T04 and PB-E06-T17.

## Validation

- Run the build, format, and test commands listed in `board/README.md`; each passes.
- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Run the commands of the new CI job against an empty local database; the trial reports 0 differences.
- Rename a field in the exported file and run the trial again; it fails.

## Acceptance criteria

- [x] `Board.Infrastructure/Work/` holds only the mapping of the work tables.
- [x] CI fails when the importer cannot read the file of `scripts/export-roadmap.mjs`.
- [x] `npm run roadmap:check` fails on a broken relative link in `docs/`.
- [x] `git grep -i maintainer -- docs/agents standards README.md` finds nothing.
- [x] `git ls-files --eol` shows no text file without an `eol=lf` rule, except the brand kit variants.

## Out of scope

- The repeated code of `scripts/` and `viewer/`: PB-E06-T17.
- The Portuguese documents: PB-E02-T10.
- The condition kind `maintainer` in `operations.json`, because the glossary does not change names in code.

## Result

Delivered in PR #199 (`2ffc161`), in the fast track.

- **Module:** the importer is in `Board.Infrastructure/Roadmap/`, and `Work/` holds only the mapping.
- **CI:** the job `Board roadmap import` passed. Locally, its commands imported 51 epics and 452 tasks with 0 differences, and a renamed field made the import exit with code 1.
- **Checks:** `roadmap:check` with `docs/`, `skill:check`, `npm test` (229), and the board tests (51 unit and 68 integration) passed.
- **Other tasks:** PB-E06-T04 has the folders and the lint of `board/web/`, and PB-E06-T17 has the organization of `scripts/`.
- **Review:** no independent review ran.
