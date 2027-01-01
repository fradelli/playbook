# Check a database change

## Role

Check that a database change stores each fact once, in the smallest structure that works, and keeps the existing data safe.

## Use when

A proposal, plan, or implementation touches a database: a table, column, type, default, constraint, index, relation, migration, seed, query, or transaction, in any stack. `plan-change` calls steps 1 to 6 before it lists the files. `implement-change` calls them when the change was not in the plan. `refine-task` calls steps 1 to 3 for a task that changes stored data. `verify-change` and `review-pull-request` call steps 7 and 8 on the finished code. The owner may also ask for it alone, to audit a database that exists; then follow [Audit an existing database](#audit-an-existing-database).

## Do not use when

Nothing stored, and no query, changes. To write the schema and migration of a C# API, use `change-database`, which receives the decision of this workflow.

## Inputs

The request or task, the current schema and its migrations, the code that reads and writes the affected data, the recorded decisions about it, and the database rules of the repository. Row counts come from a local or authorized database, by read-only queries. Never request or print a connection string or a password.

## Steps

Skip a step that the change does not reach, and say so in its row of the evidence. A change to a query needs steps 1, 5, 7, and 8.

1. Describe each fact before its structure. For each one, write what it means, who it belongs to, how many values one owner has at a time, who writes it, which screen or job reads it, and when it ends. Search the decisions and open tasks for the same data, because a table may already be planned to change or leave. Done when each fact has a reader in the current task. A fact without a reader is not stored.
2. Choose the smallest structure, and stop at the first that works:
   1. data that is already stored, or a value computed from it;
   2. a column in a table that has one row per owner;
   3. a new table.

   Look at how the sibling domain stores the same kind of fact, such as nutrition programs for training programs, and do the same. Before choosing a table because an owner has no row, count the owners without a row. A new table needs one of these reasons, with its evidence:
   - one owner has many values at the same time;
   - the item has its own identity, and other tables point to it;
   - old values are kept, and a named screen, job, or rule reads them;
   - the data has another owner, access rule, or lifetime;
   - a measurement shows that a column harms the main table.

   "It changes no existing table", "it is easier to remove", and "it is separate in the code" are not reasons. Done when each structure has its reason, and each new table says why a column does not work.
3. Look for the same fact stored twice: two tables with the same columns, a table with one row for each row of another, a copy of a list that lives in the code, and a JSON field that repeats columns. A copy stays only when it records the value of a past moment, or a measurement requires it, and then one place is named as the source. Done when each fact has one source.
4. Check each column and relation: the type, what empty means, the default, the limits that the database itself checks, the unique key, the foreign key with its delete rule, and the owner of the row, such as the workspace. Use JSON only for data whose shape is open and that no query filters. Use the names of the glossary. Done when an invalid value is refused by the database, not only by the screen.
5. Check each query and write: one query per item of a list, a list without a limit, a filter without an index, and an index that no query uses. Name what happens when two saves arrive together, and which writes belong to one transaction. For a table that grows with use, say how much and who cleans it. Done when each new index names its query, and each group of writes names its transaction.
6. Plan the migration: what happens to the rows that exist, whether the previous build still runs, which lock it takes and for how long, and how to go back. A migration that was applied is never edited. Split a removal in two deliveries: stop using, then remove. Name each database that it will change. Applying it to a database with data of the owner, and removing a table or column, need the owner's approval for that exact change; when the change is replaced by another one, ask again. Done when each database has an authorization or is marked as not authorized.
7. Prove it on a throwaway database: a new database, a database with data of the previous version, the refused values, and the two saves together when step 5 found that risk. Compare the rows before and after. Read the generated SQL, not only the model. Done when each check has a result, or is listed as not run with its reason.
8. Compare the final code with the decision. Search the writer and the reader of each new table and column, and the use of each thing that should have left. Check that the schema, the migrations, and the documents say the same. Done when nothing stored is without a reader, and nothing removed is still cited.

### Audit an existing database

For a database that exists, list every table with its columns, row count, writers, and readers, without changing anything. Apply steps 1 to 3 to each table. Count as a reader only code that the product runs; an import, a backup check, and a test do not count. Look also for reads through a relation, because a search by the table name misses them. Return four groups: removal already planned, with the task; candidate; needs study; and justified. Each candidate has its evidence and one recommendation. The owner decides each removal.

## Done when

Each stored fact has one source, one reader, and the smallest structure that works. No reason is missing, each check has a result, and no database was changed without authorization. An open difference between the decision and the code blocks the delivery.

## Output

This table, returned to the calling stage for the change plan and the delivery report:

| Fact or query | Structure | Why not a smaller one | Writer and reader | Checks and migration |
| --- | --- | --- | --- | --- |
| Order of a program | `position` column of the program | The value is new, and nothing computes it | The drag saves it; the program list reads it | Empty means never ordered; no row changes |

An audit returns its four groups instead.

## Stop and ask

Ask the owner before removing stored data, when nothing says whether old values must be kept, when two sources disagree about the same fact, and before a migration in a database with their data. Propose one option with its reason.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- The database, migration, and transaction rules of the target repository.
