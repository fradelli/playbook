---
id: KZ-E10-T14
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Apply the Kaizen Aurora Padrão brand kit

## Objective

Use the approved Kaizen Aurora Padrão artwork in the app.

## Inputs

- The supplied Kaizen Aurora Padrão assets archived in the Playbook.
- The app's existing brand components and metadata.

## Deliverables

- Updated artwork for the in-app mark, browser and Apple icons, and existing PWA icons.

- A symbol-only app header with a Vivid hover state.

## Subtasks

- [x] Replace the existing app assets with the matching files from the approved kit.
- [x] Remove the visible wordmark beside the header symbol and retain the accessible name.
- [x] Fade between the default and Vivid artwork on symbol hover and respect reduced motion.
- [x] Verify the app references and document the change in the app changelog.

## Validation

- Run the app repository checks and verify the images served by the affected surfaces.

## Acceptance criteria

- [x] The app renders the Kaizen Aurora Padrão artwork wherever it uses the product logo.
- [x] Existing icon and metadata entry points resolve to the corresponding new artwork.

- [x] Hovering over the header symbol shows Vivid, and moving the pointer away restores the default.
- [x] The header displays the symbol alone and keeps an accessible name on the link.

## Result

Merged in [Kaizen PR #154](https://github.com/fradelli/nextjs-kaizen-app/pull/154) as `29957e7` on `developer`. All seven CI checks passed. The seven Aurora Padrão assets match the supplied kit. Browser validation covered the header hover, pointer exit, keyboard focus, reduced motion, and touch.

[Kaizen PR #158](https://github.com/fradelli/nextjs-kaizen-app/pull/158) removed the app-wide motion override in `0662ae5`, and [Kaizen PR #159](https://github.com/fradelli/nextjs-kaizen-app/pull/159) refined the press and hover feedback in `e5f2291`. All CI checks passed in both.
