---
id: PB-E05-T14
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E05-T02, PB-E05-T03]
---

# Create backend mapping and migration planning skills

## Objective

Map an existing backend feature and plan its migration with observable parity, coexistence and rollback before application code changes.

## Decisions

- 2026-12-10, owner: create map-backend-feature and plan-backend-migration, test them on Suna's sports catalog, and deliver the plan before any migration code.
- 2026-12-10, owner: priority P1. This item covers planning helpers, separate from the C# implementation skills in PB-E05-T13.

## Inputs

- `docs/agents/delivery-pipeline.md` — skill catalog and conditional routing.
- `docs/agents/workflows/map-repository.md` and `plan-change.md` — neighboring output boundaries.
- `scripts/skill-check.mjs` — workflow and host-entry contract.
- `fradelli/nestjs-suna-api: src/modules/players/presentation/http/list-sports/list-sports.controller.ts`.
- `fradelli/nestjs-suna-api: src/modules/players/application/use-cases/list-sports/list-sports.use-case.ts`.
- `fradelli/nextjs-suna-app: src/lib/api/generated/sandicts-api/sports/sports.ts`.

## Deliverables

- Canonical workflows and both host entries for map-backend-feature and plan-backend-migration.
- Catalog and conditional Fradelli routing.
- Source-backed Suna catalog map and migration proposal in `docs/plans/`.

## Subtasks

- [ ] Define distinct mapping and planning ownership and stop boundaries.
- [ ] Apply both skills to GET /sports with pinned source references.
- [ ] Integrate navigation and validate the delivery.

## Validation

- Run `npm run roadmap:check`, `npm run skill:check`, `npm test`, and `git diff --check`.
- Review the pilot against the inspected Nest and web source, including consumers, state ownership and uncovered behavior.

## Acceptance criteria

- [ ] Both skills have valid canonical workflows and matching Codex/Claude entry points.
- [ ] The map distinguishes observed behavior, runtime evidence and gaps with source revisions.
- [ ] The migration plan connects each scoped behavior to parity checks and defines route ownership, rollback and owner decisions.
- [ ] The Suna pilot identifies the constant-backed catalog and does not claim database, session or live UI migration coverage.
- [ ] No application, schema, deployment or traffic changes occur in this delivery.

## Out of scope

- Implementing or bootstrapping the C# API, migrating data, or changing Suna/Kaizen application code.
- Reordering the broader C# standard and implementation-skills roadmap.

## Result

Local skill and pilot artifacts are prepared for review. Runtime migration parity is a future implementation gate, not a result of this task.
