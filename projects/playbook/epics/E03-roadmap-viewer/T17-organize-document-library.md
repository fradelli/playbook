---
id: PB-E03-T17
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Organize the document library

## Objective

Help readers find project guidance, read available skills and agents, and copy an instruction for a skill from Documents.

## Inputs

- `viewer/src/pages/Documents.tsx` and `scripts/build-roadmap-view.mjs` — document listings, detail routes and indexed sources.
- `docs/agents/delivery-pipeline.md` — skill catalog and families.
- `.codex/agents/fradelli.toml` and `.claude/agents/fradelli.md` — native definitions.
- `viewer/src/components/TaskPanel.tsx` — clipboard feedback and manual copy.
- `templates/EPIC-TEMPLATE.md` and `templates/TASK-TEMPLATE.md` — current templates.
- `viewer/server.mjs` and `projects/playbook/epics/E03-roadmap-viewer/T14-verify-live-operational-updates.md` — coordinate indexing and watched sources.

## Deliverables

- A searchable library with compact lists for guides, standards, skills, agents and templates.
- Readable entries and a copyable prompt for each available skill.

## Subtasks

- [x] Group by purpose and give entries meaningful titles. Include project guidance only when it describes purpose, boundaries or architecture.
- [x] Read available skills from the repository catalog, group by family and link each to its shared workflow. Show each agent once with Codex and Claude usage.
- [x] Provide distinct read and copy actions. Use editable placeholders for inputs such as a task ID.
- [x] Coordinate the supported source set with T14 so both changes can use the same catalog.

## Validation

- [ ] Check search, empty results, detail links and back navigation on desktop and mobile.
- [ ] Open a workflow and copy its prompt by keyboard. Verify feedback and manual selection when clipboard access is unavailable.
- [x] Verify indexed skill availability, uniqueness and paths against the repository catalog.

## Acceptance criteria

- [x] Readers find Epic template and Task template by name. Roadmap and active-task listings are absent from library browsing, and existing document URLs still resolve.
- [x] Each available skill has one readable entry and an independent copy action. Copying produces an instruction naming the repository skill and required input, without launching it.
- [x] Readers can find Fradelli, read its role and identify how to invoke it in each supported client.

## Out of scope

Creating additional templates, rewriting historical documents and implementing T14 recovery behavior.

## Result

Merged [PR #91](https://github.com/fradelli/playbook/pull/91) at `e2ceea4`. The viewer exposes grouped reference material, canonical skill workflows, copyable prompts, and both Fradelli entry points. Project document links still resolve.

Roadmap and Viewer build checks passed. Local verification covered 177 tests, desktop search and Back, a previous document URL, keyboard prompt copy, and agent browsing at 390 px. The browser did not reproduce clipboard denial, so the manual selection path was reviewed only in code.
