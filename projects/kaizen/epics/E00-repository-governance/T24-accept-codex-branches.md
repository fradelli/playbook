---
id: KZ-E00-T24
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E02-T08]
---

# Accept Codex branches in the governance check

## Objective

The Kaizen governance check accepts task branches created by Claude and by Codex.

## Context

`scripts/validate-governance.mjs` accepts only `claude/KZ-...`, and a test rejects `codex/KZ-...`, checked on `origin/developer` on 2026-11-29.

## Decisions

- 2026-11-29, maintainer: Claude branches use `claude/` and Codex branches use `codex/`. This replaces the single prefix adopted in KZ-E00-T12.

## Inputs

- `fradelli/playbook: standards/general/pull-requests.md` — section "Branch".
- `scripts/validate-governance.mjs` — `taskBranchPattern` and the branch error message.
- `scripts/validate-governance.test.mjs` — the test "rejects branches without the claude/KZ- prefix".
- `CLAUDE.md` — the rule that names the branch for new work.
- `docs/delivery/PULL-REQUEST-STANDARD.md` — section "Task IDs".
- `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` — the dated notes above "Status".

## Deliverables

- `scripts/validate-governance.mjs` and its tests accepting `claude/KZ-...` and `codex/KZ-...`.
- `CLAUDE.md`, `docs/delivery/PULL-REQUEST-STANDARD.md`, and `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` with the new rule.

## Subtasks

- [x] Change the branch pattern and its error message.
- [x] Test both accepted prefixes, an unknown prefix, and a `codex/` branch without a `KZ-` ID.
- [x] Update the three documents.

## Validation

- `pnpm test:ci-scripts`, `pnpm docs:check`, and `pnpm format:check` pass.
- `rg -n "claude/KZ|codex/" CLAUDE.md docs/delivery` finds no rule that excludes `codex/`.

## Acceptance criteria

- [x] The governance tests accept `claude/KZ-E04-T05-x` and `codex/KZ-E04-T05-x`.
- [x] The governance tests reject `feature/KZ-E04-T05-x` and `codex/E04-T05-x`.
- [x] `CLAUDE.md` states one prefix per agent.

## Out of scope

- Renaming the long-lived branches, which is KZ-E00-T23.

## Result

- [Kaizen PR #115](https://github.com/fradelli/nextjs-kaizen-app/pull/115) merged into `developer` at `9ab7750`.
- Governance accepts `claude/KZ-E04-T05-x` and `codex/KZ-E04-T05-x`, and rejects `feature/KZ-E04-T05-x` and `codex/E04-T05-x`. The valid Codex fixture fails against the baseline and passes with the change.
- The agent instructions, pull request standard and decision record specify the branch prefixes. Local script tests (63), documentation, formatting and diff checks passed on `22cfed9`. Independent review found no blocking issue. All seven [GitHub CI jobs](https://github.com/fradelli/nextjs-kaizen-app/actions/runs/48711363422) passed.
