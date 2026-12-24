---
id: KZ-E07-T03
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E07-T02]
---

# Record choices, adherence, and comments

## Objective

Present the options of the active plan and record the actual outcome of each meal.

## Context

- 2026-12-22, owner: the [product rules of the epic](README.md#product-rules) define the meal card, its inputs, and its toggles. Review this task against them before starting.

## Inputs

- `docs/plans/nutrition/E07.md`: epic plan.
- `docs/product/P0.md`: P0 rules for states and transitions.
- `docs/plans/accounts/ACCOUNT-DATA-MAP.md` (KZ-E17-T07, not published yet): where the plan's options and quantities live.
- `src/lib/security/authorization.ts`: authorization of mutations.
- `src/features/nutrition/`: feature code from KZ-E07-T01 and KZ-E07-T02.
- `docs/plans/pwa/OFFLINE-MAP.md`: section "Planned areas".

## Expected behavior

- Offline, each meal is recorded on its own and goes to the queue as "waiting to sync". The last record of the same meal wins with the same plan version; with another plan version, the user chooses (`write offline`).

## Deliverables

- Meal components and Server Actions with state and revision.

## Subtasks

- [ ] Differentiate main item, complement, and alternative.
- [x] Preserve original quantities and units.
- [x] Avoid converting an alternative into a clinical equivalence.
- [x] Record `followed_plan`, `followed_different`, `skipped`, and comment.
- [x] Require a description for a different meal and clear incompatible fields.
- [x] Preserve the draft on error and detect concurrency.

## Validation

- Compare the options shown with the plan of the workspace.
- Tests cover each transition of the P0 rules, a missing description for a different meal, and a concurrent revision conflict.

## Acceptance criteria

- [x] After a reload, the recorded status and comment of each meal are restored.
- [x] The recorded execution leaves the plan data unchanged and is not visible from another workspace.
- [x] `followed_different` without a description is rejected by the server.

## Result

Done on 2026-12-23: [Kaizen PR #139](https://github.com/fradelli/nextjs-kaizen-app/pull/139), squash-merged into `developer` as `cfc6e2d`; all CI checks passed on the merged head. Planning in playbook PR #145.

- The owner tested and approved the page with synthetic data on 2026-12-23.
- The person does not choose the status or type a description. The server sets the status from the foods concluded and writes the description of a different meal from them; the database rejects `followed_different` without one.
- The card tells plan foods, options, and extra foods apart. It has no separate mark for a complement, so that subtask stays open.
- Recording offline is not delivered; it belongs to KZ-E14.
- The migration has not been applied to a real database.
