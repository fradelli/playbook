---
id: PB-E02-T03
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T02]
---

# Migrate the general standards

## Objective

Write the general, frontend, and backend rules in `standards/`, in English, from the approved inventory.

## Decisions

- 2026-11-29, maintainer: the classes, targets, layout, and conflict decisions of `standards/INVENTORY.md` are approved. The text of each rule is reviewed in its pull request.
- 2026-11-29, maintainer: documentation follows the Kaizen form, with folders by type and the three-field header. Historical documents are not rewritten.
- 2026-11-29, maintainer: versions are exact in every `package.json`.
- 2026-12-22, owner: this task registers the `SU-` tasks that adopt the Kaizen standards, instead of PB-E01-T03.

## Inputs

- `standards/INVENTORY.md` — rows classified as general, frontend, or backend, with their target paths.
- `fradelli/nextjs-kaizen-app: docs/` — source sections listed in the inventory.
- `docs/engineering/code-semantics.md` — shared rule already here.

## Deliverables

- `standards/general/`, `standards/frontend/`, and `standards/backend/` with the migrated rules.
- `KZ-` and `SU-` tasks to replace local copies with links to the playbook, and `SU-` tasks to adopt the standards that came from Kaizen.

## Subtasks

- [ ] Translate and write each rule at its target path.
- [ ] Mark the source sections as moved, through project tasks.
- [ ] Register the project follow-up tasks.

## Validation

- Every inventory row of these classes points to a written section.
- `git diff --check` passes.

## Acceptance criteria

- [ ] No general rule exists only inside a project repository.
- [ ] Each standard that came from Kaizen and applies to Suna has an `SU-` task that adopts it, or a recorded reason to have none.

## Result

Not started.
