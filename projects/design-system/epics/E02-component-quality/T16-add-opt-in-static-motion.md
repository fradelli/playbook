---
id: DS-E02-T16
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Add an opt-in attribute that turns motion off

## Objective

Let a consumer turn the package's animations and transitions off from the root element, without the system's reduced motion setting.

## Context

- `src/styles/styles.css` reduces motion only inside `@media (prefers-reduced-motion: reduce)`, in four places.
- Kaizen always turns motion off through its own `html.kaizen-static-motion` reset, kept with a comment by KZ-E10-T10.

## Inputs

- `src/styles/styles.css` — the four `prefers-reduced-motion` blocks.
- `fradelli/nextjs-kaizen-app: src/app/globals.css` — the `kaizen-static-motion` reset, to confirm what the consumer turns off.

## Deliverables

- One documented root attribute, named in this task, that applies the same rules as the four `prefers-reduced-motion` blocks.
- A test that checks the attribute rules in the built CSS.
- A story or documentation entry that shows how to set the attribute.
- A minor Changeset.

## Subtasks

- [ ] Choose the attribute name and record it in the package documentation.
- [ ] Apply each `prefers-reduced-motion` rule under the attribute too.
- [ ] Add the test and the documentation entry.
- [ ] Add the minor Changeset.

## Validation

- `npm run test:unit` passes.
- With the attribute on `<html>` and no reduced motion setting, a Dialog opens without animation in Storybook.

## Acceptance criteria

- [ ] Every rule inside a `prefers-reduced-motion` block in `src/styles/styles.css` also applies under the attribute.
- [ ] A unit test fails when one of those rules is missing under the attribute.
- [ ] The package documentation names the attribute and the element it goes on.

## Out of scope

- Removing the `kaizen-static-motion` reset in Kaizen; that happens when Kaizen adopts the release.

## Result

Not started.
