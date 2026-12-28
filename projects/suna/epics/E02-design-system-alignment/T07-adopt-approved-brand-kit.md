---
id: SU-E02-T07
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Replace the Suna logo with the approved kit

## Objective

Suna shows the approved symbol, name, browser icons, and social image everywhere the old logo appears.

## Context

- Checked on `develop` (`8128259`): `public/brand/suna-logo-source.png` and `src/app/icon.png` are the same file as `brands/suna/sources/suna-logo-source.png` in the playbook, the original artwork with the earlier colors.
- `docs/frontend/sandicts-brand-system.md` calls that file canonical, forbids recoloring it, and names Roboto Medium for the name. The approved guide has new artwork colors and names Figtree ExtraBold 800.
- `src/app/fonts.ts` already loads Figtree. Roboto is installed only for the name and the generated social image.
- The repository has no `favicon.ico`, `apple-icon.png`, `public/icons/`, web app manifest, or CHANGELOG.

## Decisions

- 2026-12-26, owner: show the new Suna logo without added shadow, glow, halo, or light effects in any state, including hover and keyboard focus. Retain a visible focus indicator on links.
- 2026-12-26, owner: the kit in `fradelli/playbook: brands/suna/` is the approved brand. The logo and its explanation belong to the project; shared colors and fonts belong to the design system.
- 2026-12-26, plan: the header writes the name as text in Figtree 800 with the proportions of the horizontal lockup, so the name stays sharp and needs no second image.
- 2026-12-26, plan: `suna-og-1200x630.png` replaces the generated social image. The eyebrow and title inside the image go away; the page title and description stay in the metadata.
- 2026-12-26, plan: the `expressive` treatment goes away, because the guide forbids effects on the symbol.
- 2026-12-26, plan: [SU-E01-T03](../E01-progressive-web-app/T03-make-suna-installable.md) installs `public/icons/`, because only the web app manifest reads it. The two tasks change different files and can run in any order.

## Inputs

Brand kit, in `fradelli/playbook`:

- `fradelli/playbook: brands/suna/README.md` — sections "Symbol", "Name", and "Next.js".
- `fradelli/playbook: brands/suna/exports/symbol/suna-transparent-512.png` — symbol of the interface.
- `fradelli/playbook: brands/suna/exports/lockup/suna-horizontal-on-dark-2048.png` — reference for the proportions of the header.
- `fradelli/playbook: brands/suna/exports/social/suna-og-1200x630.png` — social image.
- `fradelli/playbook: brands/suna/nextjs/app/` — `icon.png`, `apple-icon.png`, and `favicon.ico`.

Current logo, in this repository:

- `src/lib/brand/brand-artwork.ts`, `src/config/brand.ts`, and `src/components/shared/brand/` — artwork path, crop, treatments, and components, with their tests.
- `src/app/globals.css` — the Roboto `@font-face`, `--font-brand`, and `.brand-mark-expressive`.
- `src/app/opengraph-image.tsx`, `src/app/twitter-image.tsx`, `src/lib/seo/social-image.tsx`, `src/lib/seo/seo.constants.ts`, and `src/lib/visual-system/static-colors.ts` — the generated social image.
- `src/i18n/messages/pt-BR.json` — the `socialImage*` messages of `Metadata`.
- `src/app/(prototype)/prototypes/brand/page.tsx` — the brand gallery.
- `scripts/sync-brand-system.mjs` and `scripts/sync-visual-system.mjs` — they copy the icon and the Roboto file, and import Roboto from Google Fonts.
- `docs/frontend/prototypes/app-shells/index.html`, `auth-magic-link/index.html`, `auth-sign-in/index.html`, and `global-states/index.html` in the same folder, and `docs/frontend/prototypes/shared/prototype-theme.css` — static prototypes with the old image and font.
- `e2e/brand-system.spec.ts`, `e2e/static-prototype-icons.spec.ts`, and `e2e/seo-metadata.spec.ts` — tests that name the old image or read the social image.
- `package.json` — `@fontsource/roboto`.
- `docs/agents/repository-map.json` — the `brand` area, `humanReview`, and `generated`.

Documents that describe the old logo, in this repository:

- `docs/frontend/sandicts-brand-system.md` and `docs/frontend/suna-brand-transition.md`, section "Asset source".
- `docs/frontend/sandicts-frontend-context.md`, section "Brand"; `docs/frontend/sandicts-frontend-planning.md`, section "Brand And Visual System"; `docs/frontend/sandicts-mvp-visual-system.md`, section "Typography, materials, and geometry"; `docs/frontend/sandicts-frontend-tech-decisions.md`, table of packages kept behind; and `docs/frontend/prototypes/shared/README.md`.

## Deliverables

- `public/brand/suna-symbol.png`, copied from `suna-transparent-512.png`, in place of `public/brand/suna-logo-source.png`.
- `src/app/icon.png`, `src/app/apple-icon.png`, and `src/app/favicon.ico`, copied from the kit.
- `src/app/opengraph-image.png` and `src/app/twitter-image.png`, copied from the kit, each with its `.alt.txt`, in place of the generated images and the code, messages, and constants that only they use.
- The brand components with the new crop and the name in Figtree 800, without the `expressive` treatment.
- `scripts/sync-brand-system.mjs` generating only the brand CSS, and no Roboto file or package in the repository.
- `docs/frontend/sandicts-brand-system.md` pointing to the [playbook guide](https://github.com/fradelli/playbook/blob/main/brands/suna/README.md) for the meaning, symbol, artwork colors, name, and clear space. It keeps only what belongs to this repository: file ownership, components, and variants.
- The other documents and `docs/agents/repository-map.json` in Inputs without the old image, icon, and font.

## Subtasks

- [x] Copy the kit files and compare their SHA-256 with the playbook.
- [x] Set the crop of the symbol from its visible pixels (alpha of 10 or more) and keep at least 25% of its width between the symbol and the name.
- [x] Change the name to Figtree 800 and remove Roboto from the application, the scripts, and the prototypes.
- [x] Replace the generated social images and correct the image paths of the metadata.
- [x] Remove the `expressive` treatment from the configuration, the components, the CSS, and the gallery.
- [ ] Update the prototypes, the tests, the documents, and the repository map; run `pnpm visual-system:sync`.
- [ ] Show the owner the header at 390 and 1440 px, the browser tab, and the social image, beside the kit.

## Validation

- `sha256sum` of the six copied files matches the playbook files.
- `git grep -n "suna-logo-source"` returns nothing.
- `git grep -nE '"Roboto"|family=Roboto|fontsource/roboto|roboto-latin'` returns nothing.
- `pnpm quality`, `pnpm test:ci`, `pnpm build`, and `pnpm test:e2e` pass.
- In the browser at 320, 390, and 1440 px, the header shows the new symbol and the name in Figtree 800, with no horizontal page scroll.
- `npm run skill:check -- <Suna checkout>` passes in the playbook.

## Acceptance criteria

- [x] The new logo has no added shadow, glow, halo, or light effect at rest, on hover, or on keyboard focus. Logo links retain a visible focus indicator.
- [x] The header, the browser tab, and the social image show the gold, green, orange, and purple grains of the kit, and no screen or prototype shows the earlier colors.
- [x] `icon.png`, `apple-icon.png`, `favicon.ico`, the social images, and `public/brand/suna-symbol.png` are byte-identical to the kit files.
- [x] The header name has the computed font Figtree with weight 800, and the repository installs no Roboto package or file.
- [x] `docs/frontend/sandicts-brand-system.md` links to the playbook guide and holds no artwork color, font name, or clear-space rule of its own.
- [x] The owner approved the header, the tab icon, and the social image.

## Out of scope

- The web app manifest, `public/icons/`, and the install hint, which are SU-E01-T03.
- The `--sandicts-brand-*` interface colors and the technical names that still say Sandicts.
- Changes to the kit or to `@fradelli/ui`.

## Risks

- [SU-E16-T03](../E16-frontend-foundation/T03-add-structure-and-message-checks.md) also changes `package.json`, `scripts/`, and the CI that runs the end-to-end tests. Finish one before the other starts.
- SU-E16-T05 moves `src/components/` and `src/app/`. If it runs first, update the paths in Inputs.

## Result

- [Suna PR #105](https://github.com/fradelli/nextjs-suna-app/pull/105) merged into `develop` at `e7a3f06`. All six CI jobs passed.
- Local quality, build, 375 unit and integration tests, and 12 focused browser tests passed. The six approved files matched the served assets byte for byte.
- The owner reviewed the preview and authorized closure.
