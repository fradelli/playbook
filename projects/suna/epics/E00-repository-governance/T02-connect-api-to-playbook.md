---
id: SU-E00-T02
epic: SU-E00
project: suna
repository: fradelli/nestjs-suna-api
depends_on: [PB-E02-T08]
---

# Connect the Suna API to the playbook

## Objective

Claude and Codex find the playbook from the Suna API repository and deliver `SU-` tasks through its CI.

## Context

- The repository has no `CLAUDE.md` or `AGENTS.md` on `origin/developer`, checked on 2026-11-29.
- The Governance job accepts only `KAN-` branches and titles and requires a `Primary Jira:` line.
- The Codex documentation puts repository skills in `.agents/skills`; the current skills are in `.codex/skills`.

## Decisions

- 2026-11-29, maintainer: create this task with priority `P1`. Claude branches use `claude/` and Codex branches use `codex/`.

## Inputs

- `fradelli/playbook: standards/general/playbook-integration.md` — section "Section for `CLAUDE.md` and `AGENTS.md`".
- `fradelli/playbook: standards/general/pull-requests.md` — titles, branches, and body sections.
- `.github/workflows/ci-pr.yml` — the Governance job.
- `.github/pull_request_template.md` and `.github/PULL_REQUEST_TEMPLATE/` — the title, `Primary Jira`, and Jira status lines.
- `docs/ai/index.md` and `docs/ai/task-finalization-workflow.md` — Jira routing and delivery rules.
- `README.md` — the branch names.
- `docs/ai/ci-cd/ci-governance.md`, `docs/ai/ci-cd/ci-operational-rules.md`, and `docs/ai/ci-cd/security-audit-remediation.md` — branch and title rules.
- `docs/ai/codex-skills-strategy.md` and `.codex/skills/` — the three repository skills.

## Deliverables

- `CLAUDE.md` with the Playbook section, and `AGENTS.md` that sends agents to it.
- `.github/workflows/ci-pr.yml` and the pull request templates using `SU-` task IDs.
- The delivery documents in Inputs and `README.md`, following the playbook pull request standard.
- `.agents/skills/` with the skills that stay, and no `.codex/skills/`.

## Subtasks

- [ ] Create `CLAUDE.md` and `AGENTS.md`.
- [ ] Accept `claude/SU-E00-T00-description` and `codex/SU-E00-T00-description` branches, and `[SU-E00-T00] type(scope): summary` titles.
- [ ] Replace the `Primary Jira` check with a `Task` line that matches the title ID.
- [ ] Keep the promotion and dependency security checks with `SU-` IDs.
- [ ] Update the templates, the delivery documents, and `README.md`.
- [ ] Remove `.codex/skills/jira-pr-commit-writer`, and move the other two skills to `.agents/skills/`.
- [ ] Replace references to `fradelli/sandicts-docs` files that no longer exist.

## Validation

- The Governance job passes on the pull request of this task.
- The branch and title patterns, run against the examples in Acceptance criteria, give the stated results.
- `rg -n --hidden "Primary Jira|KAN-123" .github README.md docs/ai .agents` finds no current rule.
- The lint, type, and test commands of `package.json` pass.

## Acceptance criteria

- [ ] `AGENTS.md` and `CLAUDE.md` lead to the playbook.
- [ ] Governance accepts `claude/SU-E00-T02-x` and `codex/SU-E00-T02-x` with a `[SU-E00-T02]` title.
- [ ] Governance rejects `codex/KAN-1-x`, `feature/SU-E00-T02-x`, and a `Task` line that differs from the title.
- [ ] No current instruction sends work to Jira.

## Out of scope

- The names of the long-lived branches and the release flow.
- Historical `KAN-` references in decision and evidence documents.

## Result

Cancelled. The C# API replaces the NestJS API (owner decision, 2026-12-15); SU-E04-T01 connects the C# API to the playbook.
