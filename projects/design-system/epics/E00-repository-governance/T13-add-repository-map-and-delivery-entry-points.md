---
id: DS-E00-T13
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: [PB-E05-T10]
---

# Add the repository map and the delivery entry points

## Objective

A session in the design system repository delivers a task through the shared pipeline.

## Inputs

- `fradelli/playbook: docs/agents/delivery-pipeline.md` — stage contract and repository map.
- `fradelli/playbook: docs/agents/workflows/map-repository.md` — how to write the map.
- `fradelli/playbook: standards/general/playbook-integration.md` — pipeline entry.
- `CLAUDE.md` — boundaries, validation, and releases.
- `package.json` — gates.
- `.gitignore` and `.prettierignore` — agent folders.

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
