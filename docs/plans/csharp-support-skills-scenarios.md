# C# support skills: scenario verification

Date: 2026-12-10. Base: origin/main 48dc84d. Scope: three new workflows and six host adapters. Earlier bootstrap/endpoint drafts remain unchanged.

## Authority and integration

The owner authorized creation of change-database, add-integration and add-logging, without application migration. PB-E05-T13 already lists all three. The refreshed roadmap now marks that task PLANNED/P3, with PB-E05-T10, PB-E05-T12 and KZ-E15-T03 still dependencies. No status, priority or dependency change is made. The shared C# standard is still absent; the portable architecture reference remains a proposal.

The bootstrap/endpoint and mapping/planning workflows are registered together in this delivery. Execution still requires the relevant task, approved target rules and authorization.

Private references supplied only structural lessons about adapter boundaries and diagnostic responsibilities. No private generator, mandatory framework, formatting template, code or company-specific text was copied. No private script was executed.

## Instruction-level scenarios

These walkthroughs verify decisions prescribed by the workflows. They do not claim database execution, live provider calls, compiled C# tests or captured application logs.

| Case | Input | Required result and workflow evidence |
| --- | --- | --- |
| D1 | GET /sports is constants-backed; proposed EF adapter | Do not invoke persistence change; Do not use and Standards retain no-DB boundary |
| D2 | Nest owns table writes/DDL; C# requests baseline migration | Steps 1/3 stop ownership conflict and prevent existing-table recreation |
| D3 | Add nullable field while old runtime remains active | Steps 2/3/5 require old/new compatibility and upgrade plus fresh-install testing |
| D4 | Backfill fails halfway | Steps 3/5 require bounded resume and partial-state evidence |
| D5 | New writes cannot be read by old runtime | Step 6 rejects route-only rollback; pause/reconcile/roll-forward decision needed |
| D6 | SQL prepared but production execution not authorized | Steps 6/7 separate preparation from executing changes; no production mutation |
| D7 | Writer handoff ignores scheduled jobs/in-flight requests | Steps 1/7 require inventory and proof old writers are disabled |
| I1 | POST times out after possible provider commit | Steps 1/3 reject blind replay; reconcile/status lookup or uncertain outcome |
| I2 | Provider supports idempotency keys | Step 3 requires same key for logical operation and duplicate/retention/payload proof |
| I3 | Both gateway and client retry | Step 4 prevents multiplied attempts and enforces overall deadline |
| I4 | Caller cancels or provider returns permanent auth error | Steps 3/4 prevent default retries and propagate cancellation |
| I5 | Caller supplies external URL to credentialed client | Step 5 constrains destination and disallows default inbound credential forwarding |
| I6 | Provider unavailable; proposed empty-success fallback | Steps 2/4 require explicit product decision rather than silently hiding outage |
| L1 | Exception contains token, email and upstream response body | Steps 2/3/6 require dropping/redacting all emitted forms, not merely the template |
| L2 | Correlation contains newlines and oversized text | Steps 4/6 require bounded validated input and injection tests |
| L3 | Middleware already records request and exception | Step 1 assigns one event owner and avoids duplicate layer logging |
| L4 | Request object has synthetic secret fields | Steps 2/6 forbid wholesale serialization and assert marker absence in final sink fields |
| L5 | Sink fails or log level disabled | Step 7 verifies business outcome is not changed under the target policy |

## Check strategy and limits

Run roadmap:check, skill:check, npm test and diff --check on the integrated tree and skill-creator validation for the new host entries. The production catalog now registers all seven capabilities; no checker is weakened. Synthetic registration fixtures used during local drafting are not a substitute for this gate.

Independent review found no blocker in D2, I1 and L1: ownership prevents competing schema changes, ambiguous side effects prevent blind replay, and final logging output is checked for leakage. These are instruction-level findings, not executed application behavior.

PB-E05-T13 retains its standard-alignment and runtime validation obligations. No API, database, provider call or traffic change is part of this delivery.
