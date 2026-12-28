# Write tests

## Role

Prove each behavior that a change adds or fixes with a test that fails without the change.

## Use when

The change class reaches Test: after Implement in a `feature`, `refactor`, or `tooling` change, and before Implement in a `fix`. Also use it when verification or review finds a behavior without a test.

## Do not use when

The change plan is missing or incomplete (`plan-change`), the change is documentation only (`write-documentation`), or the request is to run the gates and record evidence for a commit (`verify-change`). A defect found by a test goes to `implement-change`.

## Inputs

The change plan (class, criteria, and planned files), the code diff (in a `fix`, the plan alone), the task, and the baseline. The repository map: gates, and the rule documents of each change type. Without a map, take the test command and test rules from the repository's entry rules and package scripts, name them in the report, and note the missing map for `map-repository`. The repository's existing test helpers. The stack section below that matches the change type, when there is one.

## Steps

1. List the behaviors to prove. Take each one from an acceptance criterion, a rule document, or the defect the `fix` corrects: the rule, each failure path, and each boundary the criterion names. In a `refactor`, list only behavior that no existing test proves; a rule tested in another unit still counts when no test proves how the moved unit applies it. In `tooling`, the behavior is the error the new check must reject. For each behavior, record the document line that states its expected value. Never take an expected value from the output of the code under test. When the cited line does not state the value, record the gap and ask the owner, even if the criterion states it. Done when every behavior has a source line.
2. Choose the lowest level that proves each behavior: a pure function or domain rule, then a module with fakes at its boundaries, then an integration test with the real service the repository rules require, and a browser or end-to-end test only for behavior that exists only there. Place and name the test by the repository's test rules, and reuse its helpers and fixtures. A test file outside the change plan returns to [plan-change](plan-change.md). Done when each behavior has a level and a planned file.
3. Write one test per behavior. Name it after the rule it proves. Assert the observable result: a returned value, a stored state, a message, an emitted event, or a rejection. Do not assert private structure. A test proves nothing when it only checks that a value exists, recomputes the expected value with the code under test, replaces the unit under test with a fake, or asserts what a fake was told to return. Use fictitious data: no real people, health data, credentials, or production identifiers. Put the source of an expected value in the test only as a short comment, when the name cannot carry it. Done when each listed behavior, failure path, and boundary has a test.
4. Prove that each new test fails without the change, with one command for every run of that test:
   - In a `fix`, commit the test on the tree without the fix, run it, and record that commit. Also record that the existing covering tests pass there, which shows the gap.
   - In a `feature` change, run the test on the base commit with only the test applied, in an isolated worktree.
   - In `tooling`, the test is the new check run on a fixture. Plant the error the check must reject in a disposable fixture, record the rejection, remove the error, and record the clean pass. Cover each rule of the check: with that rule disabled, at least one test must fail. When the check replaces an older one, run both on the same fixtures, and justify each case that the older one rejects and the new one accepts.
   - In a `refactor`, the behavior already exists: the test passes on the change, and on the base too when the unit existed there. Prove it by planting the smallest edit that breaks the rule, starting from a clean `git status` on the commit that holds both the change and the test, or in an isolated worktree at that commit. When another guard masks the plant, plant in every guard and say so, even in files outside the plan. A planted edit is not a change: never commit it, restore it with `git checkout -- <files>`, and confirm that `git status` is clean.

   The failure must be the test's assertion, read from the runner's report of failed tests, not from the exit code alone. In `tooling`, it is the check's own rejection message for the planted error. A compile error, a missing export, an infrastructure failure, or a timeout proves nothing: adjust the test so it builds and runs on that tree, then run it again. A test that passes without the change proves nothing either: rewrite it, or report that the behavior already existed. Done when each new test has a recorded assertion failure.
5. Run the same command with the change and confirm that each new test passes. In a `fix`, the stage ends after step 4: `implement-change` reruns the same command after the fix, and its passing run completes the row of step 6. Then run the covering suite: the repository's unit test command scoped to the folders of the changed files, or the full unit suite when the rules give no scope. When a test finds a defect, return it to [implement-change](implement-change.md) with the test and its output. Do not weaken an assertion to make a test pass. Done when the new tests and the covering suite pass on the changed tree, or, in a `fix`, when the handoff to `implement-change` names the failing tests and the command.
6. Record one row per behavior for `verify-change`, with these columns: behavior, source line, level, file and test name, command, failure without the change (commit, planted diff in a `refactor`, and assertion message), and pass with the change (commit), left open in a `fix` until Implement. Done when every behavior from step 1 has a row.

### Stack sections

A stack adds its own section here, as a `###` heading named after the stack, or in a file under `docs/agents/references/` linked from such a heading when the section is long, when its tests need more than the steps above: its test levels, runner commands, fakes, fixtures, and where each kind of test lives. A stack section adds detail. It never removes the proof of step 4 or the source of step 1. Until a stack has a section, use the repository's test rules.

### React interface

- **Pure function**: filters, formats, validation, and the choice between states. Prefer it: move the decision out of the component and test it there.
- **Component test**: what the person sees and does in one component. Find elements by role and accessible name, not by class, test ID, or component structure. Act as the person does, with a click or a key. Cover each state that depends on logic: empty, error, unavailable, and pending.
- **Browser test**: only what a simulated page cannot prove, such as layout, scroll, focus across pages, and offline. Judge the look and the contrast of one screen in [review-interface](review-interface.md), without a new test. Keep the tests that a repository already has for its design tokens.
- In a component test, load the real messages of the application and assert the text that the person reads. A fake translator that returns the key hides a missing message. Use one only to test a schema without a component.
- Replace only a boundary, such as the server action, the request, the session, the clock, the router, or a script from another company. Do not replace a design system component or a child component.
- Do not use a snapshot of the markup as the proof of a behavior. It changes with every edit and names no rule.

## Done when

Each behavior the change adds or fixes has a test that failed on its assertion without the change, or on a planted edit in a `refactor` or `tooling` change, and passes with it using the same command. In a `fix`, the passing run follows Implement.

## Output

The test files in the change diff, and the test table from step 6 in the stage report. `verify-change` copies the table into `.delivery/<task ID>/evidence.md`. Do not create another status store.

## Stop and ask

Ask the owner when no document line states the expected value of a behavior, when the lowest level that proves it needs a service or data the session cannot use, or when a criterion cannot be proven by a test. Stop after two rounds without progress and report the evidence.

## Standards

- [Delivery stages and change classes](../delivery-pipeline.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- [Validation by change type](../../../standards/general/pull-requests.md#validation-by-change-type).
- The test rules of the target repository, named in its map or its entry rules.
