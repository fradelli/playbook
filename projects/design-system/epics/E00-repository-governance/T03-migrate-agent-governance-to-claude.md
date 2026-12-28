---
id: DS-E00-T03
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: [DS-E00-T01]
---

# Migrate agent governance to Claude

## Objective

Make Claude Code the only supported development agent and replace Jira references with roadmap task IDs.

## Context

- There is no `CLAUDE.md`; Claude Code does not load `AGENTS.md` by itself.
- `AGENTS.md` asks for `codex/KAN-123-description` branches and Jira keys.
- `.github/pull_request_template.md` starts with a Jira section.
- `.github/workflows/release.yml` hardcodes `[KAN-226]` in the version commit message and PR title.

## Inputs

- `AGENTS.md` — whole file.
- `.github/pull_request_template.md` — Jira section.
- `.github/workflows/release.yml` — `commit-message` and `pr-title`.
- `roadmap/CLAUDE.md` — branch and commit convention.

## Deliverables

- `CLAUDE.md` at the root with the repository contract (moved from `AGENTS.md` or importing it).
- `AGENTS.md` removed or reduced to a pointer, as decided.
- `.github/pull_request_template.md` referencing the roadmap task.
- `.github/workflows/release.yml` without the Jira key.

## Subtasks

- [x] Decide between moving `AGENTS.md` to `CLAUDE.md` or importing it.
- [x] Replace `codex/KAN-123` with `claude/<ID>-description` and Jira keys with task IDs.
- [x] Update the PR template and the release workflow texts.

## Validation

- `rg -n "KAN-|Jira|codex/" --glob '!roadmap/**' --glob '!CHANGELOG.md' --glob '!docs/implementation/**'` returns no match that requires Jira keys or the `codex/` prefix.
- `npm run format:check` passes.

## Acceptance criteria

- [x] `CLAUDE.md` exists at the repository root and contains or imports the repository contract.
- [x] The Validation `rg` command finds no current rule that requires Jira keys or the `codex/` prefix.

## Result

Merged on 2026-11-23 in `fradelli/design-system` PR #23 (`9912651`), together with DS-E00-T08. This result was written on 2026-12-28 from that pull request.

- `CLAUDE.md` holds the repository contract, and `AGENTS.md` points to it. The pull request template and the Release workflow have no Jira key.
- The `rg` search of the Validation found only historical records. `Validate package` passed in CI.
- `npm run format:check` failed locally because of an untracked folder, which DS-E00-T02 covers; the check of the changed files passed.
