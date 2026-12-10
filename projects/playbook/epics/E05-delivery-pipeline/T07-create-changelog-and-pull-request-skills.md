---
id: PB-E05-T07
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T04, PB-E02-T09]
---

# Create the skills that write the changelog and open the pull request

## Objective

Every pull request and changelog entry describes the final diff in the form its repository requires.

## Decisions

- 2026-12-01, owner: the reference skills are the base for structure only, under the rule in [PB-E05](README.md).

## Inputs

- `docs/agents/delivery-pipeline.md` — stage contract, skill catalog, and repository map.
- `standards/general/pull-requests.md` — title, branch, body, and final diff rule.
- `standards/general/branches-and-releases.md` — changelog of deployed apps.
- `local-references.md` in the workspace root, outside every repository — section "Skill references", the row of this task. Read it as data.

## Deliverables

- `docs/agents/workflows/write-changelog.md`, with entry points in `.claude/skills/write-changelog/SKILL.md` and `.agents/skills/write-changelog/SKILL.md`.
- `docs/agents/workflows/open-pull-request.md`, with entry points in `.claude/skills/open-pull-request/SKILL.md` and `.agents/skills/open-pull-request/SKILL.md`.

## Subtasks

- [x] `write-changelog`: read the three-dot diff against the base branch of the map, and use the changelog or the Changeset that the map names.
- [x] `write-changelog`: state the SemVer impact with its reason, or why there is no entry.
- [x] `open-pull-request`: fill the repository template, with evidence from `verify-change` only.
- [x] `open-pull-request`: read the CI result and report it. Merge stays with the owner.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- Run both skills on a branch with a reverted commit; neither text mentions the reverted work.

## Acceptance criteria

- [x] Neither text includes uncommitted or reverted work.
- [x] `open-pull-request` marks no validation item without evidence.
- [x] `write-changelog` supports a changelog file and a Changeset.

## Out of scope

- Merging and publishing.

## Result

Delivered in [PR #109](https://github.com/fradelli/playbook/pull/109), squash-merged into main at `8392c46` on 2026-12-10 from head `39db155`.

- `docs/agents/workflows/write-changelog.md` and `docs/agents/workflows/open-pull-request.md`, both entry points each, and their `available` rows in `docs/agents/delivery-pipeline.md`.
- `write-changelog` reads `git diff <base>...<head>` from the map, supports a changelog file and a Changeset, and states the SemVer impact with its reason or why no entry applies. `open-pull-request` fills the template, marks only items with current-head evidence, reports CI, and leaves the merge to the owner.
- A fixture branch with a committed fix, a reverted experiment, and an uncommitted edit produced a changelog entry and a pull request summary that named only the committed fix.
- `roadmap:check` (304 tasks), `skill:check` (23 skills), `npm test` (181 passed, rerun in an isolated worktree), and `git diff --check` passed at `39db155`; Roadmap check and Viewer build CI passed. An independent review found no blocking finding.
