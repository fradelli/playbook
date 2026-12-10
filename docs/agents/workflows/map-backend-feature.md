# Map a backend feature

## Role

Describe one existing backend feature from source evidence, so a later decision can preserve its behavior.

## Use when

A caller asks how a bounded backend capability works or needs its current behavior mapped before migration.

## Do not use when

Repository setup is the question (use map-repository), the destination needs choosing (use plan-backend-migration), or implementation is already approved and planned.

## Inputs

The feature boundary, source repositories, existing repository maps and rules, and prior owner decisions. Read only the relevant paths; never inspect secret files.

## Steps

1. Record repository identity, commit, relevant working-tree changes, and investigation date. Resolve entry routes and actual callers before following their dependencies. Distinguish generated client availability from a screen actually invoking it.
2. Trace route, middleware/guards, request validation, use case, domain rules, ports, adapters, storage and external effects. Record exact paths and symbols or line anchors. A table existing in the schema does not prove the feature reads it. Separate operation dependencies from whole-application startup dependencies.
3. Describe observable behavior: method and configured prefix, authentication, headers, status codes, field names/types, optional versus null values, defaults, ordering, errors and side effects. Separate source observations, documentation claims, runtime evidence and unknowns. Do not call a documented error a reproduced response.
4. Identify state ownership, readers/writers, related features and shared invariants. Include callers' caching, generated contracts and transport behavior when they affect compatibility. Do not broaden the map into unrelated modules.
5. Link existing tests to behaviors and name uncovered cases. Run only authorized checks with safe inputs; static inspection is sufficient for a map but is not runtime parity evidence. Record missing access or environmental information explicitly.
6. Produce the map in the caller's requested location, with scope, evidence ledger, behavior and dependency tables, test gaps and open questions. Include enough provenance to refresh affected observations after source changes.

## Done when

Every scoped entry point has a traceable behavior and dependency map, evidence is distinguishable from inference, and gaps have an impact and next action.

## Output

A backend feature map with source revisions and references. Report confidence and limits; hand destination decisions to plan-backend-migration. No application code, schema, deployment or roadmap status changes.

## Stop and ask

Ask when the feature boundary is materially ambiguous or required source is inaccessible. Continue independent mapping and label unresolved facts. Do not require a database merely because the application uses one elsewhere.

## Standards

- [Shared rules](../rules.md).
- [Delivery contract](../delivery-pipeline.md).
- Target repository rules and verified repository map.
