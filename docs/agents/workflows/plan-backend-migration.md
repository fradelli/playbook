# Plan a backend migration

## Role

Turn an evidence-backed feature map into a reviewable destination, parity and coexistence plan before application changes.

## Use when

A caller wants to move or split a backend capability across runtimes or repositories and needs the migration planned.

## Do not use when

Only current behavior needs mapping (use map-backend-feature), a repository needs describing (map-repository), or an approved task needs its implementation file plan (plan-change). This skill does not scaffold or implement a destination.

## Inputs

The bounded feature map with revisions, intended outcome, constraints and approved choices; candidate target repositories and their available rules. Verify that relevant source changes have not invalidated the map.

## Steps

1. Separate approved decisions from recommendations and unresolved choices. Compare retaining the current implementation, front/server responsibilities and a separate API using actual callers, trust boundaries, reuse, state and operational cost. Preserve an explicit owner choice; do not reopen it without contradictory evidence.
2. Define target responsibility and unchanged responsibilities. Specify data ownership and authentication/session boundaries. Read-only or in-memory work does not require a fabricated database migration. Name what this pilot cannot prove.
3. Build a parity matrix linking each observed rule to source evidence, target expectation and an observable check. Include payload names, null/default behavior, array ordering, status/errors, headers and side effects where relevant. Prepare synthetic comparison cases during planning. Mark fixtures derived from source separately from captured runtime responses.
4. Design coexistence: one route owner per environment/phase, one writer per state surface, client/base-URL or proxy routing, contract generation, auth compatibility, rollout prerequisites, observability and rollback. Do not silently switch a shared API base URL when other routes remain on the old API. Preserve old behavior until target evidence and an authorized cutover exist.
5. Define the same-case old/new comparison procedure, only justified normalization, and explicit intentional differences needing approval. Refresh comparisons after source/target changes. Test timeouts, logging, throttling or retries separately when a response fixture cannot prove them.
6. Split implementation work by repository, dependency order and verifiable outcomes; identify exact existing files and proposed new boundaries without presenting unverified target paths as existing. Record prerequisites, gates, decisions, rollback triggers and who acts next. Use plan-task only if roadmap task creation is requested, and plan-change after a task is ready.
7. Deliver the plan and supporting case table. Distinguish a complete proposal from an executable plan: unresolved hosting, routing, contract or data decisions that affect execution remain explicit gates.

## Done when

The bounded migration proposal is reviewable, each behavior has a planned check, coexistence and rollback are concrete, and unresolved decisions are visible rather than filled with guesses.

## Output

A migration plan with revisions, responsibility decision, parity matrix/cases, staged ownership, implementation sequence, validation, rollback and owner decisions. Stop before application/bootstrap/schema changes or traffic movement.

## Stop and ask

Ask for decisions that alter behavior, target scope, access or cutover. Planning approval alone never authorizes migration implementation or deployment. Reuse existing choices; do not demand another approval just to write or test the plan.

## Standards

- [Shared rules](../rules.md).
- [Delivery contract](../delivery-pipeline.md).
- [Backend feature mapping](map-backend-feature.md).
- Target repository rules and available stack standards; unavailable standards remain prerequisites, not claimed implementations.
