---
id: SU-E01-T03
epic: SU-E01
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Make Suna installable

## Objective

Let phone users add Suna to the home screen, where it opens without the browser bar.

## Context

- Suna has no web app manifest and no `public/icons/`.
- Kaizen defines the same install hint in [KZ-E13-T02](../../../kaizen/epics/E13-installable-web-app/T02-show-install-hint-on-mobile.md); Suna follows its expected behavior.
- The approved brand kit has the three manifest icons ready. [SU-E02-T07](../E02-design-system-alignment/T07-adopt-approved-brand-kit.md) replaces the logo and the icons in `src/app/`, including `apple-icon.png`; the two tasks can run in any order.

## Inputs

- `src/app/layout.tsx` — `viewport` and metadata, where `themeColor` and `appleWebApp` are added.
- `fradelli/playbook: brands/suna/nextjs/public/icons/` — `icon-192.png`, `icon-512.png`, and `maskable-512.png`.
- `fradelli/playbook: brands/suna/README.md` — section "Next.js", with the purpose of each icon.
- `src/i18n/messages/pt-BR.json` — message catalog for the hint.
- `fradelli/playbook: projects/kaizen/epics/E13-installable-web-app/T02-show-install-hint-on-mobile.md` — section "Expected behavior".

## Expected behavior

- The install hint behaves as in KZ-E13-T02: native install button on Android Chrome, the Share steps on iOS Safari, hidden on desktop, inside the installed app, and for 30 days after the user closes it.

## Deliverables

- `src/app/manifest.ts` (or `manifest.webmanifest`) with `id`, `name`, `short_name`, `description`, `start_url`, `scope`, `display: "standalone"`, theme and background colors, and 192, 512, and maskable 512 icons.
- `public/icons/icon-192.png`, `public/icons/icon-512.png`, and `public/icons/maskable-512.png`, copied from the kit.
- The install hint component and its messages.

## Subtasks

- [ ] Copy the three icons from the kit without changing them.
- [ ] Add the manifest and the `themeColor` and `appleWebApp` metadata.
- [ ] Add the install hint and its messages.
- [ ] Record the change where the repository records releases.

## Validation

- Chrome DevTools, Application > Manifest, on the preview site: no installability error.
- On an Android phone and an iPhone, the installed app opens without the browser bar.
- The repository lint, type check, and test commands pass.

## Acceptance criteria

- [ ] Chrome DevTools reports no installability error on the preview site.
- [ ] Suna opened from the home screen of an Android phone and an iPhone shows no browser bar.
- [ ] The hint never shows on desktop or inside the installed app.

## Result

Not started.
