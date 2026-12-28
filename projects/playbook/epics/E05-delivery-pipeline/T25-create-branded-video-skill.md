---
id: PB-E05-T25
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T24]
---

# Create the branded video skill

## Objective

Product videos of Kaizen, Suna, and fradelli use the approved brand kits.

## Decisions

- 2026-12-28, owner: videos use the Kaizen, Suna, and fradelli brands.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog, skill families, and skill template.
- `brands/kaizen/`, `brands/suna/`, and `brands/fradelli/` — approved brand kits.

## Deliverables

- `docs/agents/workflows/create-video.md`, with entry points in `.claude/skills/create-video/SKILL.md` and `.agents/skills/create-video/SKILL.md`.
- The `available` row of `create-video` in `docs/agents/delivery-pipeline.md`.

## Subtasks

- [ ] Compare the video tools by license, cost, and local rendering, and ask the owner to choose.
- [ ] Write the script and scenes before rendering.
- [ ] Record product screens with fictitious data.

## Validation

- `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Create one horizontal and one vertical video and record the inspection in `Result`.

## Acceptance criteria

- [ ] The owner approves the script before the video is rendered.
- [ ] No video shows real user data.

## Out of scope

- Publishing on social networks.

## Result

Not started.
