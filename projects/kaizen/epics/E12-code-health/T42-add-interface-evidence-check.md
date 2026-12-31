---
id: KZ-E12-T42
epic: KZ-E12
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [PB-E05-T28]
---

# Add the interface evidence to the governance check of pull requests

## Objective

The `Governance` check of Kaizen refuses a pull request that changes interface code without the evidence of the `reuse-components` skill.

## Context

- On 2026-12-30 the owner found that starting a workout replaced the whole screen. On 2026-12-31 the owner found three places that build the same card.
- PB-E05-T28 adds the proofs to `reuse-components` and makes the Fradelli agent call it. A session that does not use the agent can still skip the skill.

## Decisions

- 2026-12-31, owner: a check always runs before a pull request.

## Inputs

- `standards/frontend/component-reuse.md`, section Evidence — what the pull request must show.
- `docs/agents/workflows/reuse-components.md`, steps 6 to 8 — how the evidence is collected.
- `fradelli/nextjs-kaizen-app: scripts/validate-governance.mjs` — the current check and its exceptions.
- `fradelli/nextjs-kaizen-app: .github/workflows/ci.yml`, job `governance` — what the check can read.

## Deliverables

- `scripts/validate-governance.mjs` and `scripts/validate-governance.test.mjs` with the new rule.
- `.github/pull_request_template.md` and `docs/delivery/PULL-REQUEST-STANDARD.md` with the format of the evidence.
- `.github/workflows/ci.yml` with the history that the check needs to read the diff.
- A Kaizen `CHANGELOG.md` entry.

## Expected behavior

- The check reads the changed files from the Git diff, never from the body.
- An interface file is a `.tsx`, `.module.css`, or `.styles.ts` file under `src` that is not a test.
- With an interface file, the body shows who builds each shared component and one measured row for each action that keeps the screen. Either part may say that none applies, with the reason.
- A component that more than one file builds needs a reason. A row where something was replaced is refused.
- Pull requests without interface files, Dependabot, and promotions need no evidence.

## Subtasks

- [x] Read the changed files from the diff, and fail when the diff cannot be read.
- [x] Validate both parts of the evidence.
- [x] Update the template, the standard, and the workflow.
- [x] Prove the rule with a planted error.
- [x] List the open pull requests that the rule would block.

## Validation

- `pnpm test:ci-scripts` passes with tests for each case of Expected behavior.
- `pnpm governance <event.json>` fails for a body without the evidence and passes for a complete one, on a real diff with an interface file.
- `pnpm run ci` and `git diff --check` pass.

## Acceptance criteria

- [x] A pull request that changes an interface file without the evidence fails the `Governance` check.
- [x] The same pull request passes with the complete evidence, or with a reason why none applies.
- [x] A pull request without interface files passes without the evidence.
- [x] A Dependabot pull request and a promotion pass without the evidence.

## Out of scope

- Checking that the evidence is true. The review does that.
- The same check in the other products.
- `src/app/globals.css` and texts in `messages/`.

## Risks

- Open pull requests with interface files fail after their next update. The owner chooses when to merge the rule, and KZ-E06-T54 and KZ-E12-T36 may go first.

## Result

Done on 2026-12-31: [Kaizen PR #168](https://github.com/fradelli/nextjs-kaizen-app/pull/168), squash-merged into `developer` as `4550949` after KZ-E12-T36 and KZ-E06-T54; all seven CI checks passed on `3659c1e`. Planning in playbook PR #234.

- Planted error, run locally on the real diff of Kaizen #167 (3 interface files): the validator fails without the evidence and passes with it. Dependabot and promotion events pass on the same diff. Unit tests cover a reason why none applies.
- Kaizen #168 has no interface file and passed the `Governance` job without the evidence.
- `pnpm test:ci-scripts` passes with 130 tests. The gates of `pnpm run ci` ran one by one locally, except `pnpm test:integration`, which passed in CI.
- When the rule merged, the open Kaizen pull requests were #157, #163, and #164, all from Dependabot, so it blocks none.

**Not checked.** A real pull request that the `Governance` job refuses for missing evidence. The next one with interface files shows the rule in CI.
