---
id: PB-E01-T03
epic: PB-E01
project: playbook
repository: fradelli/playbook
depends_on: [PB-E00-T03]
---

# Create the Suna roadmap

## Objective

Start `projects/suna/` with the first `SU-` epics and tasks, replacing Jira as the planning source for Suna.

## Context

Suna was paused while Kaizen moved ahead. Its planning lived in Jira (`KAN-` keys) and in `docs/product/` of this repository. Suna has a separate frontend and API, so each task names one of the two repositories. [SU-E00](../../../suna/epics/E00-repository-governance/README.md) holds the tasks that point both repositories to the playbook.

## Inputs

- `docs/product/sandicts-open-match-implementation-roadmap.md` and `docs/product/sandicts-v2-backlog.md` — existing Suna plans, or their new location after PB-E00-T03.
- `docs/product/sandicts-scope-checklist.md` — scope checklist.
- `docs/product/sandicts-jira-planning-workflow.md`, removed by this task — sections "Recommended MVP Roadmap" (phases 0 to 11), "Fullstack Parallelization Rules", and "Dependency Map". The Jira rules in the same file are obsolete.

## Deliverables

- `projects/suna/README.md`, `ACTIVE.md`, and `epics/`.
- `docs/decisions/suna-csharp-api.md` with the owner decision of 2026-12-15.
- An `SU-` task to translate the remaining Portuguese documentation of `fradelli/nextjs-suna-app` to English, following `CLAUDE.md` (section "Language"). `fradelli/nestjs-suna-api` is left out because the C# API replaces it.

## Subtasks

- [ ] Decide with the owner which open Jira items become `SU-` tasks and which are archived.
- [ ] Create the first epics and tasks, one repository per task.

## Validation

- Dependencies match across frontmatter, index, and epic tables.
- `git diff --check` passes.

## Acceptance criteria

- [ ] Suna has an active task or a recorded next candidate.
- [ ] No Suna planning instruction points to Jira.

## Out of scope

- The tasks that adopt Kaizen's recent standards, which [PB-E02-T03](../E02-shared-standards/T03-migrate-general-standards.md) registers when it publishes them (owner decision, 2026-12-22).

## Result

Not started.
