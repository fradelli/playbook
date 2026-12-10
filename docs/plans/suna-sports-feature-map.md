# Suna sports catalog: current feature map

Date: 2026-12-10. Skill applied: [map-backend-feature](../agents/workflows/map-backend-feature.md). Scope: GET /sports, its transport and catalog dependencies; no application changes.

## Provenance and evidence

Both source worktrees were clean when inspected. Source inspection, not a deployed HTTP capture:
- API: fradelli/nestjs-suna-api at d2e69d194378a75ee4e6eb43840d415805ab76cf.
- Web: fradelli/nextjs-suna-app at b62bc74778bca92d6000dcc65b106b2392c366cc.

Paths below are relative to the named repository. Symbols make the findings reproducible without a local workstation path.

| Evidence | Repository and path/symbol | Observation |
| --- | --- | --- |
| A1 | API: src/modules/players/presentation/http/list-sports/list-sports.controller.ts, ListSportsController.getSports | GET sports, 200 response DTO, documented 429 and 500; delegates to use case |
| A2 | API: src/modules/players/application/use-cases/list-sports/list-sports.use-case.ts, execute | Maps constants into fresh arrays/objects; no repository, database or network call |
| A3 | API: src/modules/players/domain/sport-code/sport-code.constants.ts, mvpSportsCatalog | Three codes and labels in fixed source order |
| A4 | API: src/modules/players/domain/player-level/player-level.constants.ts, playerLevels/playerLevelCatalog | Three ordered levels, shared by every sport |
| A5 | API: src/modules/players/presentation/http/list-sports/list-sports.schemas.ts, ListSportsResponseSchema | Required sports and levels arrays; sport code/name/availableLevels and level code/name |
| A6 | API: src/infra/http/http-platform.module.ts, HttpPlatformModule | Global throttler (120 requests/one minute), Zod validation/serialization and exception filter |
| A7 | API: src/infra/http/filters/global-exception.filter.ts, GlobalExceptionFilter | Normalized errors with code/message/path/requestId/statusCode/timestamp; logging depends on exception |
| A8 | API: src/bootstrap/setup-global-prefix.ts and setup-cors.ts | Optional configured prefix; origin allowlist/preview rules and configured credentials/methods/headers |
| A9 | API: prisma/models/player-profile.prisma, Sport and PlayerProfile | sports table exists; profile mainSportCode references Sport.code with Restrict deletion |
| A10 | API: src/infra/http/openapi/openapi-contract.spec.ts, expectedOperations | GET /sports contract lists 200, 429 rate_limited and 500 internal_error |
| W1 | Web: src/lib/api/generated/sandicts-api/sports/sports.ts | Generated GET function and query hook; query key /sports; AbortSignal forwarded |
| W2 | Web: src/lib/api/runtime/sandicts-api-request.ts | Shared API base URL, included credentials, optional bearer, JSON/error parsing and 401 refresh/retry |
| W3 | Web: src/features/prototypes/player-profile-onboarding/player-profile-onboarding-prototype.tsx, getSportsForScenario call | Prototype consumes local scenario data, not the generated catalog hook |

Search of Web src for listSportsControllerGetSports/useListSports found only generated definitions/types. A generated client exists; an active screen integration was not established. This does not prove absence of consumers outside the inspected repository.

## Current flow and observable contract

Generated web client (when invoked) -> shared fetch runtime -> configured API origin and /sports -> global HTTP platform -> ListSportsController -> ListSportsUseCase -> sport/level constants -> serialized DTO.

There is no request body, path parameter or query parameter declared on this operation. No route-specific authentication guard appears on the controller; the inspected global guard is throttling. Treat it as a public operation in the plan. Production prefix, CORS configuration and infrastructure behavior remain environment facts to verify without reading secrets.

| Behavior | Observed expectation | Evidence |
| --- | --- | --- |
| Catalog order | futevolei, beach_tennis, beach_volleyball | A2, A3 |
| Labels | Futevolei; Beach tennis; Beach volleyball | A3 |
| Level order/codes | beginner, intermediate, advanced | A4 |
| Level labels | Beginner, Intermediate, Advanced | A4 |
| Per-sport levels | All three levels, same order | A2 |
| Payload shape | sports and levels required; string names; no nullable catalog fields declared | A5 |
| Success | 200 JSON DTO | A1, A5, A6 |
| Errors | 429 rate_limited and 500 internal_error documented, normalized global envelope | A1, A7, A10 |
| State effects | No persistent write or external call in catalog use case | A2 |

Correction to an architecture-level interpretation: GET /sports does **not** read PostgreSQL. The whole Nest application imports PrismaModule in src/app.module.ts; that startup dependency is different from the use-case dependency. A focused catalog comparison need not start the entire database-backed application.

## State ownership and limits

The constants own this response. Nest retains profile persistence and the sports foreign-key table. The schema alone does not establish that its deployed rows match the constants. If a C# copy is introduced, three representations can drift: Nest constants, C# constants and database rows. Freeze catalog changes during the pilot or change them together under a versioned review; do not move table ownership in this slice.

This pilot can validate C# HTTP scaffolding, serialization, OpenAPI/client compatibility and route coexistence. It cannot establish PostgreSQL integration, transactions, write ownership, authenticated session migration or actual UI onboarding integration.

## Verification gaps and next action

The OpenAPI test is contract evidence, not a captured catalog response. No dedicated list-sports use-case spec was found in the bounded src/test search. API package.json test:e2e only prints that E2E tests are not configured; it is not a delivery gate that proves HTTP behavior.

Before implementation, agree on C# repository/runtime and routing. Before cutover, capture same-case Nest/C# responses including public access, malformed bearer, prefix/CORS, throttle/error envelopes and generated-client behavior. Verify actual target environment settings through approved configuration metadata. Never infer those values from defaults. Refresh this map when any cited source changes.

Destination and validation proposal: [migration plan](suna-sports-migration-plan.md).
