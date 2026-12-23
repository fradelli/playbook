# SU-E02 — Design system alignment

## Expected outcome

The Suna frontend follows the rules of the shared design system that it does not follow yet.

## Scope

- Lucide icons in place of Phosphor.
- The browser, screen reader, and performance checks that the adoption of `@fradelli/ui` left open.

## Out of scope

- Upgrading `@fradelli/ui`.
- Branch names and releases, which the maintainer left out on 2026-11-29.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E02-T01](T01-replace-phosphor-with-lucide.md) | — | Suna shows Lucide icons and no longer installs Phosphor |
| [SU-E02-T02](T02-verify-design-system-adoption.md) | SU-E02-T01 | Safari, Firefox, a screen reader, and performance have recorded results |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] `fradelli/nextjs-suna-app` installs no Phosphor package.
- [ ] The checks of SU-E02-T02 have evidence, and each failure has a fix or a task.
