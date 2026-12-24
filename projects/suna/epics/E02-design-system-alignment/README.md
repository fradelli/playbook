# SU-E02 — Design system alignment

## Expected outcome

The Suna frontend follows the rules of the shared design system that it does not follow yet.

## Scope

- `@fradelli/ui` `0.10.0`, installed from public npm.
- Lucide icons in place of Phosphor.
- The browser, screen reader, and performance checks that the adoption of `@fradelli/ui` left open.

## Out of scope

- Upgrading `@fradelli/ui` past `0.10.0`.
- Branch names and releases, which the maintainer left out on 2026-11-29.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E02-T01](T01-replace-phosphor-with-lucide.md) | SU-E16-T02 | Suna shows Lucide icons and no longer installs Phosphor |
| [SU-E02-T02](T02-verify-design-system-adoption.md) | SU-E02-T01 | Safari, Firefox, a screen reader, and performance have recorded results |
| [SU-E02-T03](T03-install-ui-0-10-0.md) | DS-E02-T19 | Suna runs on `@fradelli/ui@0.10.0` without a registry token |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] `fradelli/nextjs-suna-app` installs `@fradelli/ui` `0.10.0` without a registry token.
- [ ] `fradelli/nextjs-suna-app` installs no Phosphor package.
- [ ] The checks of SU-E02-T02 have evidence, and each failure has a fix or a task.
