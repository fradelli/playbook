---
id: PB-E02-T12
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Define the local workspace layout

## Objective

Every local checkout and manual worktree of a Fradelli repository sits in the folder of its project, so agents find the playbook clone and place new worktrees in the same way on every machine.

## Inputs

- `standards/general/playbook-integration.md` — sections "Section for `CLAUDE.md` and `AGENTS.md`" and "Local setup".
- `README.md` — section "Local workspace".
- `docs/agents/rules.md` — section "Changing this repository".
- `docs/agents/workflows/start-task.md` — step 3.

## Deliverables

- A "Local workspace" section in `standards/general/playbook-integration.md`, the only source of the layout and of the worktree placement rule.
- Playbook paths in the integration table and the `additionalDirectories` example that follow the layout.
- Links to that section from `README.md`, `docs/agents/rules.md`, `docs/agents/workflows/start-task.md`, and `standards/README.md`.

## Subtasks

- [x] Write the layout and the worktree placement rule in the integration standard.
- [x] Update the relative playbook paths and the local setup example.
- [x] Replace the README tree with a link, and link the rule where agents create worktrees.
- [x] Search the repository for the old layout and `git worktree add` examples, and change only the affected references.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`.
- Resolve each relative path in the integration table from the main checkout of its repository in the new layout, and check that it reaches `pb/playbook`.
- Search with `rg` for `../playbook`, `suna/apps`, `kaizen/nextjs-kaizen-app`, and `worktree add`, and check that each remaining match is unaffected.

## Acceptance criteria

- [x] The integration standard defines `ds/`, `kz/`, `pb/`, and `su/` as the folders that hold the checkouts and manual worktrees of each project.
- [x] A manual worktree goes in the folder of its project and never directly in `fradelli/` or in an unrelated folder, and the rule sets no required worktree name.
- [x] Tool-managed worktrees, such as those of Codex in `.codex/worktrees`, stay where the tool puts them, without junctions or copies in the workspace.
- [x] Existing worktrees are never moved automatically.
- [x] The integration table gives `../../pb/playbook` for every project repository, and no other document repeats the layout.

## Out of scope

- Moving existing checkouts or worktrees on any machine.
- Changing project repositories. `fradelli/nextjs-kaizen-app: CLAUDE.md` still points to `../../playbook` in its Playbook section and in `PLAYBOOK_INDEX_PATH`; a Kaizen task updates both. The design system names no local path, and the Suna repositories copy the new path when SU-E00-T01 and SU-E00-T02 connect them.
- The stack profiles of PB-E02-T02.

## Result

Merged on 2026-12-13 in PR #116 (`52e1b29`). Its status stayed `READY` until 2026-12-28, when each criterion was checked on `main` at `be37226`.

- The section "Local workspace" holds the layout and the worktree rule, and the other documents link to it.
- From the seven main checkouts, the path of the integration table reaches `pb/playbook`.
- CI passed on the pull request. No independent review is recorded.
