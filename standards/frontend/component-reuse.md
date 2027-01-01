# Component reuse

The same action looks and works the same on every screen. Before writing or changing interface code, find what already does the job and use it.

Apply this standard to every new screen, every new interface element, and every refactor of one. Two screens that solve the same problem differently are a defect, even when each works on its own.

## Reuse the current flow

Before proposing a screen, route, dialog, component, or extra step, check whether the user can complete the task on the current screen with existing actions, states, or a small extension. If so, reuse them. Apply this rule to wireframes and delegated work as well as code. Include the existing paths and the decision in the handoff.

Check the result against the design system and the product's UX and UI rules. Consider discoverability, feedback, accessibility, focus, error recovery, and both touch and keyboard use. Fix a deficient shared pattern at its source when in scope. If reuse would compromise a requirement, record the specific gap, the alternatives checked, and why the smallest proposed addition resolves it.

For example, when a list already supports editable card titles and creation needs only a name, insert a card with a default title and select it for editing. Keep the list visible and preserve its existing save and cancel behavior.

## Sibling screens

Screens that do the same job for different subjects, such as the list of training plans and the list of nutrition plans, are one screen with two sets of data. They use the same page component and have the same layout, order, actions, and states. A difference stays only when the subject requires it or the owner decided it. When a sibling exists, a new screen starts from it, never from an empty file.

## One screen, many moments

A screen that a person creates, reads, edits, runs, and finishes in is one mounted screen. An action changes its state, never the screen.

- The components that the person was looking at stay the same instances. The address, the scroll position, the typed text, and what was open stay too, unless the task says otherwise.
- Only the parts of the new moment change. The person sees no loading page, no earlier state, and no older version of a component on the way.
- Sharing the inner components is not enough. Two containers, two routes, or two branches of a condition that each build the screen are two screens, even when they look the same.
- Equal images do not prove one screen. Prove it as [Evidence](#evidence) says.

## One place builds each component

Screens share a component when one file decides its parts, their order, and their behavior. When each screen passes the marker, the title, the menu, or a ready sentence to a shared frame, the screens still build it separately, and one gets a feature that the others lack. Pass data, such as the name, the kind, and the function of each action. The component decides the icon, the text, and the order.

Two uses of one component also offer the same functions, in the same states. A card that a person can rename and move in one list can be renamed and moved in the other. Only the owner decides a difference, and an open difference blocks the delivery.

## Search order

Agents follow these steps through the [reuse-components workflow](../../docs/agents/workflows/reuse-components.md).

Stop at the first step that answers the need.

1. **The application.** Look for a screen with the same interaction, such as moving between dates, a list of cards, a row with an input, or an empty state. Start from the pattern table of the project, then search the code by component name, icon, and message.
2. **The design system.** Read the public catalog of the design system of the project (`@fradelli/ui` today), including variants, tones, and sizes.
3. **The official recipe.** When the design system lacks the component, follow the design system rules of the project to add it there.
4. **New code.** Write a new component only when the first three steps fail, and record why.

## Using what was found

- Use the component as it is. Choose among its variants, tones, and sizes; do not restyle it on one screen.
- When another feature owns it, extract the common part to the shared components folder and make both screens use it. Do not copy the code, and do not import from one feature into another.
- An extraction keeps the look and behavior of the screen that already had the component, and its tests pass. Its texts move with it.
- Remove the components, types, hooks, and texts that the change leaves without use.
- Follow the pattern in full: sizes, spacing, icon size, states, tooltips, keyboard shortcuts, and accessible names.
- Controls of the same kind in one list have the same size and align in one column.
- When the existing pattern does not fit, ask the owner before creating a second one. When the pattern itself should change, change it for every screen that uses it.

## Evidence

The change plan and the delivery report have one row per interface element:

| Element | Existing component | Decision | Reason |
| --- | --- | --- | --- |
| Create a named item | Existing list, card, and editable title | reused | The title can be edited in place |
| Date navigation | `TrainingDateNavigation` | extracted to shared | — |
| Options of a meal | none in the application or the design system | new | No screen slides between cards |

`Decision` is `reused`, `extracted`, or `new`. `new` needs a reason and the places searched.

For each shared component, the delivery report names the files that build it. More than one file needs a reason. It also lists the functions that each use offers, and the images of the uses side by side, with hover, focus, dragging, and locked. When the component existed before, the report also says which sizes, positions, and texts changed, from a measurement before and after the code.

For each action that should keep the screen, the delivery report has one row, measured in a browser with [the continuity probe](../../docs/agents/references/screen-continuity.js):

| Action | Kept | Address and scroll | Loading | Moments seen |
| --- | --- | --- | --- | --- |
| "Iniciar treino" on a program | nothing: screen, title, and exercise cards replaced | another address, scroll from 120 to 0 | yes | reading, starting, empty page, reading again, running |

This row is a failure. It was measured in Kaizen on 2026-12-31, before KZ-E06-T54, on screens that look the same.

A row passes when everything stayed and the moments go from the first state to the last, with nothing between them that the task does not name. The waiting label of the pressed button is not a new moment. An automated test that keeps a reference to the element and compares it after the action also counts.

## Pattern table of the project

Each project keeps a table in its style guide with one row per need: what the person does, the component to use, and one screen that shows it. A delivery that extracts a component, or creates one that other screens can use, adds or updates its row in the same change.

## Review

A reviewer reports as a finding:

- an unnecessary screen, route, dialog, or step when the current interaction covers the requirement, even if every component is shared;
- reuse that violates the design system, accessibility, or product interaction rules;
- a sibling screen with a different layout or components without a reason;
- a component, style, or interaction rebuilt when an equivalent exists;
- a shared component that more than one file builds, without a reason, including files that pass it ready icons or menus;
- two uses of a shared component with different functions, icons, or states, without a decision of the owner;
- a component, text, or hook that the change left without use;
- an action that replaces a screen that should stay, or a claim of one screen without a measured row;
- a `new` element without a reason;
- a shared component without its row in the pattern table.
