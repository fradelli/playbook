---
id: PF-E03-T01
epic: PF-E03
project: portfolio
repository: developerlucaslima/dev-lucas-lima-web
depends_on: [DS-E02-T19, DS-E02-T20]
external: [Maintainer publishes the `@fradelli/ui` version with both tasks]
---

# Replace yellow as the main color of the portfolio

## Objective

The portfolio runs on the `@fradelli/ui` version with the new palette, and yellow is no longer its main color.

## Context

- The portfolio pins `@fradelli/ui` 0.9.0, where `primary` and the focus ring are yellow. The site does not change until this task installs a newer version.
- DS-E02-T19 changes `primary` and the focus ring to the light neutral. DS-E02-T20 completes the palette and adds coral, lime, indigo, and magenta, without a role for any of them.
- On 2026-12-22, version `0.10.0` waits for its release in design system PR #42.
- The portfolio has no yellow value of its own for these elements. It reads the package `primary` color, so installing the new version alone turns them all light neutral:
  - filled controls: the submit button and the active language;
  - text and icons: the hero subtitle, the role of each experience, the completion dates, the philosophy icons, the skill logos, and the links;
  - details: the line under each section title and the timeline dots.
- The status badge of a project in development uses the `warning` tone, which stays yellow in the package.

## Decisions

- 2026-12-22, owner: yellow stops being the main color. Plan the portfolio update now and implement it later.
- Open, owner: the accents of the portfolio follow the light neutral, or use a color of the new palette. The task shows the options on the real page, and the owner chooses before the pull request opens.

## Inputs

- `package.json` and `docs/DESIGN-SYSTEM-PORTFOLIO.md` — installed version, local exceptions, and the update steps.
- `fradelli/design-system: CHANGELOG.md` — changes after `0.9.0`.
- `fradelli/design-system: docs/decisions/0008-neutral-focus-and-primary.md` — the neutral main color and the focus ring rule.
- `src/components/shared/section-header/section-header.styles.ts` — title line.
- `src/features/portfolio/ui/components/` — hero, skills, journey, philosophy, and professional summary styles that use `primary`.
- `src/i18n/locale-switcher/locale-switcher.tsx` and `src/features/contact/ui/components/contact-form/contact-form.tsx` — filled controls.
- `src/app/portfolio-theme.css` — skip link and focus.

## Deliverables

- `package.json` and `package-lock.json` with the exact published version.
- The section, control, and icon styles with the colors that the owner chose, read from package tokens.
- `docs/DESIGN-SYSTEM-PORTFOLIO.md` with the new version, the color decision, and the current path of the page, `src/app/[locale]/page.tsx`.
- `CHANGELOG.md` entry.

## Subtasks

- [ ] Confirm that the published version contains DS-E02-T19 and DS-E02-T20, and read its changelog.
- [ ] Install the exact version and record what changes on the page.
- [ ] Show the owner the light neutral and the palette options on the real page, on desktop and mobile, and record the choice in Decisions.
- [ ] Apply the choice with package tokens.
- [ ] Update the documents and the changelog.

## Validation

- `rg -n "yellow|gold" src` finds no main color or accent.
- `npm run ci` passes.
- In Chromium, PT and EN at 320, 390, 768, and 1440 px show no horizontal scroll, and axe reports no violation.
- The text and icons with the new color are checked by hand against the starry background, because axe cannot measure their contrast there.

## Acceptance criteria

- [ ] The lockfile resolves the exact published version from public npm.
- [ ] The owner's color choice is recorded with its date.
- [ ] No button, link, icon, title line, or focus ring is yellow. Only the status of a project in development can stay yellow.
- [ ] Text with the new color reaches a contrast of 4.5:1, and icons and controls reach 3:1.
- [ ] The active language is still distinct from the other one.
- [ ] The starry background, the moon and rocket scene, the profile picture, and the animations still show.

## Out of scope

- Colors of the package and new tokens.
- Colors of the moon and rocket scene, the profile picture, and the site icon.
- New professional content, which is PF-E01-T01.

## Result

Not started.
