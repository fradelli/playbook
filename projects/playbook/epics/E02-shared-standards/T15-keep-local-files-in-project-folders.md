---
id: PB-E02-T15
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Keep local files in the project folders

## Objective

Every local file that is not a repository sits in the folder of its project or in a temporary folder, and a finished task leaves none of its temporary files behind, so the workspace root holds only the project folders and the workstation notes.

## Context

PB-E02-T12 placed the checkouts and the manual worktrees, but said nothing about other local files. On 2026-12-14 the workspace root held seven CI logs and a folder of downloaded recipes from finished design system tasks, and a folder of pipeline reports; the Kaizen folder held two folders with only installed dependencies. No rule told agents where to write these files or to remove them when the task finished.

## Authorization

On 2026-12-14, the owner approved planning and implementing this task immediately through the fast track.

## Inputs

- `standards/general/playbook-integration.md` — section "Local workspace".
- `docs/agents/workflows/finish-task.md` — step 4 and "Done when".
- `README.md` — section "Local workspace".

## Deliverables

- A "Local files" subsection in the "Local workspace" section of `standards/general/playbook-integration.md`, the only source of the placement of local files.
- A cleanup of the temporary files of the task in step 4 of `docs/agents/workflows/finish-task.md`.
- The `README.md` summary of the local workspace naming local files.

## Subtasks

- [x] Write the rules for the workspace root, lasting local files, and temporary task files in the integration standard.
- [x] Add the removal of the temporary files of the task to the `finish-task` workflow.
- [x] Update the `README.md` summary.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`; each passes.
- Search with `rg` for `_local/`, and check that only the integration standard defines where local files go.

## Acceptance criteria

- [x] The integration standard says that the workspace root holds only the project folders and `local-references.md`.
- [x] The integration standard places a lasting local file of one project in `_local/` of its project folder, and a temporary task file in the temporary folder of the session or in `_local/<ID>/`.
- [x] The `finish-task` workflow removes the temporary files of the task and keeps any file needed to finish or explain the delivery.
- [x] Moving or deleting an existing local file stays the owner's decision.

## Out of scope

- Moving or deleting local files on any machine.
- Moving the project folders, which stay at the depth that PB-E02-T12 defined.

## Result

Merged on 2026-12-14 in PR #121 (`46ea801`). Its status stayed `READY` until 2026-12-28, when each criterion was checked on `main` at `be37226`.

- The section "Local files" defines the workspace root, `_local/`, and the temporary files. `finish-task` removes the temporary files of the task.
- Only the integration standard defines where local files go.
- CI passed on the pull request. No independent review is recorded.
