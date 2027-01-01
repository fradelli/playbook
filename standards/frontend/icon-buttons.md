# Icon buttons

Applies to every button, menu trigger, and link that looks like a button, in every Fradelli product. It says when an action shows only its icon and what the button keeps when it loses its text.

## When to show only the icon

Show only the icon when all three are true:

- The icon is a global convention for the action, such as a plus for adding, a pencil for editing, or a trash can for removing. An icon that the product already taught with the same meaning, in another place, also counts.
- The place says what the action acts on: the title, the search field, the card, or the row beside it.
- No other button in the same group shows the same icon. When two places near each other use one icon, tell them apart by position and by fill.

The rule is the same at every width. When in doubt, ask the owner.

## When to keep the text

- The answers of a question, such as "Somente neste treino".
- The actions of a dialog, or of a form that is one part of a page, such as save and cancel. Closing a dialog stays an icon. Save and cancel of a whole page being edited, at its top or in its fixed bar, are icons.
- An action that loses something, unless it removes one row, or the icon only opens a question that names the loss.
- A value or a choice, such as a filter, a tab, a date, or "+15 s".
- The way out of an error or of an empty page.
- A link that only goes to another page, except back and the main navigation.
- Additions at three or more levels of one screen, such as a food, an option, and a day.

An item of a menu always has its text. Its icon is optional.

## What the button keeps

- An accessible name that says the action and, in a list, the item. It does not change when the text leaves.
- A tooltip with the same words, by mouse and by keyboard focus, also while the button is unavailable.
- A touch area of 44 × 44 px. `Button` of `@fradelli/ui` gives it to the icon sizes from 0.15.0.
- A name that says the progress while the action runs, such as "Salvando…".

A finger does not open a tooltip. On a phone, a person sees only the icon and its place, so an action that needs the tooltip to be understood keeps its text.

## One icon for each action

- Use one icon for one action in the whole product.
- Take the icon from Lucide. Before choosing a new one, look for the icon that the product already uses for the action.
- Each project lists its icons in its style guide.

## Review

A reviewer reports as a finding:

- an icon-only button without an accessible name or a tooltip;
- two buttons of one group with the same icon;
- an action with two icons in one product;
- an answer, a value, or a form action without its text.
