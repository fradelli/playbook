---
id: PB-E02-T10
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Sort the Portuguese documents of the playbook

## Objective

The playbook holds no Portuguese prose: each Portuguese document is either moved to the project it belongs to, or kept here and translated to English because it applies to every Fradelli project.

## Context

- On 2026-12-10 these files still had Portuguese prose:
  - `docs/engineering/shared-design-system-implementation-guide.md` (928 lines) and `docs/engineering/kan-223-shared-design-system-governance-implementation-guide.md` (360 lines): design system guides from 2026-09, written for the Sandicts web app, Kaizen, and `fradelli/design-system`.
  - `docs/engineering/development-workstation-onboarding.md`: English, about the legacy Sandicts workspace, with a Portuguese prompt in its last section.
  - `standards/INVENTORY.md`: Portuguese headings of Kaizen documents, quoted as the source of each rule.
  - `scripts/roadmap-task-prompt.mjs`, its test in `scripts/build-roadmap-view.test.mjs`, and the template in `docs/decisions/roadmap-visual-map.md`: the task prompt the viewer copies, written in Portuguese.
- The language rule allows Portuguese only in product copy shown to end users (`docs/agents/rules.md`, section "Language").

## Decisions

- 2026-12-10, owner: the playbook keeps the documents that apply to every Fradelli project, and each project repository keeps only its own. Before translating a Portuguese document, check whether it belongs to a project instead.
- 2026-12-10, owner: priority `P3`; this comes after the Kaizen language work.

## Inputs

- The files listed in Context.
- `docs/agents/rules.md`: sections "Language" and "Project folder".
- `projects/playbook/epics/E02-shared-standards/T03-migrate-general-standards.md`: the task that brings shared rules into `standards/`.
- `projects/playbook/epics/E00-repository-foundation/T03-relocate-suna-product-docs.md`: the task that relocates Suna documents.
- `projects/kaizen/epics/E00-repository-governance/T18-adopt-english-only-rule.md`: the Kaizen headings quoted by `standards/INVENTORY.md` change there.

## Deliverables

- A table in this task's `Result` with each file, its owner (playbook or a project), and the action taken.
- Project-specific documents moved to their repository through a pull request there, or handed to PB-E00-T03 for Suna, with links in the playbook updated.
- Shared documents translated to English in place.
- An owner decision on the language of the viewer task prompt, applied to the script, its test, and the decision document.

## Subtasks

- [ ] Classify each file as shared or project-specific.
- [ ] Ask the owner whether the viewer task prompt is product copy or repository text.
- [ ] Move or hand over the project-specific documents and update their links.
- [ ] Translate the shared documents.
- [ ] Update `standards/INVENTORY.md` quotes after KZ-E00-T18 renames the Kaizen headings.

## Validation

- `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- A search for common Portuguese words in the playbook outside `projects/` finds only product copy the owner approved.

## Acceptance criteria

- [ ] Every Portuguese file listed in Context is moved, translated, or recorded as approved product copy.
- [ ] No link in the playbook points to a moved file's old path.

## Out of scope

- Task files under `projects/`, which are already written in English.
- Translating documents inside project repositories: each project has its own task, such as KZ-E00-T18.

## Result

Not started.
