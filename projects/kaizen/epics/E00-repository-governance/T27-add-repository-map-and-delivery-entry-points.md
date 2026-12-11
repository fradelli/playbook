---
id: KZ-E00-T27
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E05-T09]
---

# Add the repository map and the delivery entry points

## Objective

A new session in a supported Kaizen host finds the native Fradelli agent, which reads the shared pipeline and uses the verified repository map.

## Context

- Kaizen `origin/developer` at `a9838d45027e932ce067b699f7c49ed7409933cd` tracks no repository map, native Fradelli definitions, or Fradelli command adapter. `CLAUDE.md` and `AGENTS.md` both specify Claude Code only. `.gitignore` excludes `.claude/skills/` and personal Claude settings but has no `.delivery/` entry.
- The shared pipeline standard and project validator require both native profiles as soon as either is present. The legacy paired skill route produces a migration warning and does not validate native discovery. A standalone map check does not satisfy the project gate.
- PB-E05-T09 delivered the shared agent and the state reader through Playbook PRs #76, #77, #78, #81, #111, and #113. New-session Codex discovery for Kaizen remains unverified.
- The owner must choose Option A or B before starting. The alternatives below cover the same Kaizen outcome with different host support.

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

- Shared by both options: `docs/agents/repository-map.json` with verified base, gates, rules, review paths, and changelog policy, plus `.delivery/` ignored. Preserve the ignore rules for personal Claude settings and local skills.
- Option A, Claude only: track `.claude/agents/fradelli.md`, document its entry in `CLAUDE.md` and `AGENTS.md`, and retain the Claude-only support policy. This option first needs an approved, separate Playbook change to the integration standard and project checker for explicit single-host support.
- Option B, Claude and Codex: track `.claude/agents/fradelli.md` and `.codex/agents/fradelli.toml`; update `CLAUDE.md` and `AGENTS.md` to authorize both hosts, tell each how to invoke Fradelli and reconcile the Claude-only branch instruction with the shared agent-prefix rule.
- Either option can invoke the native Claude agent directly. If a slash command is requested, add only `.claude/skills/fradelli/SKILL.md` as a thin command adapter and narrow the Git ignore exception to that file.

## Subtasks

- [ ] Run `map-repository` against the current Kaizen integration branch and verify each fact against its source.
- [ ] For Option A, confirm that the separate Playbook policy and checker change has landed before adding the Claude definition and documenting its entry.
- [ ] For Option B, add both definitions and update the two Kaizen instructions together so their host and branch guidance agrees.
- [ ] Resolve the Playbook clone through the repository's Playbook section. Keep agent definitions limited to routing. If adding the Claude command, pass the request to the native agent and verify the narrow ignore exception.
- [ ] Run the project checker and capture discovery and routing in a fresh session for every host in the chosen option.

## Validation

- Both options: `npm run skill:check -- <Kaizen repository root>` from the Playbook must validate the actual Kaizen checkout as a project. `pnpm docs:check` in Kaizen must pass its catalog and link checks, and `git diff --check` must pass. Inspect tracked paths and use `git check-ignore` for delivery artifacts, personal settings, and unrelated Claude skills. The map is JSON, while the documentation catalog validates Markdown.
- Option A: use the checker with the approved single-host support. From a fresh Claude Code session rooted in Kaizen, invoke the native agent and capture its response naming the expected shared workflow or next stage for a real task. Record the approved Playbook policy revision.
- Option B: use the current paired-native project checker. Repeat the fresh-session invocation and capture independently in Claude Code and Codex. A passing static check or agent discovery from a Playbook session alone does not prove either Kaizen smoke test.
- If an optional Claude slash command is tracked, verify that it dispatches to the same native agent and forwards the request in a fresh Kaizen session.

## Acceptance criteria

- [ ] The verified map matches the Kaizen source and passes the project-level Playbook check together with the selected native entries.
- [ ] Option A: only the Claude definition is tracked, the revised Playbook standard and checker accept this configuration, and Claude Code shows discovery and native dispatch from a new Kaizen session.
- [ ] Option B: both definitions are tracked, both instruction files agree on support, and each host shows discovery and native dispatch from its own new Kaizen session.
- [ ] Native entries contain lightweight routing without workflow procedures or machine-specific absolute paths. No dispatch-only `.agents/skills/fradelli` entry exists.
- [ ] Delivery artifacts, local Claude skills, and personal Claude settings stay ignored. If a Claude slash command is included, only its adapter is tracked from the skills directory and its dispatch is verified.

## Out of scope

- Changes to the Kaizen application or its validation gates.
- Changes to shared Playbook policy or checker in this task. Option A needs those changes in a separate Playbook task.
- Promotion, priority changes, or host selection as part of this refinement.

## Result

Refinement recorded the two host options. The owner has not selected one, and implementation and fresh-session checks have not started.
