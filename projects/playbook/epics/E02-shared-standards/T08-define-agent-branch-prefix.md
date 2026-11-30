---
id: PB-E02-T08
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T07]
---

# Define the branch prefix per agent

## Objective

Every task branch starts with the name of the agent that creates it.

## Context

The standards allow only `claude/`, and Codex also works on Fradelli tasks, starting with the Suna documentation.

## Decisions

- 2026-11-29, maintainer: Claude branches use `claude/` and Codex branches use `codex/`.
- 2026-11-29, maintainer: this task and its adoption tasks have priority `P1`.

## Inputs

- `standards/general/pull-requests.md` — section "Branch".
- `standards/general/branches-and-releases.md` — branch names in the table and the hotfix steps.
- `standards/general/playbook-integration.md` — section "Status changes from another repository".
- `CLAUDE.md` — sections "Changing this repository" and "Branches, commits, and PRs".
- `.claude/skills/update-roadmap/SKILL.md` — section "5. Commit".

## Deliverables

- The five files in Inputs with the `<agent>/<ID>-<description>` form.
- Adoption tasks KZ-E00-T24, SU-E00-T01, and SU-E00-T02.

## Subtasks

- [x] Replace the fixed prefix in the five files.
- [x] Create the adoption tasks.

## Validation

- `rg -n "claude/<" CLAUDE.md standards .claude/skills` finds nothing.
- `npm run roadmap:check` passes.

## Acceptance criteria

- [x] `standards/general/pull-requests.md` names `claude` and `codex` as the allowed agents.
- [x] No rule in `CLAUDE.md`, `standards/`, or `.claude/skills/` requires `claude/` for every branch.
- [x] Kaizen and both Suna repositories have an adoption task.

## Out of scope

- Renaming existing branches.

## Result

Done in PR #59 (`3b72209`, merged 2026-11-29).

- The five files in Inputs use `<agent>/<ID>-<description>`; `standards/general/pull-requests.md` names `claude` and `codex`.
- KZ-E00-T24, SU-E00-T01, and SU-E00-T02 adopt the rule.
- `npm run roadmap:check` passed with 228 tasks, `npm test` passed 88 tests, and `rg -n "claude/<" CLAUDE.md standards .claude/skills` found nothing.
