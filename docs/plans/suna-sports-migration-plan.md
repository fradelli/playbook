# Suna sports catalog: migration proposal

> Superseded on 2026-12-15 by [the C# decision](../decisions/suna-csharp-api.md). Coexistence, canary, and route rollback no longer apply. The parity cases stay as test reference for [SU-E04-T02](../../projects/suna/epics/E04-csharp-api/T02-serve-sports-catalog.md).

Date: 2026-12-10. Skill applied: [plan-backend-migration](../agents/workflows/plan-backend-migration.md). Source: [feature map and pinned evidence](suna-sports-feature-map.md). Status: reviewable proposal; implementation and cutover have not started.

## Decisions and recommendation

Approved: Suna is the first C# pilot; map and plan GET /sports before any migration code. Kaizen's current MVP stack is outside this slice.

Recommend a small C# API operation for the catalog, retaining Next.js presentation and NestJS for every other route. A browser-generated transport stays transport; the canonical domain catalog should not move into a Next page. Keeping the existing Nest operation is the lowest operational-cost option, but would not exercise the approved C# pilot. A Next server route would add a second backend convention without validating the selected runtime.

No database connection belongs in the C# catalog slice. Keep sports/profile tables, all writes and auth/session ownership in Nest. Do not use this pilot as proof that those later migrations are safe.

## Responsibility and coexistence

| Phase | GET /sports owner | Other API routes and state | Client/routing |
| --- | --- | --- | --- |
| Planning (now) | Nest | Nest unchanged | Existing base URL unchanged |
| Isolated comparison | Nest for existing consumers; C# only on explicit test origin | Nest; C# has no DB credentials or writes | Test harness selects target explicitly |
| Authorized canary | C# for selected catalog traffic | Nest | Route-specific switch at an approved gateway or hand-written transport boundary |
| Cutover | C# for catalog | Nest | Same public contract; only catalog route changes |
| Rollback | Nest | Nest | Revert catalog route switch and clear affected query cache if needed |

Do not replace the shared web API base URL: auth and profile operations still belong to Nest. Prefer an existing gateway with path-based ownership if available. No gateway was established by this map; otherwise propose an explicit /sports-only resolver in the hand-written request runtime. Choose one mechanism before implementation. Generated sports.ts is regenerated from OpenAPI, never manually edited.

C# must accept the existing public request without requiring a session. Browser transport can send credentials and bearer headers even for this public route; preserve CORS/header handling and verify invalid-token behavior. Do not create a second session issuer or silently share signing secrets.

Freeze catalog changes while comparing. Nest constants remain the reference until cutover; any planned catalog change must update the parity cases and review C#/Nest constants against the profile table's allowed codes. No database query is required for the catalog endpoint; a future profile integration check can verify deployed reference rows separately.

## Parity matrix and comparison cases

These cases are derived from inspected source, **not** recorded production responses. The future harness sends the same inputs to both targets and stores sanitized status, relevant headers and JSON with source/target revisions and environment metadata.

| Case | Input | Required comparison | Evidence |
| --- | --- | --- | --- |
| S1 | GET /sports without credentials | 200; exact payload below; application/json | A1-A6 |
| S2 | Repeat S1 | Stable order/values; no write or external integration | A2-A4 |
| S3 | GET with optional bearer, including malformed token | Capture baseline first; public-route behavior must remain compatible, no forced login | A1, A6, W2 |
| S4 | Configured prefix + allowed/disallowed Origin; preflight when relevant | Same resolved URL and CORS allow/deny/credentials/header semantics | A8, W2 |
| S5 | Requests exceeding a controlled throttle window | 429 rate_limited envelope and relevant headers; verify limiter behavior separately | A6, A7, A10 |
| S6 | Controlled serializer/handler failure in isolated harness | 500 internal_error, public envelope, no internal details; logs checked separately | A7, A10 |
| S7 | Existing generated client against target | Decodes DTO; query key stable; abort/error handling retained; generated OpenAPI diff reviewed | W1, W2 |
| S8 | Catalog change proposed during coexistence | Block uncoordinated divergence; review code values against Nest profile invariant | A3, A9 |

Expected S1 JSON, derived from A2-A4:

```json
{
  "sports": [
    {"code":"futevolei","name":"Futevolei","availableLevels":["beginner","intermediate","advanced"]},
    {"code":"beach_tennis","name":"Beach tennis","availableLevels":["beginner","intermediate","advanced"]},
    {"code":"beach_volleyball","name":"Beach volleyball","availableLevels":["beginner","intermediate","advanced"]}
  ],
  "levels": [
    {"code":"beginner","name":"Beginner"},
    {"code":"intermediate","name":"Intermediate"},
    {"code":"advanced","name":"Advanced"}
  ]
}
```

Do not sort arrays or collapse missing/null/empty fields. Compare JSON objects independent of key order. For errors, validate timestamp format and request correlation separately before excluding their variable values from exact comparison; no blanket ignore list. Preserve labels exactly; localization is a separate product change. Baseline headers, status and error payloads must be captured before claiming parity. Re-run affected cases after source, target or configuration changes.

## Implementation sequence after approval

1. **C# API repository:** owner selects repository, supported runtime and minimal hosting model. Prepare bootstrap task with health/OpenAPI, validation, error contract, logging and required CI gates under available C# standards. Proposed new endpoint/catalog/test boundaries are logical names until that repository exists; no guessed file paths are presented as ready.
2. **C# API repository:** implement only GET /sports and the exact source-derived catalog, no persistence dependencies. Tests cover S1-S3 and serialization; parity harness isolates HTTP platform behavior and covers S4-S6. If a full Nest bootstrap needs DB configuration, use an isolated HTTP harness around the mapped controller/platform; don't add DB requirements to C#.
3. **Web or routing repository:** after API parity, implement the approved /sports-only routing mechanism. Existing potential web touchpoint is src/lib/api/runtime/sandicts-api-request.ts; generated output is src/lib/api/generated/sandicts-api/sports/sports.ts via its generator. Review contract diff, run S7, and demonstrate other routes still target Nest. If routing is in a gateway, split it into that repository's task instead.
4. **Operational cutover:** select environment and canary scope, confirm logs/metrics and rollback switch, run approved traffic comparison. Keep Nest operation deployable until acceptance. Removing the Nest route is a later task after the retention window, not part of the pilot by default.

Split tasks by repository using plan-task after the owner chooses task priority; each delivery uses start-task/plan-change and verified target commands. No app task has been created or started by this document.

## Acceptance, rollout and rollback

Accept only with source/target revisions, exact S1-S2 parity, public access and transport compatibility, controlled S4-S6 results, generated-client verification, and a rehearsed route-only rollback. This proposal does not claim those tests passed.

Observe route-specific request volume, latency, error status and correlation IDs without logging bearer/cookie values. Before canary, owner sets the observation window and tolerated error/latency thresholds using the baseline. Any unexpected payload/auth/CORS change stops promotion; threshold breach reverts the catalog route to Nest. No data rollback is needed because the slice writes no state. Keep all other routes and auth untouched by the switch.

## Open decisions and stop boundary

- Choose C# repository/runtime and hosting; current work did not verify an existing target.
- Choose path gateway versus explicit catalog-only client routing and identify its owner.
- Approve any intentional HTTP behavior differences; none are proposed now.
- Choose canary environment/window/thresholds and retention period before operational work.
- Assign roadmap task/priorities before delivery integration; do not invent them.

Next action: owner reviews this proposal. Approval to write these skills and this plan does not authorize migration code, bootstrap, schema changes or traffic movement.
