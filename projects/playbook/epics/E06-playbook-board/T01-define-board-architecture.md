---
id: PB-E06-T01
epic: PB-E06
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Define the board architecture and data model

## Objective

The owner can approve one document with the architecture, the data model, and the delivery order of the board.

## Authorization

On 2026-12-26, the owner approved the C# API, the removal of the Matrix, Map, and Graph pages, and the new ID format, and asked for this plan. Merging the pull request approves the proposals in it and the `P2` level of the other tasks.

## Inputs

- `docs/decisions/playbook-operational-dashboard-brief.md` — what the current viewer must show.
- `scripts/build-roadmap-view.mjs` and `viewer/src/data/types.ts` — the data that the board must keep.
- `docs/agents/rules.md` — the sections "States", "Priority", and "ACTIVE", which become server rules.
- `fradelli/dotnet-kaizen-api: docs/architecture.md` and `docs/persistence.md` — the API model.

## Deliverables

- `docs/decisions/playbook-board.md`.
- The epic PB-E06 with its tasks, and its rows in the project index.

## Subtasks

- [x] Write the architecture, the pages, and the data model.
- [x] Separate the owner decisions from the proposals.
- [x] Plan the delivery tasks.

## Validation

- Run `npm run roadmap:check` and `git diff --check`; each passes.
- Compare the data model with `viewer/src/data/types.ts`; every field has a destination or is listed as not imported.

## Acceptance criteria

- [x] The document names the destination of every section of a task file.
- [x] The document lists each open question with a recommendation and the task that needs the answer.
- [x] The owner merged the pull request.

## Result

Done on 2026-12-26: [PR #186](https://github.com/fradelli/playbook/pull/186), merged by the owner's authorization as `85ea6a4`. The merge approves the proposals of `docs/decisions/playbook-board.md`.

- `roadmap:check`, `skill:check`, 226 tests, and both CI checks passed on the merged head.
- The comparison with `viewer/src/data/types.ts` found two gaps: the copyable task prompt has no destination, and the update date of a condition is not kept. The owner decides about the prompt before PB-E06-T07; PB-E06-T06 decides about the date.
- Open for PB-E06-T05: the board address, the database location, and the backup location.
- No independent review was done.
