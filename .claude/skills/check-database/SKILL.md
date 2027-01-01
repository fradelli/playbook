---
name: check-database
description: Before any database change, in any stack, check whether existing data or a column is enough before a new table, and look for repeated facts, missing constraints, slow queries, and an unsafe migration. Before a pull request, prove the change on a throwaway database. Also audits an existing database for unneeded tables.
---

# check database

Use the request and prior decisions from the caller. Follow [the shared rules](../../../docs/agents/rules.md) and [this workflow](../../../docs/agents/workflows/check-database.md). Reuse material already loaded in this context.
