---
id: DS-E00-T12
epic: DS-E00
project: design-system
repository: fradelli/design-system
depends_on: [PB-E02-T09]
---

# Add the breaking change checklist to the release review

## Objective

The review of a version pull request checks every kind of breaking change in the published package.

## Context

- `docs/governance/versioning-and-releases.md` classifies changes, but the pull request template only asks for the SemVer impact.

## Decisions

- 2026-12-01, owner: priority `P3`.

## Inputs

- `docs/governance/versioning-and-releases.md` — section "Classification".
- `docs/governance/releasing.md` — section "Version PR review".
- `.github/pull_request_template.md` — section "Validation".
- `fradelli/playbook: standards/general/pull-request-review.md` — breaking changes in a published package.

## Deliverables

- `docs/governance/releasing.md` with the checklist in "Version PR review".
- `.github/pull_request_template.md` with one line that points to the checklist.

## Subtasks

- [ ] List the checks: removed or renamed exports, props, variants, and tokens; a prop that became required; a changed default, token meaning, or accessible name; and a changed peer dependency range.
- [ ] Give each check its release class from the "Classification" section.
- [ ] Link the checklist from the pull request template.

## Validation

- `npm run format:check` and `git diff --check` pass.
- Apply the checklist to the diff of the last published version and record the outcome in `Result`.

## Acceptance criteria

- [ ] `docs/governance/releasing.md` has a check for exports, props, variants, tokens, defaults, accessible names, and peer dependencies.
- [ ] Each check names its release class.
- [ ] `.github/pull_request_template.md` links to the checklist.

## Out of scope

- Detecting breaking changes by script.
- Changing the SemVer classification.

## Result

Not started.
