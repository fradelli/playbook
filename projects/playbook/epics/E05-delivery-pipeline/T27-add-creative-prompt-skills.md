---
id: PB-E05-T27
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Add the creative prompt skills to Fradelli

## Objective

Claude and Codex write prompts for images, image edits, and videos through Fradelli, with the full content of the three source skills.

## Decisions

- 2026-12-29, owner: add the three skills now, in the fast track.
- 2026-12-29, owner: keep the content of each skill and change only its name.
- 2026-12-29, owner: each skill works in Claude and in Codex.
- 2026-12-29, owner: the owner has permission to use the source skills.
- The guides stay in Portuguese because the owner asked to keep the content. The workflows are in English.

## Inputs

- `docs/agents/delivery-pipeline.md` — Skill catalog, Skill families, and Skill template.
- `docs/agents/workflows/fradelli.md` — Steps, where the requests are routed.
- `scripts/skill-check.mjs` — structure that each skill must follow.
- Three skill files supplied by the owner, outside the repository: `orieng-image-creator`, `orieng-image-editor`, and `orieng-video-creator`.

## Deliverables

- `docs/agents/references/creative-prompts/` with the complete guide of each skill.
- `docs/agents/workflows/` with `write-image-prompt.md`, `write-image-edit-prompt.md`, and `write-video-prompt.md`.
- Entry points of the three skills in `.claude/skills/` and `.agents/skills/`.
- The skill catalog, the Fradelli workflow, and the native Fradelli definitions with the new requests.

## Subtasks

- [x] Copy each guide and change only its name.
- [x] Create the workflows and the entry points.
- [x] Route the requests in the Fradelli workflow.
- [x] Compare each guide and description with its source.
- [ ] Run each skill in Claude and in Codex.

## Validation

- Compare each guide and description with its source file: only the name differs.
- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`.
- Ask for one image prompt, one image edit prompt, and one video prompt in Claude and in Codex, and compare each answer with the format of its guide.

## Acceptance criteria

- [x] Each guide has the full content of its source skill, with only the name changed.
- [x] Each skill has an entry point for Claude and one for Codex, with the same description.
- [ ] Claude answers one request of each skill in the format of its guide.
- [ ] Codex answers one request of each skill in the format of its guide.

## Result

Not started.
