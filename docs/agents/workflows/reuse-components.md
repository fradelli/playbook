# Reuse components

## Role

Decide how the person can complete the task in the current interface before proposing a flow, drawing a wireframe, or writing code. After the code, prove that the screens and components are really shared.

## Use when

A proposal, wireframe, or implementation creates or alters a user flow, a screen, a dialog, a card, a list, a form, or any other interface element, including a refactor. `plan-change` calls it before it lists the files, and `implement-change` calls it when an element was not in the plan. `refine-task` calls steps 1 to 3 for a task that changes the interface. `verify-change` and `review-pull-request` call steps 6 to 8 on the finished code, so no pull request opens without them. The owner may also ask for it alone, to compare existing screens.

## Do not use when

The request affects neither interface design nor interface behavior (`plan-change` continues without it), or the request is to judge a whole pull request (`review-pull-request`, which calls this workflow for its part).

## Inputs

The request or task, the approved screen or mockup when there is one, and the target repository with its style guide, component pattern table, shared components folder, and installed design system version.

## Steps

Start where the person already is. Trace the current action through its result in the target product. Inspect the actual screen, controls, and states, including actions behind menus. Apply the [flow reuse rule](../../../standards/frontend/component-reuse.md#reuse-the-current-flow) and put the decision in the first row of the evidence table. For a design-only request, include the decision in the proposal. For a refactor, write that the flow does not change. If the implementation is unavailable, identify what still needs verification before claiming a gap.

1. Name the sibling screen. Search the routes and features for a screen that does the same job for another subject, such as the list of training plans for a list of nutrition plans. Read it in full: layout, order of the blocks, components, texts, empty, loading, and error states, and actions. Also list the moments of the screen, such as creating, reading, editing, running, and finished, and the action that leads to each one. Done when the sibling is named with its path, or the search that found none is recorded, and each action is marked as keeping or leaving the screen.

   When the task is about a component, list every place that uses it instead of a sibling screen, and check that a route still opens each place. A place that no route opens is not a reason to keep code; report it.
2. Skip this step when the task creates no screen. Only when the current screen cannot accommodate the task, start from the sibling if one exists. The new screen uses the same page component; only the data, texts, icon, and actions differ. When the page still belongs to one feature, extract it to the shared folder and move both screens to it in the same change. Do not write a second version of the screen, even a simpler one. Done when the plan names the page component both screens use.
3. List the elements the screen needs: header, search, list, card, menu, field, choice, confirmation, message, empty state, loading, and each action. For each one, follow the search order of the [component reuse standard](../../../standards/frontend/component-reuse.md#search-order): the application, the design system, the official recipe, and only then new code. Search by component name, icon, and message text, not only by the name you expect. Use the components, variants, tones, sizes, and tokens of the design system, without restyling them on one screen. Done when each element has a path or the list of places searched, and none has a color, size, or style of its own.
4. Fill the [evidence table](../../../standards/frontend/component-reuse.md#evidence), and add one row per visible difference between the screen and its sibling, or between the places that use the component. Compare every state, not only the common one: empty, without a name, long text, hover, focus, dragging, locked, loading, error, and each variant. A difference stays only when the subject requires it, such as a field that the other one does not have, or when the owner decided it. Ask the owner when removing a difference changes what a person sees or can do and no decision covers it. When the owner says that two places must be the same, every difference between them goes to the owner or is removed. Done when no difference is without a reason.
5. Measure before the code, because the old screen is gone after it. For an existing screen or component, record the size, position, and spacing of each part, its text, and its accessible name, at phone and desktop widths, in every place that uses it. Keep the numbers and the script outside the repository. Done when the numbers exist, or nothing existed before.
6. After implementation, test the full action at phone and desktop widths, including touch, keyboard, focus, cancellation, and recovery from errors. Repeat the measurement of step 5, and list every number that changed with its reason. Then put an image of each place that uses the component side by side, in each state of step 4, and look for what the numbers do not show, such as an icon, a color, or a missing control. Compare against the sibling when one exists. Add or update the row of each shared component in the pattern table of the project. Done when both widths were compared, in numbers and in images, and the table is current.
7. Count who builds each shared component. Search the code for every use of the component and of its frame, and open each one. When two files put together the same parts, such as the marker, the title, and the menu of a card, move that to the shared component. A file that passes ready content, an icon, a menu item, the order of the actions, or a ready sentence, such as "3 workouts · 45 min", still builds that part; pass data, such as the two numbers, and let the component decide. List what a person can do in each use, such as rename, order, duplicate, and delete, and in which states. A function that only one use has needs a decision of the owner; "the other page never had it" is not a reason. Then remove what the change left without use: components, types, hooks, and texts. Before removing a feature that a person can reach, ask the owner. Done when each shared component has one file that builds it, or a recorded reason, each use offers the same functions, or the owner decided the difference, and a search finds nothing left without use.
8. Prove that the screen stays. For each action marked as keeping the screen, on a throwaway database, run [the continuity probe](../references/screen-continuity.js) in the browser: start it with selectors for the screen, its title, and one item of its content, do the action, wait for the last state, and read the report. Do it from every place that offers the action; identical actions of one component may share a row that names the places. The screen was replaced when `kept` has a `false`, when the page lost the probe, or when `moments` shows a state that the task does not name. The positions of a drag in progress are one moment. Read `loading` to see what was loading: a field that saves is not a page that loads. When the scroll changed, compare `height` before and after; a shorter page moves the scroll by itself. Do not accept equal images, the code alone, or a passing suite as this proof. Done when each action has a row of the evidence table, and each failure went back to [implement-change](implement-change.md).

## Done when

The flow and each element have a decision. No difference between two uses of a shared component is open: a difference without a reason, or waiting for the owner, blocks the delivery, and a note in the report does not close it. Each new step or component has a documented need. When code changed, the implementation checks cover both widths, each shared component has one builder, and each action that keeps the screen has a measured row.

## Output

The evidence tables, the sibling screen, and the list of differences with their reasons, returned to the calling stage. They go into the change plan and the delivery report; do not create another record.

## Stop and ask

Ask the owner before creating a second pattern for a need that already has one, when the sibling screens already differ and nothing says which one is right, when a shared component must change on screens outside the task, when two uses of a component offer different functions, or when nothing says whether an action keeps the screen. Propose one option with its reason.

## Standards

- [Component reuse](../../../standards/frontend/component-reuse.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- The style guide and design system rules of the target repository.
