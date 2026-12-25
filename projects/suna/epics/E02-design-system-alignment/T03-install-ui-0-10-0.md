---
id: SU-E02-T03
epic: SU-E02
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [DS-E02-T19]
---

# Install `@fradelli/ui` 0.10.0 from public npm

## Objective

Suna runs on the exact `@fradelli/ui@0.10.0` from public npm, without a registry token.

## Context

- Suna pins `0.5.0` and installs it from GitHub Packages with a token, in CI and in both Vercel deployments.
- Since `0.8.0`, public npm serves the package without a token. Kaizen made the same move in KZ-E10-T10.
- The releases between `0.5.0` and `0.10.0` adopt the Mira recipes, which change the size, spacing, and type of buttons, fields, cards, and navigation items.
- `0.10.0` changes `--fd-color-primary`, `--fd-color-focus-ring`, and `--fd-focus-color` from yellow to a light neutral.

## Decisions

- 2026-12-24, owner: install the current design system in Suna. This replaces the exclusion of the `@fradelli/ui` upgrade that this epic had, and starts the task with priority `P1`.
- 2026-12-24, owner: the pull request stays open until the owner reviews the visual change.

## Inputs

- `fradelli/design-system: CHANGELOG.md` — sections `0.6.0` to `0.10.0`, with the migration notes.
- `package.json`, `package-lock.json`, and `.npmrc` — the `@fradelli/ui` dependency and the scope mapping.
- `.github/workflows/ci-pr.yml`, `.github/workflows/cd-vercel-preview.yml`, and `.github/workflows/cd-vercel-production.yml` — `packages: read`, `registry-url`, and `NODE_AUTH_TOKEN`.
- `src/` — the files that import `@fradelli/ui`, and the classes that use the primary color.
- `e2e/visual-system.spec.ts` — the token and Card values that the tests expect.
- `docs/frontend/sandicts-mvp-visual-system.md` — the documented version, palette, and Card geometry.
- `README.md` and `docs/agents/repository-map.json` — the install instructions that ask for a token.

## Deliverables

- `package.json`, `package-lock.json`, and `.npmrc` with `0.10.0` from `registry.npmjs.org`.
- The three workflows without the GitHub Packages registry, token, and permission.
- The local code and tests that the new version breaks, corrected.
- The documents in Inputs with the new version, install steps, and values.

## Subtasks

- [x] Capture the reachable screens on `0.5.0`.
- [x] Install `0.10.0` with an exact version from public npm.
- [x] Remove the registry token from the workflows.
- [x] Correct types, tests, and local classes that depended on the old recipes.
- [x] Capture the same screens on `0.10.0` and compare them.

## Validation

- `rg -n "npm.pkg.github.com|NODE_AUTH_TOKEN|packages: read" .npmrc package-lock.json .github` finds nothing.
- The lint, type, test, build, contract, audit, visual system, format, and end-to-end commands of `package.json` pass.
- Headless Chromium at 1280, 390, and 320 px: sign-in, onboarding, the player shell, and the public home.

## Acceptance criteria

- [x] `package.json` pins `@fradelli/ui` to `0.10.0`, without a range, and `package-lock.json` resolves it from `registry.npmjs.org`.
- [x] The pull request CI installs the packages without a registry token and passes.
- [x] The compared screens have no horizontal page scroll and no new console error at 1280, 390, and 320 px.
- [x] The pull request lists the visual differences for the owner to review.

## Out of scope

- Redesigning screens or adopting components that Suna does not use yet.
- Replacing the Phosphor icons, which stays in SU-E02-T01.
- Safari, Firefox, screen reader, and performance checks, which stay in SU-E02-T02.
- Promotion to `staging` or `master`.

## Result

Done on 2026-12-24 with [Suna PR #95](https://github.com/fradelli/nextjs-suna-app/pull/95), merged into `developer` as `57826cf`.

- The six CI checks passed without a registry token. Locally, 277 unit tests and 32 end-to-end tests passed.
- 77 views were compared at 1280, 390, and 320 px, with a mocked sign-in: no horizontal page scroll and no new console error. An older overflow of the sign-in page was fixed and has a test.
- The Vercel deployments without the token run for the first time on the next promotion to `staging`.
- `opens the dirty-form exit confirmation with the safe action first` failed once in CI and passed on the rerun. It also failed on older branches; the cause is not proven.
