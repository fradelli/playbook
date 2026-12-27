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

- [ ] Replace the existing app assets with the matching files from the approved kit.
- [ ] Remove the visible wordmark beside the header symbol and retain the accessible name.
- [ ] Fade between the default and Vivid artwork on symbol hover and respect reduced motion.
- [ ] Verify the app references and document the change in the app changelog.

## Validation

- Run the app repository checks and verify the images served by the affected surfaces.

## Acceptance criteria

- [ ] The app renders the Kaizen Aurora Padrão artwork wherever it uses the product logo.
- [ ] Existing icon and metadata entry points resolve to the corresponding new artwork.

- [ ] Hovering over the header symbol shows Vivid, and moving the pointer away restores the default.
- [ ] The header displays the symbol alone and keeps an accessible name on the link.

## Result

Pending implementation.
