# PF-E00 — Fradelli alignment

## Expected outcome

The portfolio follows the playbook rules and looks like Kaizen on the latest published `@fradelli/ui`, with its starry background and its own animations.

## Scope

- Connect the repository to the playbook: Playbook section, native Fradelli agents, repository map, and changelog.
- Install the latest `@fradelli/ui` from public npm.
- Apply the Kaizen visual contract: typography, icons, components, and colors.
- Organize imports, page semantics, and the architecture document.

## Out of scope

- New content, sections, or features.
- Removing the starry background, the moon and rocket scene, or the content animations.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| PF-E00-T01 | — | The portfolio runs on `@fradelli/ui` 0.9.0 with the Kaizen visual language and the Fradelli delivery rules |
| PF-E00-T02 | — | The portfolio has one-way imports, a semantic page, and a document of its current architecture |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every required task is `DONE`.
- [ ] The published portfolio uses `@fradelli/ui` 0.9.0, IBM Plex Sans, Figtree, and Lucide icons from the package.
