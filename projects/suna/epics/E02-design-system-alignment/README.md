# SU-E02 — Design system alignment

## Expected outcome

The Suna frontend uses the same design pattern as Kaizen: fonts, icons, control sizes, action colors, navigation, and page layout.

## Decisions

- 2026-12-24, owner: Suna follows exactly the design pattern of Kaizen, in everything. The Suna name, logo, and functions stay.
- 2026-12-26, owner: the kit in [`brands/suna/`](../../../../brands/suna/README.md) is the approved Suna brand. It replaces the logo that the decision of 2026-12-24 kept.

## Scope

- `@fradelli/ui` `0.10.0`, installed from public npm.
- The fonts and the Lucide icons of Kaizen, in place of Inter and Phosphor.
- The page structure, the navigation, and the screens, after the Kaizen style guide.
- The approved Suna symbol, name, browser icons, and social image.
- The browser, screen reader, and performance checks that the adoption of `@fradelli/ui` left open.

## Out of scope

- Upgrading `@fradelli/ui` past `0.10.0`.
- Branch names and releases, which the maintainer left out on 2026-11-29.

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E02-T01](T01-replace-phosphor-with-lucide.md) | — | Suna shows the fonts and the icons of Kaizen, and no longer installs Phosphor |
| [SU-E02-T02](T02-verify-design-system-adoption.md) | SU-E02-T05 | Safari, Firefox, a screen reader, and performance have recorded results |
| [SU-E02-T03](T03-install-ui-0-10-0.md) | DS-E02-T19 | Suna runs on `@fradelli/ui@0.10.0` without a registry token |
| [SU-E02-T04](T04-use-kaizen-page-structure.md) | SU-E02-T01 | The header, the navigation, and the page width match Kaizen |
| [SU-E02-T05](T05-align-screens-with-kaizen.md) | SU-E02-T04 | Every Suna screen uses the Kaizen patterns |
| [SU-E02-T06](T06-remove-development-block-from-home.md) | — | The public home shows only content for the people who use Suna |
| [SU-E02-T07](T07-adopt-approved-brand-kit.md) | — | Suna shows the approved symbol, name, browser icons, and social image |
| [SU-E02-T08](T08-apply-solid-brand-kit.md) | — | The app uses the Suna Solid artwork across existing brand surfaces. |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] `fradelli/nextjs-suna-app` installs `@fradelli/ui` `0.10.0` without a registry token.
- [ ] `fradelli/nextjs-suna-app` installs no Phosphor package.
- [ ] The owner approved the Suna screens beside the Kaizen screens.
- [ ] The checks of SU-E02-T02 have evidence, and each failure has a fix or a task.
