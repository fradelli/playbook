---
id: KZ-E07-T01
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E05-T05, KZ-E17-T09]
---

# Project the diet and the day's execution

## Objective

Create one server-side projection of the active nutrition plan and the operational diet of the date in a workspace.

## Decisions

- 2026-11-30, owner: nutrition starts in the C# API. Replaced on 2026-12-10.
- 2026-12-10, owner: Kaizen keeps its current Next.js stack for now, so nutrition is built in the Next.js app and does not wait for KZ-E16-T01.

## Inputs

- `docs/plans/nutrition/E07.md`: epic plan.
- `docs/product/P0.md`: P0 product rules.
- `docs/architecture/DATA-MODEL.md`: data model.
- `docs/architecture/TARGET-ARCHITECTURE.md`: architecture rules.
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` (KZ-E17-T07, not published yet): where nutrition plans live per workspace.
- `src/lib/security/workspace.ts`: workspace resolution.
- `prisma/schema.prisma`: persisted records.

## Deliverables

- Workspace DTO with the plan, day type, meals, executions, and review.

## Subtasks

- [x] Resolve the active nutrition plan of the workspace.
- [x] Resolve workspace, date, and day type without inferring a missing load.
- [x] Preserve order, units, and source text.
- [x] Represent alternatives without invented equivalences.
- [x] Combine the plan with the existing records of the same workspace.
- [x] Cover a missing plan and invalid references.

## Validation

- Tests compare the projection with the plan stored in the test database, with two workspaces.
- Tests for a missing plan and an invalid reference pass.

## Acceptance criteria

- [x] The DTO of one workspace contains no plan or record of another.
- [x] Meal order, units, and source text in the DTO equal the stored plan.
- [x] A workspace without a plan returns a defined empty result, and an invalid reference returns a defined error instead of a partial DTO.

## Result

Done on 2026-12-23: [Kaizen PR #137](https://github.com/fradelli/nextjs-kaizen-app/pull/137), squash-merged into `developer` as `27d0405`; all CI checks passed on the merged head. Planning in playbook PR #145.

- Integration tests cover a workspace without a plan, a missing day type, order and stored text per workspace, records of an earlier version, and an invalid reference.
