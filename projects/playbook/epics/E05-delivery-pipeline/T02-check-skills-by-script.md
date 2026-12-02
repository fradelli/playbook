---
id: PB-E05-T02
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T01]
---

# Check the skills by script

## Objective

A script rejects a skill or repository map that does not follow the pipeline contract.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `docs/agents/repository-map.schema.json` — map format.
- `scripts/roadmap-check.mjs` and `scripts/roadmap-check.test.mjs` — style of the current checks.
- `.github/workflows/roadmap-check.yml` — CI job.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `scripts/skill-check.mjs` and `scripts/skill-check.test.mjs`.
- `package.json` with `skill:check`, and the new test file in `test`.
- `.github/workflows/roadmap-check.yml` running `skill:check`.
- `docs/agents/workflows/update-roadmap.md` in the skill template.

## Subtasks

- [x] Check that each skill marked as available in the catalog has one workflow and both entry points, and that no entry point is outside the catalog.
- [x] Check the frontmatter, the template sections, and the relative links.
- [x] Rewrite `docs/agents/workflows/update-roadmap.md` in the skill template, without changing its rules.
- [x] Check a repository map against the schema, with the path as an argument.
- [x] Reject local absolute paths in skills and maps.
- [x] Add one rejected fixture for each rule.

## Validation

- `npm run skill:check`, `npm test`, and `git diff --check` pass.
- Remove one entry point of `update-roadmap` and confirm that `skill:check` fails; then restore it.

## Acceptance criteria

- [x] `npm run skill:check` fails for a missing entry point, a missing section, a broken link, an invalid map, and a local absolute path.
- [x] CI runs `skill:check` on every pull request.
- [x] `update-roadmap` passes the check.

## Out of scope

- Judging the quality of the text.

## Result

- 2026-12-01: [PR #73](https://github.com/fradelli/playbook/pull/73) merged. `npm run skill:check` validates the catalog, skills, links, frontmatter, local absolute paths, and repository maps, with one rejected fixture per rule; CI runs it in `.github/workflows/roadmap-check.yml`.
- `npm test` passed with 128 tests. Without the Codex entry point of `update-roadmap` the check failed, and it passed after the file was restored.
