---
id: SU-E02-T08
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Apply the Suna Solid brand kit

## Objective

Use the approved Suna Solid artwork in the app.

## Inputs

- The supplied Suna Solid assets archived in the Playbook.
- The app's existing brand components and metadata.

## Deliverables

- Updated artwork for the in-app mark, browser and Apple icons, and sharing artwork.

- A symbol-only app header with a Vivid hover state.

## Subtasks

- [x] Replace the existing app assets with the matching files from the approved kit.
- [x] Remove the visible wordmark beside the header symbol and retain the accessible name.
- [x] Fade between the default and Vivid artwork on symbol hover and respect reduced motion.
- [x] Verify the app references and document the change in the app changelog.

## Validation

- Run the app repository checks and verify the images served by the affected surfaces.

## Acceptance criteria

- [x] The app renders the Suna Solid artwork wherever it uses the product logo.
- [x] Existing icon and metadata entry points resolve to the corresponding new artwork.

- [x] Hovering over the header symbol shows Vivid, and moving the pointer away restores the default.
- [x] The header displays the symbol alone and keeps an accessible name on the link.

## Result

Merged in [Suna PR #106](https://github.com/fradelli/nextjs-suna-app/pull/106) as `2f85c82` on `develop`. The CI checks and the 11 local Edge brand tests passed. The app-wide motion override was removed. The symbol keeps its scoped crossfade and respects the system motion preference.

[Suna PR #107](https://github.com/fradelli/nextjs-suna-app/pull/107) refined the press and hover feedback in `b10aa04`. All CI checks passed.
