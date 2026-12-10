# Write documentation

## Role

Keep each fact that a change affects true in the one document that owns it.

## Use when

The change class reaches Document: after Test in a `feature`, `fix`, `refactor`, or `tooling` change. In a `documentation` change, it receives the change plan and makes the change itself.

## Do not use when

The output is a changelog entry or a Changeset (`write-changelog`), a pull request body (`open-pull-request`), task status or a task `Result` (`update-roadmap`, `finish-task`), or a domain rule that is not settled yet (`define-rules`).

## Inputs

The code diff against the base branch, or the change plan in a `documentation` change; the task; the repository map and the documentation rules it names, or, without a map, the documentation rules and checks of the repository's entry rules; the [writing standard](../../../standards/general/writing.md).

## Steps

1. List the facts that the final diff changes, or, in a `documentation` change, the facts that the change plan changes: behavior, rules, commands, configuration, contracts, paths, terms, and decisions. Read `git diff <base>...HEAD` and the uncommitted files of the planned change, not the commit history. A fact that a reverted or abandoned edit touched is not in the list. Tests and checks are forms, not facts: list the fact a new test proves, and mark whether its value changed. Done when every changed fact is listed with the diff line, or the change-plan line in a `documentation` change, that changes it.
2. Find the owner of each fact. Search the repository for the fact by its name, identifier, command, or term. The owner is the document that the repository rules assign to that kind of fact, such as a rule document, a decision record, a contract, a standard, or a README for commands. Every other document that states the fact is a copy. When no document owns it and the rules do not assign one, stop and ask, with a proposed location. Never create a second owner. When you notice a missing or duplicate owner for a fact the diff does not change, report it as a finding and leave it for another task. Done when each changed fact has one owner, or a question for the owner of the repository.
3. Decide where each code fact belongs, in this order: name, test, check, comment. A code fact is one the code itself can carry: a location, an invariant, or the reason for an implementation choice. Product rules and decisions belong to documents. Rename when a clear name carries the fact. Otherwise prove it with a test (`write-tests`), or enforce it with a check, such as a type, a lint rule, or a script. Write a comment only when none of the three can carry it, and make the comment say why, not what the code does. Done when each code fact has its form and a comment exists only after the other three were ruled out.
4. Update each owner document to describe the final state after the diff, in the present tense. Leave out the steps, attempts, and reviews that led to it. Keep history apart from the current state: it goes to the task `Result` or to an evidence document. Follow the structure and header the repository rules require. Done when each owner document states the final value of every listed fact.
5. Replace each copy with a link to the owner, or remove it when the link adds nothing. Fix every link that the change moves or breaks. Done when no other document restates a listed fact.
6. Run the documentation checks of the repository map, or of its entry rules without a map, such as link and frontmatter checks, and `git diff --check`. Read each changed fact back against the diff. When a document contradicts the code, return a code defect to [implement-change](implement-change.md) or report the document as wrong; do not rewrite the code from the document. Done when the checks pass and every changed fact matches the diff.
7. When the diff, or the plan in a `documentation` change, changes no documented fact, write that reason in the stage report, with the diff or change-plan lines that show it, instead of editing a document. In a `refactor`, "the value of the rule did not change" is a valid reason.

## Done when

Each fact the change affects is updated in the one document that owns it, every copy links to that owner, and the documentation checks pass; or the report gives the reason no document changes.

## Output

The documents in the change diff, and a table in the stage report: fact, owner document, change, and the copies replaced by links. When nothing changes, the reason. `verify-change` uses this table as evidence.

## Stop and ask

Ask when no document owns a fact and the repository rules do not assign one, when two documents claim the same fact and the rules do not settle which owns it, or when a document records a decision that the diff contradicts. Stop after two rounds without progress.

## Standards

- [Delivery stages and change classes](../delivery-pipeline.md).
- [Shared rules](../rules.md) and the [writing standard](../../../standards/general/writing.md), sections "Every text" and "Documents".
- [Validation by change type](../../../standards/general/pull-requests.md#validation-by-change-type).
- The documentation rules of the target repository, named in its map.
