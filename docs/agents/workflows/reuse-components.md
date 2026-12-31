# Reuse components

## Role

Find, before any interface code is written, the screens and components that already solve the need, and decide what each element of the screen uses. After the code, prove that the screens and components are really shared.

## Use when

A change creates or alters a screen, a dialog, a card, a list, a form, or any other interface element, including a refactor. `plan-change` calls it before it lists the files, and `implement-change` calls it when an element was not in the plan. `refine-task` calls steps 1 to 3 for a task that changes the interface. `verify-change` and `review-pull-request` call steps 6 to 8 on the finished code, so no pull request opens without them. The owner may also ask for it alone, to compare existing screens.

## Do not use when

The change has no interface code (`plan-change` continues without it), or the request is to judge a whole pull request (`review-pull-request`, which calls this workflow for its part).

## Inputs

The request or task, the approved screen or mockup when there is one, and the target repository with its style guide, component pattern table, shared components folder, and installed design system version.

## Steps

1. Name the sibling screen. Search the routes and features for a screen that does the same job for another subject, such as the list of training plans for a list of nutrition plans. Read it in full: layout, order of the blocks, components, texts, empty, loading, and error states, and actions. Also list the moments of the screen, such as creating, reading, editing, running, and finished, and the action that leads to each one. Done when the sibling is named with its path, or the search that found none is recorded, and each action is marked as keeping or leaving the screen.
2. With a sibling, start from it. The new screen uses the same page component; only the data, texts, icon, and actions differ. When the page still belongs to one feature, extract it to the shared folder and move both screens to it in the same change. Do not write a second version of the screen, even a simpler one. Done when the plan names the page component both screens use.
3. List the elements the screen needs: header, search, list, card, menu, field, choice, confirmation, message, empty state, loading, and each action. For each one, follow the search order of the [component reuse standard](../../../standards/frontend/component-reuse.md#search-order): the application, the design system, the official recipe, and only then new code. Search by component name, icon, and message text, not only by the name you expect. Done when each element has a path or the list of places searched.
4. Fill the [evidence table](../../../standards/frontend/component-reuse.md#evidence), and add one row per visible difference between the screen and its sibling. A difference stays only when the subject requires it, such as a field that the other one does not have, or when the owner decided it. Done when no difference is without a reason.
5. Check each element against the design system: use its components, variants, tones, sizes, and tokens, without restyling it on one screen. Done when no element has a color, size, or style of its own.
6. After the implementation, open the screen and its sibling side by side, on a phone and on a desktop width, and compare the position of the same elements. Add or update the row of each shared component in the pattern table of the project. Done when both widths were compared and the table is current.
7. Count who builds each shared component. Search the code for every use of the component and of its frame, and open each one. When two files put together the same parts, such as the marker, the title, and the menu of a card, move that to the shared component. Compare what each use offers: a feature that only one has needs a reason. Done when each shared component has one file that builds it, or a recorded reason.
8. Prove that the screen stays. For each action marked as keeping the screen, on a throwaway database, run [the continuity probe](../references/screen-continuity.js) in the browser: start it with selectors for the screen, its title, and one item of its content, do the action, wait for the last state, and read the report. Do it from every place that offers the action. The screen was replaced when `kept` has a `false`, when the page lost the probe, or when `moments` shows a state that the task does not name. Do not accept equal images, the code alone, or a passing suite as this proof. Done when each action has a row of the evidence table, and each failure went back to [implement-change](implement-change.md).

## Done when

Every element has a decision, the sibling screen shares its components, each remaining difference has a reason, and, once implemented, the screens were compared at both widths, each shared component has one builder, and each action that keeps the screen has a measured row.

## Output

The evidence tables, the sibling screen, and the list of differences with their reasons, returned to the calling stage. They go into the change plan and the delivery report; do not create another record.

## Stop and ask

Ask the owner before creating a second pattern for a need that already has one, when the sibling screens already differ and nothing says which one is right, when a shared component must change on screens outside the task, or when nothing says whether an action keeps the screen. Propose one option with its reason.

## Standards

- [Component reuse](../../../standards/frontend/component-reuse.md).
- [Shared rules](../rules.md) and [available stack rules](../../../standards/README.md).
- The style guide and design system rules of the target repository.
