---
id: PF-E00-T01
epic: PF-E00
project: portfolio
repository: developerlucaslima/dev-lucas-lima-web
depends_on: []
---

# Adopt the Kaizen visual language and `@fradelli/ui` 0.9.0

## Objective

The portfolio runs on `@fradelli/ui` 0.9.0 from public npm, follows the Kaizen visual contract, and is delivered under the Fradelli rules.

## Context

- The portfolio consumes `@fradelli/ui` 0.5.0 from GitHub Packages, with a token in CI.
- It uses Inter, `react-icons`, `lucide-react` 0.483, and local tooltip, toast, and textarea components built on Radix and `sonner`.
- `0.8.0` requires close labels on Dialog and Toast; `0.9.0` adds Textarea and the complete Lucide catalog, whose 1.x release has no brand logos.

## Decisions

- 2026-12-15, owner: create the `PF-` portfolio project in the playbook and deliver this task in the fast track.
- 2026-12-15, owner: follow the Kaizen style rules; the only visual difference is the starry background.
- 2026-12-15, owner: keep the starry background, the moon and rocket scene, and the content animations.
- 2026-12-15, owner: store the brand logos as local SVG components and remove `react-icons`.
- 2026-12-15, owner: adopt the Fradelli repository rules in this same delivery.

## Inputs

- `package.json`, `package-lock.json`, and `.npmrc` — the `@fradelli/ui` dependency and the GitHub Packages scope.
- `.github/workflows/ci.yml` and `.github/workflows/deployment.yml` — the registry, token, and `packages: read` of each job.
- `AGENTS.md` and `docs/DESIGN-SYSTEM-PORTFOLIO.md` — the current repository rules and design system integration.
- `src/app/layout.tsx`, `src/app/globals.css`, and `src/app/portfolio-theme.css` — fonts, theme, and local CSS.
- `src/components/shared/` — the local textarea, tooltip, and toast components.
- Every file under `src/` that imports `react-icons` or `lucide-react` (`rg -l "react-icons|lucide-react" src`).
- `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` — the visual contract.
- `fradelli/nextjs-kaizen-app: src/app/fonts.ts` and `src/app/globals.css` — the reference font loading and CSS imports.
- `fradelli/design-system: CHANGELOG.md` — sections `0.6.0` to `0.9.0`.
- `fradelli/playbook: standards/general/playbook-integration.md` — sections Section for `CLAUDE.md` and `AGENTS.md`, and Delivery pipeline.

## Deliverables

- `package.json` with `"@fradelli/ui": "0.9.0"` and a `package-lock.json` that resolves it from `registry.npmjs.org`.
- `.npmrc` and both workflows without the GitHub Packages registry, token, and `packages: read`.
- Local brand logo components with their license notice, replacing `react-icons`.
- Icons, Textarea, Tooltip, and Toast imported from `@fradelli/ui`; `react-icons`, `lucide-react`, `@radix-ui/react-tooltip`, and `sonner` removed when unused.
- IBM Plex Sans and Figtree loaded in `src/app/layout.tsx`.
- `CLAUDE.md` with the Playbook section, `AGENTS.md` in English, `.claude/agents/fradelli.md`, `.codex/agents/fradelli.toml`, `docs/agents/repository-map.json`, `.delivery/` ignored, and `CHANGELOG.md`.
- `docs/DESIGN-SYSTEM-PORTFOLIO.md` describing the `0.9.0` integration and the local exceptions.

## Subtasks

- [x] Add the Fradelli repository files and pass `npm run skill:check -- <portfolio root>` from the playbook.
- [x] Install `@fradelli/ui@0.9.0` from public npm and remove the GitHub Packages configuration.
- [ ] Replace the local textarea, tooltip, and toast with the package subpaths, with labels from the messages.
- [x] Move every icon to `@fradelli/ui/lucide-icons` or a local brand logo component.
- [ ] Load IBM Plex Sans and Figtree, and remove local styles that the package contract covers.
- [ ] Rewrite `docs/DESIGN-SYSTEM-PORTFOLIO.md` in English and fill `CHANGELOG.md`.
- [ ] Check PT and EN at 320, 390, 768, and 1440 px in Chromium.

## Validation

- `rg -n "npm.pkg.github.com|NODE_AUTH_TOKEN|packages: read" .npmrc package-lock.json .github` finds nothing.
- `rg -n "react-icons|lucide-react|@radix-ui/react-tooltip|sonner" src package.json` finds nothing.
- `npm ci` without a registry token, then `npm run ci`, pass.
- `npm run skill:check -- <portfolio root>` from the playbook passes.
- In Chromium, PT and EN at 320, 390, 768, and 1440 px show no horizontal page scroll, and the stars, moon and rocket, and contact form still work.

## Acceptance criteria

- [ ] `package.json` pins `@fradelli/ui` to `0.9.0`, and CI installs it from public npm without a token.
- [ ] No file under `src/` imports `react-icons`, `lucide-react`, `@radix-ui/react-tooltip`, or `sonner`.
- [ ] Body text renders in IBM Plex Sans and headings in Figtree.
- [ ] The starry background, the moon and rocket scene, and the content animations run, and stop when the system asks for reduced motion.
- [ ] `npm run ci` and the playbook `skill:check` for the repository pass.

## Out of scope

- New content, sections, or features.
- Moving the local clone into the `fradelli/` workspace.

## Result

In progress, paused on 2026-12-15 at the owner's request. The work is pushed to `claude/PF-E00-T01-adopt-kaizen-visual-language` in `developerlucaslima/dev-lucas-lima-web`, without a pull request. It does not build yet.

Done on the branch:

- Baseline: `npm run ci` passed on `f5642ab` before any edit.
- `CLAUDE.md`, `AGENTS.md` in English, native Fradelli agents, `docs/agents/repository-map.json`, `CHANGELOG.md` with empty sections, an English pull request template, and `/.delivery/` ignored. `npm run skill:check -- <portfolio root>` passed.
- `@fradelli/ui` pinned to `0.9.0` from `registry.npmjs.org`. `.npmrc` removed; both workflows have no GitHub Packages registry, token, or `packages: read`.
- `src/components/shared/brand-icon/` draws the 14 brand logos from local path data. `react-icons`, `lucide-react`, `@radix-ui/react-tooltip`, and `sonner` are uninstalled.
- Other icons come from `@fradelli/ui/lucide-icons`; `Code2` became `CodeXml`.
- Textarea, Tooltip, and Toaster come from the package. The toast close label is in `Contact.submitToastMessages.closeLabel` of both message files.

Open points, in order:

1. `src/i18n/locale-switcher/hooks/use-locale-switcher.ts` still imports `sonner`; move it to `toast.add({ type: 'error', title })` from `@fradelli/ui/toast`.
2. Run `npm run ci`. Format, lint, types, structure, tests, and build have not run since the changes.
3. Check the Base UI `TooltipTrigger` in `skill-badge.tsx`: it now renders the button itself, and the disabled state under reduced motion needs a browser check.
4. Load IBM Plex Sans and Figtree in `src/app/layout.tsx`, as `fradelli/nextjs-kaizen-app: src/app/fonts.ts` does; Inter is still loaded.
5. Replace `fd-surface-glass` in the three style files that use it with the package surfaces, and compare cards, buttons, fields, colors, and the hero title with the Kaizen style guide. Keep the motion that the decisions keep.
6. Rewrite `docs/DESIGN-SYSTEM-PORTFOLIO.md` in English with the sections `Current integration`, `Local exceptions`, and `Brand logos`. `Brand logos` gives the sources and licenses: Font Awesome Free (CC BY 4.0, attribution required), Remix Icon (Apache 2.0), Simple Icons (CC0), and Lucide (ISC). `brand-icon.constants.ts` and the repository map already link to it.
7. Fill `CHANGELOG.md`, run the browser checks in Validation, and run `npm audit`.
8. Open the portfolio pull request to `developer` only when the owner asks, and link it to the playbook planning pull request.

Known behavior changes to confirm with the owner: the package Toaster shows at the bottom right instead of the top left.

Open owner decisions: whether the Portuguese plans in `docs/PLANO-*.md` move to English, and whether the local clone moves into the `fradelli/` workspace.
