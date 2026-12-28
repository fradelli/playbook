# Build an interface

## Role

Write the interface code of one screen or one interface change in an application, from its texts to its review.

## Use when

`implement-change` reaches planned files that the repository map gives to this skill, or the owner asks to build or change a screen whose task is ready.

## Do not use when

The need belongs in the design system package (`change-component`, when the catalog marks it available), the request is to find components (`reuse-components`) or to judge a screen (`review-interface`), or the change has no plan (`plan-change`).

## Inputs

The change plan with the evidence table of [reuse-components](reuse-components.md), the criteria, and the approved mockup, when there is one. The style guide of the target repository, its component pattern table, its messages, its interface rules, and the installed version of its design system.

## Steps

1. Check the size. When the work covers more than one route, a migration, or more than about 15 files, split it into slices. Each slice leaves the application working and can be reviewed alone. Show the owner the slices, their order, and what each one delivers, and wait for approval before the first one. Done when the work is one slice, or the owner approved the list.
2. Write the texts before the code: the page title, labels, buttons, help, empty and error messages, confirmations, and the names that only a screen reader reads. Write them in every language of the application, with its vocabulary. A button names its action, an error says what to do next, and a text does not repeat what is beside it. Reuse a message that already exists with the same meaning. Done when each text has a key and a value in each language, before any markup uses it.
3. List the states of the screen in a table with one row per state and what the person sees: with data, empty, loading, error, offline, unavailable action, long text, and many items. Mark a state that cannot happen, with the reason. Take the behavior from the criteria, the sibling screen, or the style guide. Done when no row is blank.
4. Confirm the components. Every element has its row in the evidence table, and the design system was searched before any `new` one. Read the types and the variants of each component in the installed version, not from memory or from another version. Done when each prop you will use was seen in the types.
5. Write the code under the repository's structure and layer rules:
   - Prepare values, conditions, and handlers before the `return`. The markup only places them. Extract a component or a hook when a part has its own state or purpose.
   - Use native controls and the design system components, with their variants, tones, and sizes. Use no color, text size, or style of your own. When no token fits, stop and ask; never propose a new color.
   - Build a form under the [form standard](../../../standards/frontend/react-hook-form.md).
   - Start from the narrow screen. Let rows wrap, let text take more lines, and do not fix the height of a box that holds text.
   - Give each action a keyboard path and a visible focus. Move the focus when a dialog opens or an item disappears.

   Done when each state of step 3 exists in the code.
6. Hand the behaviors to [write-tests](write-tests.md), whose React section says where each test lives. Done when each state that depends on logic has its test.
7. Run [review-interface](review-interface.md) on the changed screen, with the base branch, and include the states of step 3. Correct each `blocker` and `major` finding that the change caused, and run the failed check again. Report a finding that existed before the change, and correct it only when the plan covers it. Done when no `blocker` or `major` finding of the change is open.
8. When the screen has a sibling, compare both as step 6 of [reuse-components](reuse-components.md) says. Done when both widths were compared, or there is no sibling.

## Done when

The texts exist in every language, each state has code, each element has its row in the evidence table, the tests are handed over, and `review-interface` has no open `blocker` or `major` finding of the change.

## Output

The interface code and messages in the change diff. Return to the calling stage the table of states, the updated evidence table, the report of `review-interface`, and what was not checked. Do not create another record.

## Stop and ask

Ask the owner before the first slice of a large change, when a state has no defined behavior, when the design system lacks a component, a color, or a size, and when the mockup conflicts with the style guide. Propose one option with its reason. Return to [plan-change](plan-change.md) for a file outside the plan.

## Standards

- [Component reuse](../../../standards/frontend/component-reuse.md).
- [Forms with react-hook-form and Zod](../../../standards/frontend/react-hook-form.md), when the screen has a form.
- [React frontend review](../../../standards/frontend/react-review.md).
- [Shared rules](../rules.md) and the style guide of the target repository.
