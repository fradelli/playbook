---
id: KZ-E06-T52
epic: KZ-E06
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Correct the muscle data of the exercise catalog

## Objective

Give each muscle of the exercise catalog one name and one group, and add the muscles that the research left out, so the filters, the muscle map, and the set counts agree.

## Context

- The work was done in the same branch and pull request as the program editor, [KZ-E06-T31](T31-add-training-plan-editor.md), before this task had a file. This file records it.
- The rules, their exceptions, and the counts are in the Kaizen document listed in Inputs.

## Inputs

- `data/catalogs/exercicios.json`: the muscle entries of each exercise.
- `docs/plans/catalog/CATALOG-IMPORT-PLAN.md`: section "Muscle names and completed muscles".
- `scripts/validate-data.mjs`: the checks of `pnpm data:check`.

## Deliverables

- One name and one group for each muscle, with the known portion in `porcao`.
- The inferred entries, marked `completado_por_regra`, with the rule that added each one.
- Checks in `pnpm data:check` for repeated muscles, former names, and muscles in two groups.
- A Kaizen `CHANGELOG.md` entry.

## Subtasks

- [x] Give each muscle one name and one group.
- [x] Add the inferred muscles and mark their rule.
- [x] Refuse wrong muscle data in `pnpm data:check`.

## Validation

- `pnpm data:check` and `pnpm test:ci-scripts` pass.

## Acceptance criteria

- [x] `pnpm data:check` refuses a muscle that is repeated in an exercise, uses a former name, or belongs to two groups.
- [x] Every inferred entry names its rule and has no research source.

## Out of scope

- The editorial review of the catalog content.
- Adding exercises to the catalog: [KZ-E06-T51](T51-add-missing-exercises-to-catalog.md).

## Result

Done on 2026-12-31 in [Kaizen PR #161](https://github.com/fradelli/nextjs-kaizen-app/pull/161), squash-merged into `developer` as `99f022c`, together with KZ-E06-T31.

- `pnpm data:check` passes, and its tests refuse a repeated muscle, a former name, and a muscle in two groups.
- The catalog has 721 inferred entries. Each one names its rule, and none has a research source.
