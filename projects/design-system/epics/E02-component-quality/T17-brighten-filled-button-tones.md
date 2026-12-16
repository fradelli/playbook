---
id: DS-E02-T17
epic: DS-E02
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Brighten the filled button tones

## Objective

Make the filled tones of `Button` more vivid while keeping each tone's hue, so that "Aquecimento" and "Iniciar treino" no longer look washed out on the dark theme.

## Context

- On 2026-12-15 the owner reviewed the Kaizen workout page and asked for the warm and start buttons to keep their colors but look more vivid, at the same level as the other buttons.
- `src/styles/tokens.generated.css` maps every filled tone to a `400` pastel primitive: `--fd-color-control-warm-fill` is `peach-400` (`#e5ba9c`) and `--fd-color-control-start-fill` is `sage-400` (`#a8d5ba`). The general, cool, and navigation tones follow the same rule.
- The Kaizen style guide (`fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md`, table "Tema escuro e cores semânticas") lists the fill, border, hover, and focus of each tone and asks for dark text on the pastels with checked contrast.

## Inputs

- `src/styles/tokens.generated.css` and the token source it is generated from.
- `src/styles/styles.css` — the `[data-fd-tone]` rules.
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — the tone table.

## Deliverables

- New fill, border, hover, and focus values for the `general`, `start`, `warm`, and `cool` tones, each in the same hue and more saturated.
- A contrast check of the button text on each new fill.
- A Storybook story that shows every tone side by side.
- A minor Changeset that names the visual change.

## Subtasks

- [ ] Propose the new values with a before and after image of every tone, and get the owner's approval.
- [ ] Change the token source and regenerate the tokens.
- [ ] Check the text contrast on each fill.
- [ ] Add the story and the Changeset.

## Validation

- `npm run test:unit` and the token generation check pass.
- The text of every filled tone meets WCAG AA contrast on its fill.

## Acceptance criteria

- [ ] The owner approved the new values from the before and after image.
- [ ] Every filled tone keeps its hue and has a more saturated fill than in `0.9.0`.
- [ ] The text of every filled tone meets WCAG AA contrast.

## Out of scope

- The `neutral`, `navigation`, and `danger` tones, unless the owner asks for them in the approval.
- Updating the tone table of the Kaizen style guide; Kaizen does that when it adopts the release.

## Result

Not started.
