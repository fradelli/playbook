---
id: KZ-E00-T28
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Update the local playbook path

## Objective

Make Kaizen resolve the shared playbook clone from the project-grouped local workspace.

## Authorization

On 2026-12-13, the owner approved planning and implementing this task immediately through the fast track.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — sections "Section for `CLAUDE.md` and `AGENTS.md`" and "Local workspace".
- `CLAUDE.md` — sections "Playbook" and "Git and validation".

## Deliverables

- `CLAUDE.md` with the playbook main-checkout path and the local governance index path for the grouped workspace.

## Subtasks

- [ ] Update the playbook clone path relative to the Kaizen main checkout.
- [ ] Update the `PLAYBOOK_INDEX_PATH` example to use the same clone.
- [ ] Verify both paths resolve to the local playbook checkout from the Kaizen main checkout.

## Validation

- Run `pnpm docs:check` and `git diff --check`.
- Search `CLAUDE.md` for `../../playbook` and confirm that no old local path remains.
- Resolve both documented paths from the Kaizen main checkout and confirm that they reach `pb/playbook` and its Kaizen index.
- Record that `pnpm exec prettier --check CLAUDE.md` already fails on `origin/developer`; do not expand this path-only task into a full-file reformat.

## Acceptance criteria

- [ ] The Playbook section points from the Kaizen main checkout to `../../pb/playbook`.
- [ ] The local governance example points to `../../pb/playbook/projects/kaizen/README.md`.
- [ ] No existing checkout or worktree is moved or copied.

## Out of scope

- Changing Suna, the design system, application behavior, or product tasks.
- Moving existing checkouts or worktrees.

## Result

Not started.
