---
id: KZ-E07-T02
epic: KZ-E07
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E04-T04, KZ-E07-T01]
---

# Create the diet page for the day

## Objective

Show the structure of the date, allow choosing the day type, and navigate with good readability on mobile.

## Inputs

- `docs/plans/nutrition/E07.md`: epic plan.
- `docs/product/P0.md`: P0 product rules.
- `src/features/nutrition/application/nutrition-dto.ts`: DTOs from KZ-E07-T01.
- `src/app/dieta/page.tsx`: page to create or change.
- `docs/plans/pwa/OFFLINE-MAP.md`: section "Planned areas".

## Expected behavior

- 2026-12-22, owner: the page shows one card per meal of the day, in the style of the exercise card, and follows the [product rules of the epic](README.md#product-rules). The owner approved the clickable prototype. Calories and macronutrients appear only after the food catalogue exists.
- The page works online first. Offline use waits for KZ-E14-T08 (P3): read the plan of the day and write the chosen day type through one data access, with an `operationId` and one assignment per workspace and date, so the offline queue can be added later without changing the page. Target behavior from the offline map: the plan of the day opens from the device with the date and time of the data, and the chosen day type goes to the queue as "waiting to sync"; when another day type is already saved, both are shown and the user chooses (`write offline`).

## Deliverables

- Server-rendered page for the day's diet with date navigation.

## Subtasks

- [x] Show one card per meal, in the prescribed order.
- [x] Implement previous date, Today, and next date in `America/Sao_Paulo`.
- [x] Show times only when confirmed.
- [x] Ask for the day type when missing, without inventing a range or modules.
- [x] Indicate missing data without estimating it.
- [x] Implement empty and error states, including a workspace without a plan.

## Validation

- Component and navigation tests pass for previous date, Today, next date, a missing day type, and the empty and error states.
- Manual check of responsiveness on a phone-width viewport.

## Acceptance criteria

- [x] The page shows one card per meal, in the prescribed order, and shows a time only when it is confirmed.
- [x] A date without a day type shows a day-type choice and no range or modules.
- [x] Previous date, Today, and next date change the date in `America/Sao_Paulo`.

## Result

Done on 2026-12-23: [Kaizen PR #138](https://github.com/fradelli/nextjs-kaizen-app/pull/138), squash-merged into `developer` as `710b602`; all CI checks passed on the merged head. Planning in playbook PR #145.

- The browser check was made together with KZ-E07-T03, which replaced the option arrows with sliding cards.
