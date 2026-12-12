---
id: KZ-E00-T27
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E05-T09]
---

# Add the repository map and the delivery entry points

## Objective

A new Kaizen session in Claude Code or Codex finds the native Fradelli agent, which reads the shared pipeline and uses the verified repository map.

## Context

- Kaizen `origin/developer` at `a9838d45027e932ce067b699f7c49ed7409933cd` tracks no repository map, native Fradelli definitions, or Fradelli command adapter. `CLAUDE.md` and `AGENTS.md` both specify Claude Code only. `.gitignore` excludes `.claude/skills/` and personal Claude settings but has no `.delivery/` entry.
- The shared pipeline standard and project validator require both native profiles as soon as either is present. The legacy paired skill route produces a migration warning and does not validate native discovery. A standalone map check does not satisfy the project gate.
- PB-E05-T09 delivered the shared agent and the state reader through Playbook PRs #76, #77, #78, #81, #111, and #113. New-session Codex discovery for Kaizen remains unverified.

## Decisions

- 2026-12-10, owner: Kaizen will support both Claude Code and Codex through native Fradelli agents. Prove native dispatch in a separate fresh Kaizen session for each host.

## Inputs

- `fradelli/playbook: docs/agents/delivery-pipeline.md` — Repository map and Resuming a delivery.
- `fradelli/playbook: docs/agents/repository-map.schema.json` — map shape and required fields.
- `fradelli/playbook: docs/agents/workflows/map-repository.md` — verification and citation of map facts.
- `fradelli/playbook: standards/general/playbook-integration.md` — Delivery pipeline.
- `fradelli/playbook: scripts/skill-check.mjs` — project checks for maps and native agent entries.
- `CLAUDE.md` — Playbook, delivery, validation, changelog, and host policy.
- `AGENTS.md` — supported host and entry route.
- `package.json` — current scripts and CI gates.
- `.gitignore` — Claude local files and skills.
- `scripts/validate-doc-catalog.mjs`, `scripts/validate-doc-links.mjs`, and `docs/DOCUMENTATION-STANDARD.md` — documentation gates and required headers.

## Deliverables

- `docs/agents/repository-map.json` with verified base, gates, rules, review paths, and changelog policy, plus `.delivery/` ignored. Preserve the ignore rules for personal Claude settings and local skills.
- Track `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`; update `CLAUDE.md` and `AGENTS.md` to authorize both hosts, tell each how to invoke Fradelli and reconcile the Claude-only branch instruction with the shared agent-prefix rule.
- Invoke the native Claude agent directly. If a slash command is requested, add only `.claude/skills/fradelli/SKILL.md` as a thin command adapter and narrow the Git ignore exception to that file.

## Subtasks

- [x] Run `map-repository` against the current Kaizen integration branch and verify each fact against its source.
- [x] Add both definitions and update the two Kaizen instructions together so their host and branch guidance agrees.
- [x] Resolve the Playbook clone through the repository's Playbook section. Keep agent definitions limited to routing. If adding the Claude command, pass the request to the native agent and verify the narrow ignore exception.
- [x] Run the project checker and capture discovery and native dispatch separately in a fresh Claude Code session and a fresh Codex session.

## Validation

- `npm run skill:check -- <Kaizen repository root>` from the Playbook must validate the actual Kaizen checkout as a project. `pnpm docs:check` in Kaizen must pass its catalog and link checks, and `git diff --check` must pass. Inspect tracked paths and use `git check-ignore` for delivery artifacts, personal settings, and unrelated Claude skills. The map is JSON, while the documentation catalog validates Markdown.
- From two separate fresh sessions rooted in Kaizen, one in Claude Code and one in Codex, discover and invoke the native `fradelli` agent with the same existing Kaizen task and ask it to report the next stage without starting work. Record each host, tested revision, invocation route, and observed shared workflow or next stage. A static check or discovery from a Playbook session alone does not prove native dispatch in Kaizen.
- If an optional Claude slash command is tracked, verify that it dispatches to the same native agent and forwards the request in a fresh Kaizen session.

## Acceptance criteria

- [x] The verified map matches the Kaizen source and passes the project-level Playbook check together with the both native entries.
- [x] Both definitions are tracked, both instruction files agree on support, and each host shows discovery and native dispatch from its own new Kaizen session.
- [x] Native entries contain lightweight routing without workflow procedures or machine-specific absolute paths. No dispatch-only `.agents/skills/fradelli` entry exists.
- [x] Delivery artifacts, local Claude skills, and personal Claude settings stay ignored. If a Claude slash command is included, only its adapter is tracked from the skills directory and its dispatch is verified.

## Out of scope

- Changes to the Kaizen application or its validation gates.
- Changes to the shared Playbook integration standard or checker.
- Promotion or priority changes as part of this refinement.

## Result

- [Kaizen PR #116](https://github.com/fradelli/nextjs-kaizen-app/pull/116) merged into `developer` on 2026-12-11 at `2cf7a1952915c029c598fc07e00263ee89f98331`. All seven [GitHub checks](https://github.com/fradelli/nextjs-kaizen-app/actions/runs/48787894575) passed and the integrated tree matches the reviewed head.
- The Playbook project and map checks passed. The ignore check confirmed that `.delivery/`, personal Claude settings, and unrelated skills remain ignored. Both native definitions are tracked.
- Claude Code 2.1.341, fresh session `f62e8822-ffd6-42f8-9e26-949517b8d22e`: the host discovered the repository-defined `fradelli` and dispatched it through the Agent tool with `subagent_type=fradelli`. The tool result completed without error. Fradelli resolved the shared Playbook workflow and called the state reader, which returned `READY` and `start-task` for KZ-E00-T25.
- Codex CLI 0.174.0-alpha.17, fresh session `01a2653d-d37f-7382-b1f3-dfab7b22c0d4`: on integrated commit `2cf7a19`, `spawn_agent` selected the native `fradelli` role. Fradelli read the shared Playbook workflow and the state reader returned `READY` and `start-task` for KZ-E00-T25. The read-only session used a per-invocation Windows MXC override after the legacy elevated setup failed its provisioning diagnostic. The saved sandbox setting did not change.
