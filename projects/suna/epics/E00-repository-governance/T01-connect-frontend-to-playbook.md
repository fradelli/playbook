---
id: SU-E00-T01
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [PB-E02-T08]
---

# Connect the Suna frontend to the playbook

## Objective

Claude and Codex find the playbook from the Suna frontend repository and deliver `SU-` tasks through its CI.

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
- `docs/ai/jira-operating-workflow.md` and `docs/ai/project-context.md` — obsolete Jira routing.
- `docs/ai/ci-cd/security-audit-remediation.md` — the branch name.
- `.codex/skills/` — the two repository skills.

## Deliverables

- `CLAUDE.md` with the Playbook section, and `AGENTS.md` that sends agents to it.
- `.github/workflows/ci-pr.yml` and the pull request templates using `SU-` task IDs.
- The delivery documents in Inputs and `README.md`, following the playbook pull request standard.
- `.agents/skills/` with the skills that stay, and no `.codex/skills/`.

## Subtasks

- [x] Create `CLAUDE.md` and `AGENTS.md`.
- [x] Accept `claude/SU-E00-T00-description` and `codex/SU-E00-T00-description` branches, and `[SU-E00-T00] type(scope): summary` titles.
- [x] Replace the `Primary Jira` check with a `Task` line that matches the title ID.
- [x] Keep the promotion and dependency security checks with `SU-` IDs.
- [x] Update the templates, the delivery documents, and `README.md`.
- [x] Remove `.codex/skills/jira-pr-commit-writer`, and move `.codex/skills/sandicts-frontend-project-context` to `.agents/skills/`.
- [x] Replace references to `fradelli/sandicts-docs` files that no longer exist.

## Validation

- The Governance job passes on the pull request of this task.
- The branch and title patterns, run against the examples in Acceptance criteria, give the stated results.
- `rg -n --hidden "Primary Jira|KAN-123" .github README.md docs/ai .agents` finds no current rule.
- The lint, type, and test commands of `package.json` pass.

## Acceptance criteria

- [x] `AGENTS.md` and `CLAUDE.md` lead to the playbook.
- [x] Governance accepts `claude/SU-E00-T01-x` and `codex/SU-E00-T01-x` with a `[SU-E00-T01]` title.
- [x] Governance rejects `codex/KAN-1-x`, `feature/SU-E00-T01-x`, and a `Task` line that differs from the title.
- [x] No current instruction sends work to Jira.

## Out of scope

- The names of the long-lived branches and the release flow.
- Historical `KAN-` references in decision and evidence documents.

## Result

Done on 2026-12-22.

- https://github.com/fradelli/nextjs-suna-app/pull/90 (`1c83ca7`): `CLAUDE.md`, `AGENTS.md`, Governance with `SU-` IDs, templates, delivery documents, and `.agents/skills/`.
- The same pull request remediated 30 dependency advisories, as the owner decided. The required audit blocked every pull request, and a separate `SU-` fix needed the new Governance rule.
- Evidence: the Governance script gave the expected result in 19 accepted and rejected cases, and the search for current Jira rules finds nothing. Lint, types, 277 tests, contract, build, and audit passed locally and in CI.
- Follow-up: remove the `glob` and `minimatch` overrides when the upstream ranges select patched versions.
