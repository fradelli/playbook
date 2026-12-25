---
id: KZ-E00-T31
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Require the lint and structure gates for tooling changes

## Objective

A delivery that changes only scripts runs the lint and the structure check before its pull request opens.

## Context

- Checked on 2026-12-25 against `developer` (`cadc63a`): in the repository map, a `tooling` change has the gates `pnpm test:ci-scripts`, `pnpm format:check`, `pnpm docs:check`, and `git diff --check`. `pnpm lint`, which covers `scripts/`, and `pnpm structure:check` run only inside `pnpm run ci`, for the other code classes, and in the `Quality` job.
- KZ-E12-T22 changed the structure check itself, and the map did not require it to run. This is finding 9 of the [pilot record](../../../../docs/decisions/delivery-pipeline-pilot.md).

## Decisions

- 2026-12-25, owner: create this task with priority `P2`.

## Inputs

- `docs/agents/repository-map.json` — `gates`.
- `package.json` — scripts `lint`, `structure:check`, and `ci`.
- `.github/workflows/ci.yml` — job `Quality`.
- `fradelli/playbook: docs/agents/delivery-pipeline.md` — section "Repository map".

## Deliverables

- `docs/agents/repository-map.json` with `pnpm lint` and `pnpm structure:check` as gates of the `tooling` class.

## Subtasks

- [x] Add the two gates.
- [x] Run each gate of the `tooling` class on the current code.

## Validation

- `npm run skill:check -- <Kaizen root>`, run in the playbook, passes.
- `pnpm lint`, `pnpm structure:check`, and `pnpm docs:check` pass.

## Acceptance criteria

- [x] The map lists `pnpm lint` and `pnpm structure:check` for `tooling`.
- [x] The map passes the skill check of the playbook.

## Out of scope

- The gates of `feature`, `fix`, and `refactor`, which already run both checks through `pnpm run ci`, and of `documentation`, which changes no code.
- `pnpm i18n:check`, which the `tooling` class does not require either. It stays a known gap: the owner approved only the lint and the structure check.
- The local and remote CI differences: KZ-E00-T20.

## Result

Done on 2026-12-25 with [Kaizen PR #147](https://github.com/fradelli/nextjs-kaizen-app/pull/147), squash-merged into `developer` as `f7ac104`.

- The map lists `pnpm lint` and `pnpm structure:check` for `tooling`, and it passes the skill check of the playbook.
- Every gate of the class passed on the current code, and an independent agent review approved the change with no findings before the pull request opened.
- All seven CI checks passed on the merged head. `Governance` failed first with an HTTP 503 from GitHub while it read the playbook index, and passed when only that job ran again.
