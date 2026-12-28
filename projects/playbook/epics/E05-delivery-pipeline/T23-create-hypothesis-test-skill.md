---
id: PB-E05-T23
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the hypothesis test skill

## Objective

A product hypothesis is checked by the cheapest test, with its success criterion written before the result.

## Decisions

- 2026-12-28, owner: implement this skill right after the interface skills.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `docs/agents/workflows/write-brief.md` — the stage that receives the result.

## Deliverables

- `docs/agents/workflows/test-hypothesis.md`, with entry points in `.claude/skills/test-hypothesis/SKILL.md` and `.agents/skills/test-hypothesis/SKILL.md`.
- The `available` row of `test-hypothesis` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Look for an answer in data that already exists before proposing a test.
- [ ] Plan one change, its baseline, sample, duration, and how to undo it.
- [ ] Write what confirms, refutes, or leaves the hypothesis open.
- [ ] Read the result against the criterion without changing it.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Plan one fictitious test, then record one confirmed and one inconclusive result.

## Acceptance criteria

- [ ] The workflow refuses a result without a criterion recorded before it.
- [ ] A test in production waits for the authorization of the owner.

## Out of scope

- Installing an analytics or experiment tool.

## Result

Not started.
