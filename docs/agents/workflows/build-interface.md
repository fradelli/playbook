# Build an interface

## Role

Write the interface code of one screen or one interface change in an application, from its texts to its review.

## Use when

`implement-change` reaches the interface code of an application, or the owner asks to build or change a screen whose task is ready.

## Do not use when

The need belongs in the design system package (`change-component`, when the catalog marks it available), the request is to find components (`reuse-components`) or to judge a screen (`review-interface`), or the change has no plan (`plan-change`).

## Inputs

The change plan with its screen states, its screen texts, and the evidence table of [reuse-components](reuse-components.md), the criteria, and the approved mockup, when there is one. The style guide of the target repository, its component pattern table, its messages, its interface rules, and the installed version of its design system.

## Steps

1. Check the size. When the work covers more than one route, a migration, or more than about 15 files, and `change-plan.md` has no approved slices, return to [plan-change](plan-change.md) to split it. A sibling extraction that moves two screens to one page component is one slice. Done when the work is one slice, or the plan names the approved slice to build now.
2. Complete the states of the plan in a table with one row per state and what the person sees: with data, empty, loading, error, offline, unavailable action, long text, and many items. Mark a state that cannot happen, with the reason. Take the behavior from the criteria, the sibling screen, or the style guide. Done when no row is blank.
3. Write the texts of the plan into the messages before the code, and add the ones that a state still needs: the page title, the text of each state, labels, buttons, help, empty and error messages, confirmations, and the names that only a screen reader reads. Write them in every language of the application, with its vocabulary. A button names its action, an error says what to do next, and a text does not repeat what is beside it. Reuse a message that already exists with the same meaning. Done when each text has a key and a value in each language, before any markup uses it.
4. Confirm the components. Every element has its row in the evidence table, and the design system was searched before any `new` one. Read the types and the variants of each component in the installed version, not from memory or from another version. Done when each prop you will use was seen in the types.
5. Write the code under the repository's structure and layer rules:
   - Prepare values, conditions, and handlers before the `return`. The markup only places them. Extract a component or a hook when a part has its own state or purpose.
   - Use native controls and the design system components, with their variants, tones, and sizes. Use no color, text size, or style of your own. When no token fits, stop and ask; never propose a new color.
   - Build a form under the [form standard](../../../standards/frontend/react-hook-form.md).
   - Start from the narrow screen. Let rows wrap, let text take more lines, and do not fix the height of a box that holds text.
   - Give each action a keyboard path and a visible focus. Move the focus when a dialog opens or an item disappears.

   Done when each state of step 2 exists in the code.
6. Return the behaviors to prove, with the state and the criterion of each one, for the Test stage: [write-tests](write-tests.md) owns the tests, and its React section says where each one lives. In a `fix`, the failing test already exists, and it must pass now. Done when each state that depends on logic is in the list, or the failing test passes.
7. When the screen has a sibling, compare both as step 6 of [reuse-components](reuse-components.md) says, and correct each difference or record its reason. With or without a sibling, update the pattern table when a component was extracted or other screens can use it. Done when no difference is without a reason and the table is current.
8. Run [review-interface](review-interface.md) on the changed screen, with the base branch, and include the states of step 2. Correct each `blocker` and `major` finding that the change caused, and run the failed check again. Report a finding that existed before the change, and correct it only when the plan covers it. Done when no `blocker` or `major` finding of the change is open.

## Done when

The texts exist in every language, each state has code, each element has its row in the evidence table, the behaviors to prove are listed, and `review-interface` has no open `blocker` or `major` finding of the change.

## Output

The interface code and messages in the change diff. Return to the calling stage the table of states, the behaviors to prove, the updated evidence table, the report of `review-interface`, and what was not checked. Do not create another record.

## Stop and ask

Ask the owner when a state has no defined behavior, when the design system lacks a component, a color, or a size, and when the mockup conflicts with the style guide. Propose one option with its reason. Return to [plan-change](plan-change.md) for a file outside the plan.

## Standards

- [Component reuse](../../../standards/frontend/component-reuse.md).
- [Forms with react-hook-form and Zod](../../../standards/frontend/react-hook-form.md), when the screen has a form.
- [React frontend review](../../../standards/frontend/react-review.md).
- [Shared rules](../rules.md) and the style guide of the target repository.
