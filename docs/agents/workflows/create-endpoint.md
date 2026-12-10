# Create a C# endpoint

## Role

Implement one approved HTTP use case in an existing C# API, preserving the target architecture and any required migration contract.

## Use when

A ready endpoint delivery has a verified baseline and file/check plan, for either a new operation or a migrated operation.

## Do not use when

Only a contract or migration proposal is requested, the API foundation is missing, or the route/behavior has not been decided. Use available planning helpers first; never assume a skill present on another branch is installed.

## Inputs

Task acceptance criteria, authorized implementation scope, target repository map/rules and change plan, approved route/contract/auth behavior and existing examples. A migrated operation additionally needs a current source feature map, approved migration plan, parity cases, coexistence and rollback decisions.

## Steps

1. Classify the operation as new or migrated. For new work, settle method/path, input/output/errors, trusted authorization and side effects from requirements. For migration, verify source/target revisions and plan approval; a source map or generated skeleton is not migration approval. Preserve wire names, null/default/order/status/header semantics and explicit intentional differences. Stop dependent work if the map is stale.
2. Inspect destination conventions and planned paths, route/type collisions, generators and DI. Preview generated changes when a generator exists; otherwise enumerate edits directly. Reuse the approved architecture; the [design proposal](../references/csharp-api-design-proposal.md) is not a mandatory implementation standard. Done when scope and collision-safe file set are known.
3. Implement rules and use case first. Use explicit inputs/results, feature-scoped naming and ports only for real external dependencies. Domain must not acquire HTTP/ORM or Infrastructure references under the proposed three-project shape. Honor the actual approved target dependency rules. Done when business behavior has focused tests.
4. Implement required adapters next: persistence, external calls, mappings, cancellation/timeouts and transaction boundaries. Skip this step with a reason when no adapter is needed. Do not add EF or repositories to a constants-backed catalog. For writes, use the approved state/schema ownership plan; no automatic schema mutation or dual writes. Done when adapter behavior and failure paths are verified.
5. Add the thin HTTP endpoint, request validation, identity/resource authorization, result/status/error mapping and OpenAPI contract. Keep business logic out of the controller. New endpoints follow the approved target error convention; migrations do not silently adopt ProblemDetails over an incompatible source envelope. Done when HTTP tests cover the observable contract, including unauthorized/invalid/not-found paths when applicable.
6. Register required services and validated typed configuration at composition. Confirm framework dependencies remain at their boundary and repeated registration is avoided. Do not add mediator, generic repository or mapper dependencies merely to match a private example. Done when the host starts under safe test configuration and the route resolves correctly.
7. Add behavior tests, contract/documentation updates and required release records. Invoke write-tests/write-documentation only if available; otherwise execute their catalog contracts and target rules directly and state the fallback. For migration, run same-case old/new parity with approved normalization; test effects, authorization and operational behavior that JSON snapshots alone cannot establish. No skipped/generated placeholder test counts as proof.
8. Run every applicable target gate and inspect complete diff against the plan. Prove route-specific coexistence and rollback in the approved nonproduction scope; changing traffic remains a separate authorized action. Report passed checks, unresolved gaps and exact revisions. A passing build does not demonstrate parity.

## Done when

All scoped acceptance criteria have current evidence; route, contract, validation, auth, DI and required adapters/tests/docs are complete. Migrated behavior also has approved parity/coexistence evidence. No unresolved scaffold placeholders remain in delivered code.

## Output

Endpoint diff and criterion/gate evidence for verify-change; or a clearly labeled plan/scenario result when implementation was not authorized. Do not claim a deployed or migrated operation from a local diff.

## Stop and ask

Ask for unresolved behavior, architecture conflicts, route collisions, stale migration evidence or missing implementation authorization. If foundation is missing, return a bootstrap prerequisite without creating it implicitly. If a referenced skill is unavailable, use an authorized contract fallback or report the prerequisite; never claim it ran.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- Target repository map, approved architecture and planned file/check boundaries.
- [Design proposal and pilot correction](../references/csharp-api-design-proposal.md), as context rather than a ratified shared standard.
