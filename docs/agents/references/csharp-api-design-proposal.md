# C# API design proposal

Status: proposal for skill design, not the approved shared C# standard. The source was the Suna architecture review PDF dated 2026-12-09, pages 2-10. This text records the relevant decisions in portable form; execution does not require that local PDF. PB-E05-T12 still owns approval of the shared standard. An approved repository architecture takes precedence over this proposal.

## Suggested shape

One modular ASP.NET Core application. Api owns HTTP DTOs/controllers, authentication/policies, error translation, OpenAPI and composition. Domain owns feature-specific rules, use cases/results and required ports; it depends on its own types and the base platform. Infrastructure implements actual external dependencies. Api may reference Infrastructure at composition; Domain must not reference it or HTTP/ORM frameworks.

Use direct use-case invocation, explicit mapping and interfaces only for real boundaries. Do not introduce a mediator, generic repository, event bus, external cache or automatic mapper just to populate a template. An Application project is a later complexity-driven choice, not an obligatory fourth layer.

The PDF proposed .NET 10 and EF Core 10/Npgsql for persistent features. These are proposal versions, not a timeless latest-version assertion or approval to install them. At execution, verify the selected SDK/package compatibility and repository policy. Centralize package versions and use typed startup-validated configuration. Do not add an ORM, connection string or empty persistence service to an in-memory feature.

## HTTP and operational boundaries

Keep controllers thin and validate at the trusted backend boundary. Define auth/resource policy per route. Central error handling, structured redacted logs, correlation, liveness/readiness, cancellation and explicit integration timeouts support operation. New contracts can use approved ProblemDetails conventions; migrated contracts preserve their observed error envelope unless an intentional difference is approved.

Next.js keeps presentation and client-state responsibilities. During coexistence, one effective owner serves each method/path per environment. Other routes and session issuance stay at their existing owner until their own approved plan transfers them. Shared client base-URL replacement is not a route-level cutover.

## Persistence when actually needed

For persistent features, the plan names table readers, writers, schema owner and transaction boundary. Existing tables are not recreated by a bootstrap migration. Use least-privilege runtime access; schema changes use a separate reviewed process. No startup auto-migration or production database access is implied by scaffold creation.

Explicitly map existing database names/types/nullability/defaults/keys. A write cutover needs compatibility and recovery proof, including old writers/jobs. A route rollback is sufficient only for a stateless read with no effects; do not generalize it to writes.

## Correction for the Suna catalog pilot

The PDF assumed GET /sports queried PostgreSQL and proposed DB-backed pilot checks. Source mapping later established that ListSportsUseCase builds its response from constants. The table sports relates to profile foreign keys but is not read by this use case. For this slice, omit EF/Npgsql/DB credentials, database health checks and catalog-empty scenarios that the fixed source cannot produce. Preserve exact source ordering and labels.

The pilot can prove HTTP contract, wiring and coexistence. It cannot prove PostgreSQL mapping, write transactions or session migration. Nest constants, target constants and profile reference data can drift; ownership and coordinated changes belong in the migration plan.
