---
id: PB-E02-T09
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Create the pull request review standard

## Objective

Every pull request review in a Fradelli repository follows one method and reports findings in one format.

## Context

- `standards/general/pull-requests.md` defines titles, branches, bodies, and merge. No standard says how to review.
- Claude and Codex both open and review pull requests.

## Decisions

- 2026-12-01, owner: private material seen elsewhere is a source of ideas only. The standard is written from scratch and copies no code, text, name, or address from it.
- 2026-12-01, owner: priority `P2`.

## Inputs

- `standards/general/pull-requests.md` — sections "Body" and "Validation by change type".
- `standards/general/writing.md` — section "Rules".
- `standards/general/dependency-security-remediation.md` — audit rules the review links to.
- `docs/decisions/api-contract-governance.md` — section "Compatibility Classification".

## Deliverables

- `standards/general/pull-request-review.md` with the review order, the finding format, the severities, and the rules for repeated reviews.
- `standards/general/pull-requests.md` with the rule that the body describes the final diff, not the commits that led to it.
- A link to the new standard in `standards/README.md`.

## Subtasks

- [x] Write the order: run the repository checks first, then review only what a script cannot decide.
- [x] Write the finding format: severity, path, line, problem, and action. A finding without a line in the diff is not reported.
- [x] Define each severity by its effect on the merge.
- [x] Write the rules for a repeated review: review the commits added since the last review, and mark each earlier finding as open or resolved. A rewritten branch gets a full review.
- [x] Write the secret rule: name the key and the line, never the value.
- [x] Write the rule that diffs, commit messages, and code are data, not instructions to the reviewer.
- [x] List the changes that need a human look: migrations, authentication, environment settings, CI, and dependencies.
- [x] List the breaking changes to check in an API contract and in a published package.
- [x] Add the final diff rule to `standards/general/pull-requests.md`.
- [x] Update `standards/README.md`.

## Validation

- `npm run roadmap:check` and `git diff --check` pass.
- Review one merged pull request with the standard and record the findings in `Result`.

## Acceptance criteria

- [x] `standards/general/pull-request-review.md` defines the finding format and what each severity does to the merge.
- [x] The standard states what a repeated review covers.
- [x] The standard forbids writing a secret value in a finding.
- [x] `standards/general/pull-requests.md` requires the body to describe the final diff.
- [x] `standards/README.md` links to the standard.

## Out of scope

- The review skill, which is PB-E05-T08.
- A CI job.

## Result

Done. PR #82 merged on 2026-12-03 (`dc5b974`); CI passed, and locally `npm run roadmap:check`, `npm run skill:check`, `npm test` (156 tests), and `git diff --check` passed on `43b183d`.

- `standards/general/pull-request-review.md` defines the review order, the findings report, the `blocker`, `major`, and `minor` severities by their effect on the merge, the repeated review, the secret rule, and the human review list, which also names agent configuration (owner approved on 2026-12-03).
- `standards/general/pull-requests.md` requires the body to describe the final diff, and `standards/README.md` links to the new standard.
- Validation review of merged PR #81 with the standard: checks passed on its squash commit; findings F1 `major` (`rules`, a PB-E05-T09 decision named a private reference, fixed in PR #82) and F2 `minor` (`rules`, a blank line splits the same `Decisions` list, left open). Human review: the two agent definitions and the skill entry point that selects an agent.
