---
id: SU-E00-T04
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01]
---

# Add the repository map and the delivery entry points

## Objective

A session in the Suna frontend repository delivers a task through the shared pipeline.

## Context

- KZ-E00-T27 connected Kaizen with native Fradelli agents on 2026-12-11. The integration standard requires that format for new integrations and keeps the paired skills only for migration.

## Decisions

- 2026-12-22, owner: do not wait for the pilot findings of PB-E05-T10. The definitions only point to the playbook, so a corrected stage reaches this repository without a change here.

## Inputs

- `fradelli/playbook: docs/agents/delivery-pipeline.md` — stage contract and repository map.
- `fradelli/playbook: docs/agents/workflows/map-repository.md` — how to write the map.
- `fradelli/playbook: standards/general/playbook-integration.md` — section "Delivery pipeline".
- `fradelli/nextjs-kaizen-app: .claude/agents/fradelli.md` and `.codex/agents/fradelli.toml` — the same definitions in Kaizen.
- `CLAUDE.md` — created by SU-E00-T01.
- `package.json` — gates.
- `.github/workflows/ci-pr.yml` — required jobs.

## Deliverables

- `docs/agents/repository-map.json`.
- `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`, pointing to the playbook clone.
- `CLAUDE.md` and `AGENTS.md` with the pipeline entry.
- `.gitignore` and `.prettierignore` with `.delivery/`.

## Subtasks

- [x] Run `map-repository` and review each fact of the map.
- [x] Add the native definitions without copying the procedure.
- [x] Start a Claude session and a Codex session, and confirm that each one finds `fradelli`.

## Validation

- `npm run skill:check -- <repository root>` in the playbook accepts the map and the native definitions.
- `npm run format:check` and `git diff --check` pass.

## Acceptance criteria

- [x] The map passes the check of the playbook.
- [x] `git ls-files` lists the map and both native definitions.
- [x] Claude and Codex find `fradelli` in a new session.
- [x] The native definitions hold no procedure and no local absolute path.

## Out of scope

- Changing the gates of the repository.

## Result

Done on 2026-12-23.

- [Frontend PR #92](https://github.com/fradelli/nextjs-suna-app/pull/92) merged as `00a6a5b` with the repository map, both native agent definitions, and the pipeline entry. `skill:check` passed on `developer`.
- Claude: a new session dispatched `fradelli`, which returned `start-task` for SU-E01-T01.
- Codex: read-only CLI session `01a2a2d5-3813-7ca3-b510-ee5060748187` spawned the native `fradelli` agent in thread `01a2a2d5-56e1-7102-afb0-ca40691eadc3`. The agent returned `start-task` for SU-E01-T01 and left the task unstarted.
