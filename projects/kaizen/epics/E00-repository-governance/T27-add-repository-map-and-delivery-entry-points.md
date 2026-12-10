---
id: KZ-E00-T27
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E05-T09]
---

# Add the repository map and the delivery entry points

## Objective

A session in the Kaizen repository delivers a task through the shared pipeline.

## Context

- `.claude/skills/` is ignored by Git, because it holds local installations such as the Prisma skills.
- The [playbook integration standard](../../../../standards/general/playbook-integration.md#delivery-pipeline) replaced paired skill adapters with native agent definitions and forbids a dispatch-only `.agents/skills/fradelli` skill.
- Open decision: Kaizen `AGENTS.md` says Claude Code is the only supported agent, while this task asks Codex to find `fradelli`. The owner decides whether the Codex definition and check stay in scope.

## Inputs

- `fradelli/playbook: docs/agents/delivery-pipeline.md` — stage contract and repository map.
- `fradelli/playbook: docs/agents/workflows/map-repository.md` — how to write the map.
- `fradelli/playbook: standards/general/playbook-integration.md` — pipeline entry.
- `CLAUDE.md` — context route and validation.
- `package.json` — gates.
- `.gitignore` — rule for `.claude/skills/`.

## Deliverables

- `docs/agents/repository-map.json`.
- Native agent definitions in `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`, pointing to the playbook clone, and the optional Claude command adapter `.claude/skills/fradelli/SKILL.md`.
- `CLAUDE.md` and `AGENTS.md` with the pipeline entry.
- `.gitignore` that keeps local skills ignored, versions only `fradelli`, and ignores `.delivery/`.

## Subtasks

- [ ] Run `map-repository` and review each fact of the map.
- [ ] Version only the `fradelli` entry point in `.claude/skills/`.
- [ ] Add the entry points without copying the procedure.
- [ ] Start a Claude session and a Codex session, and confirm that each one finds `fradelli`.

## Validation

- `npm run skill:check -- <Kaizen repository root>` in the playbook accepts the map, the native definitions, and the adapter.
- `pnpm docs:check` and `git diff --check` pass.

## Acceptance criteria

- [ ] The map passes the check of the playbook.
- [ ] `git ls-files` lists the map, both native definitions, and the Claude adapter, and no `.agents/skills/fradelli` exists.
- [ ] Claude and Codex find `fradelli` in a new session.
- [ ] The entry points hold no procedure and no local absolute path.

## Out of scope

- Changing the gates of the repository.

## Result

Not started.
