---
id: PB-E05-T32
epic: PB-E05
project: playbook
repository: fradelli/playbook
depends_on: [PB-E02-T16]
---

# Create the database check skill

## Objective

The Fradelli agent checks every database change before the code and proves it after, so no delivery stores more than it needs.

## Context

- In KZ-E06-T66, the agent created a table for the order of the programs. The owner asked whether a column was enough, and it was: every program already has its own row.
- An audit of the 51 tables of Kaizen on 2027-01-01 found the same problem in tables that exist.
- `change-database` covers only a C# API, and starts after the plan chose the structure.

## Decisions

- 2027-01-01, owner: create a skill that checks the database every time that a change touches it, not only for new tables.
- 2027-01-01, owner: the skill belongs to Fradelli, and its agent uses it.

## Inputs

- `docs/agents/delivery-pipeline.md`, sections "Skill catalog" and "Skill families".
- `docs/agents/workflows/change-database.md` and `docs/agents/workflows/reuse-components.md`.

## Deliverables

- The skill `check-database`, with its workflow and its two entry points.
- Its calls in the agent and in the stages that refine, plan, implement, verify, and review.

## Subtasks

- [x] Write the workflow, with an audit for a database that exists.
- [x] Connect the agent, the stages, and `change-database`.
- [x] Apply the steps to known cases.

## Validation

- `npm run skill:check`, `npm run roadmap:check`, `npm test`, and `git diff --check` pass.
- The steps are applied to changes whose right answer is known.

## Acceptance criteria

- [x] The agent calls the skill for any database change, and the delivery stops without its table.
- [x] The steps refuse the table of KZ-E06-T66 and accept its column.
- [x] The steps keep a table that has a reason.

## Out of scope

- Removing tables of Kaizen.
- An automatic check in the CI of a product.

## Result

The skill exists, and the agent and its stages call it. The author applied its steps by reading to these cases of Kaizen:

| Case | Result | Step |
| --- | --- | --- |
| `plan_position`, the first version of KZ-E06-T66 | Refused: no program is without a row, and "changes no existing table" is not a reason | 2 |
| The `position` column that replaced it | Accepted; it also showed one update per program, and no test of two saves together | 2, 5, 7 |
| `training_plan_name` | Refused: one name per program, and nutrition uses a column | 2 |
| `training_picker_preferences` | Refused: one row per workspace | 2 |
| `CatalogSport` | Refused: copies a list of the code, and no screen reads it | 1, 3 |
| `agenda_activity_revision`, `todo_revision`, `todo_reservation_revision` | Refused without a reader | 1, 2 |
| `training_set_prescription` | Kept: one exercise has many sets | 2 |
| `workout_run` | Kept: it lives only while the workout runs | 2 |

On 2027-01-01, another agent used it to audit the 51 tables of Kaizen. It confirmed the 14 tables that the author had marked to leave, and found one more. It also reported nine points to improve, such as an audit that leaves out indexes and tables that only grow.

**Not checked.** The skill on a new delivery.
