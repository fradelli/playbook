# Change a database

## Role

Implement an approved persistence change with explicit schema and write ownership, compatibility checks and a realistic recovery path.

## Use when

A planned C# delivery changes stored data, mappings, constraints, queries or database schema.

## Do not use when

The feature is in-memory, only a migration proposal is requested, or schema ownership is unresolved. Do not add persistence to make a scaffold look complete.

## Inputs

Authorized scope and environment; target repository rules and change plan; affected schema/migrations, readers, writers, jobs and transaction boundaries; approved ownership and recovery decisions. Use synthetic or sanitized data for tests, never request secret files.

## Steps

Start from the decision of [check-database](check-database.md); run its steps 1 to 6 when the plan does not have them.

1. Classify the change: mapping/query only, additive schema, backfill, destructive schema, or writer transfer. List each affected table's schema owner, writer and readers before/during/after rollout, including jobs and cross-feature transactions. No table existence or ORM choice grants ownership. Stop dependent changes when two runtimes could independently manage the same schema or write the same invariant.
2. Inspect existing types, names, defaults, nullability, keys, indexes, concurrency and deletion rules. Compare code migrations with authorized database metadata when needed; report absent access rather than guessing deployed state. Keep a mapping-only change free of schema migrations unless the plan explicitly requires one.
3. Plan compatible expansion, bounded/resumable backfill and later contraction where appropriate. State lock risk, expected volume, batch size, transaction scope, timeout and failure behavior. A new ORM baseline must not recreate existing tables or replay old schema creation. Separate empty-install tests from upgrade tests.
4. Generate or implement only approved files using target tooling. Review the emitted SQL, not only model diffs. Keep schema/application artifacts together for review. The app role does not receive DDL privileges merely to start; do not run automatic production migrations at startup.
5. Prove behavior with an appropriate disposable database: fresh install, upgrade from representative prior schema/data, constraints/defaults and affected read/write behavior. Include partial backfill resume and concurrency where relevant. Ensure rolled-forward data remains readable by any old runtime expected during rollback. No-op or mocked persistence tests alone prove no SQL compatibility.
6. Define execution and recovery as separate from generating files. Name schema job/operator, environment, prerequisites, backup/restore evidence when warranted, verification queries and stop triggers. A destructive reverse migration is not automatically a safe rollback. If new writes make old code incompatible, specify pause/reconcile/roll-forward and owner decision instead of promising route-only reversal.
7. For writer transfer, account for queued jobs and in-flight requests before enabling the new owner; prove old writes are disabled and invariant boundaries transfer coherently. Do not introduce dual writes as an incidental migration technique. Execute only the authorized stage/environment; preparing SQL does not authorize applying it.
8. Run repository gates and record exact revision, reviewed SQL, test setup/results and unexecuted operational steps. Return evidence to verify-change.

## Done when

The scoped code/schema change passes applicable persistence tests and has reviewed ownership, rollout and recovery evidence. No unauthorized data or schema mutation occurred.

## Output

Diff, SQL review, ownership/compatibility matrix, test evidence and recovery procedure. For plan-only requests, return those as proposals without executing database commands.

## Stop and ask

Ask about conflicting ownership, destructive or irreversible scope beyond authorization, unavailable required database evidence, or an unsafe recovery assumption. Continue independent code/SQL review where possible.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- Approved target database/architecture rules and the scoped change plan.
- [C# design proposal](../references/csharp-api-design-proposal.md), as context only; the Suna catalog needs no database change.
