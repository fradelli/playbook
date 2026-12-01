---
id: SU-E00-T04
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [PB-E05-T10, SU-E00-T01]
---

# Add the repository map and the delivery entry points

## Objective

A session in the Suna frontend repository delivers a task through the shared pipeline.

## Inputs

- `fradelli/playbook: docs/agents/delivery-pipeline.md` — stage contract and repository map.
- `fradelli/playbook: docs/agents/workflows/map-repository.md` — how to write the map.
- `fradelli/playbook: standards/general/playbook-integration.md` — pipeline entry.
- `CLAUDE.md` — created by SU-E00-T01.
- `package.json` — gates.
- `.github/workflows/ci-pr.yml` — required jobs.

## Deliverables

- `docs/agents/repository-map.json`.
- `.claude/skills/deliver-task/SKILL.md` and `.agents/skills/deliver-task/SKILL.md`, pointing to the playbook clone.
- `CLAUDE.md` and `AGENTS.md` with the pipeline entry.
- `.gitignore` and `.prettierignore` with `.delivery/`.

## Subtasks

- [ ] Run `map-repository` and review each fact of the map.
- [ ] Add the entry points without copying the procedure.
- [ ] Start a Claude session and a Codex session, and confirm that each one finds `deliver-task`.

## Validation

- `npm run skill:check` in the playbook accepts the map and the entry points.
- `npm run format:check` and `git diff --check` pass.

## Acceptance criteria

- [ ] The map passes the check of the playbook.
- [ ] `git ls-files` lists the map and both entry points.
- [ ] Claude and Codex find `deliver-task` in a new session.
- [ ] The entry points hold no procedure and no local absolute path.

## Out of scope

- Changing the gates of the repository.

## Result

Not started.
