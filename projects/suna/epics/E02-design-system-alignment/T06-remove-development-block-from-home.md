---
id: SU-E02-T06
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Remove the development block from the public home

## Objective

The public home of Suna shows only content for the people who use the product.

## Context

- The section "Pronta para evoluir" describes the development of the app: the focus of the MVP, the backend, and the frontend.
- It says that the Nest API is the source of truth. The owner decided on 2026-12-15 to move the backend to C#.

## Decisions

- 2026-12-25, owner: remove the whole section, and open the pull request now.

## Inputs

- `src/features/public-home/` — the screen, its styles, and its constants.
- `src/i18n/messages/pt-BR.json` — the `PublicHome` messages.

## Deliverables

- The public home without the section, its styles, its constants, and its messages.

## Subtasks

- [ ] Remove the section and the code that only it uses.
- [ ] Remove its messages.

## Validation

- The lint, type, test, build, and end-to-end commands of `package.json` pass.
- Browser at 1280, 390, and 320 px.

## Acceptance criteria

- [ ] The public home shows the title, the description, and the three destinations, and nothing about the development of the app.
- [ ] No message, style, or constant of the section remains.

## Out of scope

- New content for the public home.

## Result

Not started.
