---
id: PB-E02-T14
epic: PB-E02
project: playbook
repository: fradelli/playbook
depends_on: []
---

# Define the business rule format and check it

## Objective

Every business rule file follows one template with fixed fields and examples, and `npm run roadmap:check` rejects a rule that breaks the format.

## Context

PB-E02-T13 placed approved business rules in `projects/<project>/business-rules/` with IDs and anchors, but left the rule fields, the rule states, and the example format open, and no check enforces them. The `define-rules` workflow asks for different fields than the standard.

## Inputs

- `standards/general/playbook-integration.md` — section "Business rules".
- `docs/agents/workflows/define-rules.md` — steps 2 and 4 and the Output, which list the fields of a rule.
- `scripts/roadmap-check.mjs` and `scripts/roadmap-check.test.mjs` — where the check runs and how it is tested.
- `scripts/build-roadmap-view.mjs` — section `documentTitles`, which names the templates in the viewer.

## Deliverables

- `templates/BUSINESS-RULES-INDEX-TEMPLATE.md` and `templates/BUSINESS-RULES-AREA-TEMPLATE.md`.
- The "Business rules" section of the integration standard with the rule fields, the states `Approved` and `Retired`, the example table, and the discrepancies file.
- The `define-rules` workflow returning rules in the same fields.
- `scripts/business-rules-check.mjs`, called by `roadmap:check`, with tests in `scripts/business-rules-check.test.mjs`.

## Subtasks

- [x] Write the two templates.
- [x] Describe the fields, states, examples, and discrepancies in the standard, linking the templates.
- [x] Align the `define-rules` workflow with the same fields.
- [x] Add the check and its tests, and run it from `roadmap:check`.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`; each passes.
- Copy the area template into a test project with a missing anchor, a duplicate ID, a missing field, and no example; the tests show that the check reports each one.

## Acceptance criteria

- [x] The integration standard lists the required fields of a rule and links both templates.
- [x] `roadmap:check` rejects a rule without its anchor, with an ID of another project, with a repeated ID, without a required field, with an unknown state, or without an example.
- [x] `roadmap:check` rejects an area file the product index does not link, and a link to a rule anchor that does not exist.
- [x] The `define-rules` workflow names the same fields as the standard.

## Out of scope

- Showing the rules on a page, which PB-E06-T08 does.
- Writing any product rule.

## Result

Merged on 2026-12-14 in PR #120 (`d532614`). Its status stayed `READY` until 2026-12-28, when each criterion was checked on `main` at `be37226`.

- The 16 tests of `scripts/business-rules-check.test.mjs` pass and cover each rejected case of the criteria.
- The standard links both templates, and `define-rules` names the same fields.
- CI passed on the pull request. No independent review is recorded.
