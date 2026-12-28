---
id: PB-E05-T22
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the user problem skill

## Objective

Conversations with Kaizen and Suna users become a list of problems, each backed by what a user said.

## Decisions

- 2026-12-28, owner: implement this skill right after the interface skills.
- 2026-12-28, owner: the interface skills follow the private reference rule of [PB-E05](README.md): structure only, written from scratch.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `docs/agents/workflows/write-brief.md` — the stage that receives the problems.
- `docs/agents/rules.md` — public content rules.

## Deliverables

- `docs/agents/workflows/find-problems.md`, with entry points in `.claude/skills/find-problems/SKILL.md` and `.agents/skills/find-problems/SKILL.md`.
- The `available` row of `find-problems` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Record each quote with its source and a role instead of a name.
- [ ] Separate a problem from a requested solution and from an observation.
- [ ] Count distinct people, not repeated quotes.
- [ ] Define where recordings and transcripts stay, outside every repository.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Run the skill on one fictitious conversation with a problem, a requested solution, and a repeated quote.

## Acceptance criteria

- [ ] No problem exists without at least one quote and its source.
- [ ] No name, contact, or health data of a user enters a repository.
- [ ] The output is accepted as an input of `write-brief`.

## Out of scope

- Contacting users.
- Journey maps.

## Result

Not started.
