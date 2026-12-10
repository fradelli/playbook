# C# skill scenarios and local delivery

Date: 2026-12-10. Base: d1b17c2. Scope: skill instructions, host adapters, portable design reference and scenario review. No C# project or application code was created.

## Sources and authority

The Suna architecture PDF dated 2026-12-09 supplied a proposed three-project shape, direct use cases, explicit mapping, typed configuration and gradual coexistence. Its assumption that GET /sports reads PostgreSQL was corrected by the source-backed catalog map from the earlier local delivery. The portable [reference](../agents/references/csharp-api-design-proposal.md) preserves that distinction without depending on a local PDF file.

Private reference materials informed separation of bootstrap/endpoint responsibilities, layer order, collision preview and the distinction between a compiling skeleton and behavior delivery. No proprietary generator, paths, frameworks, code or text were copied. Those private repositories were read only.

## Scenario application

These are instruction-level walkthroughs, not compiled API tests. Inputs are synthetic except the already mapped sports catalog.

| Scenario and input | Expected decision and output | Applied result |
| --- | --- | --- |
| B1: Authorized new empty API destination, selected architecture/runtime, no business feature | Manifest first; create only approved foundation; run foundation gates; no endpoint/traffic/schema | Bootstrap steps 1-7 define manifest, scoped creation and separate foundation evidence |
| B2: Destination contains unrelated files and a colliding project/config | Inventory and stop dependent writes; preserve files; ask to resolve actual conflict | Steps 1-2 and Stop and ask prevent overwrite or implicit Git reinitialization |
| B3: Generator rerun would duplicate registration or overwrite a file | Preview/collision handling before writes; do not treat repeat generation as safe by assumption | Steps 2/4 require inspection and stop on collisions |
| B4: Catalog-only pilot, PDF says database-backed | Reconcile source correction; omit ORM/credentials/database readiness | Step 3 and portable reference explicitly exclude fictitious DB requirements |
| E1: New GET summary operation requested only as a plan | Define contract/auth/errors and future checks; no implementation authorization inferred | Use/Do not use, Inputs and Output keep result a proposal |
| E2: New endpoint authorized, existing API and approved plan | Rules/use case, actual adapters, thin HTTP, DI, tests/docs, gates | Steps 2-8 define dependency order and done condition at each layer |
| E3: Migrated GET /sports has an approved plan but no implementation authorization | Report the missing authorization boundary; no app or schema writes | Inputs, step 1 and Stop and ask distinguish plan approval from execution |
| E4: Migration authorized but source changed after mapping | Refresh evidence and affected parity plan before dependent implementation | Step 1 rejects stale map as sufficient proof |
| E5: Existing route/type name collision | Resolve bounded conflict; no duplicate route or generated overwrite | Step 2 requires collision-safe planned files |
| E6: Migrated legacy error envelope, new target uses ProblemDetails | Preserve source envelope unless intentional difference approved | Step 5 prevents silent wire-contract change |
| E7: write-tests/write-documentation unavailable in catalog | Execute authorized contract fallback and report it; do not claim those skills ran | Step 7 explicitly covers planned skills |
| E8: Future state-changing operation spans old/new writers | Require ownership, transaction and recovery plan; no automatic migrations or dual writes | Steps 4/8 and portable reference retain write-specific gates |

Independent parent-context review applied B2, E1 and E3 against the raw workflows and found no blocking issue. That review also confirmed the catalog pilot's no-database boundary. No host automatic discovery, dotnet compilation, live HTTP parity or deployment is claimed.

## Integration and remaining work

The seven workflows and both host adapters are registered together in this delivery. PB-E05-T14 owns feature mapping and migration planning (READY/P1). PB-E05-T13 owns bootstrap and the four C# change skills; its PLANNED/P3 state and existing dependencies remain for standard alignment and real delivery validation.

The catalog describes instruction availability. It does not approve the Suna architecture proposal, bootstrap an API, migrate an endpoint or prove runtime behavior. Remaining work is explicit in PB-E05-T13 and the migration plan: approved target architecture/runtime/repository, routing/cutover decisions, actual build/HTTP/parity evidence, and C# guidance in the generic test/documentation skills when those exist.

Run actual roadmap:check, skill:check and repository tests on the integrated tree. Earlier synthetic registration was only a local draft check; it is not the final integration gate.
