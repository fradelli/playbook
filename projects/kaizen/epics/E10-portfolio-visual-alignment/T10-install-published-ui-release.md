---
id: KZ-E10-T10
epic: KZ-E10
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [DS-E04-T03]
---

# Install `@fradelli/ui` 0.9.0 from public npm

## Objective

Make Kaizen install the exact `@fradelli/ui@0.9.0` from public npm, without a token, instead of a local tarball.

## Context

- `package.json` installs `file:vendor/fradelli-ui-mira-table-progress.tgz`; its `dist/` is identical to the published `0.7.0`.
- `vendor/` also holds four unused tarballs: `mira-agenda-final`, `mira-color-swatch`, `mira-dark-tooltips`, and `mira-executor-verified`.
- `0.8.0` was the corrective release that DS-E04-T03 asked for. It makes the close labels of Dialog and Toast required, so consumers that omit them stop type-checking.
- `0.9.0` adds new subpaths and the complete Lucide catalog, and changes no existing subpath.
- Since DS-E01-T06, public npm serves `@fradelli/ui` without a token. GitHub Packages still publishes every version.
- `.npmrc` maps the `@fradelli` scope to GitHub Packages, and each CI job reads it with `packages: read` and `NODE_AUTH_TOKEN`.

## Decisions

- 2026-11-24, owner: wait for the corrective release instead of installing `0.7.0` unchanged.
- 2026-12-02, owner: install `0.9.0` from public npm instead of `0.8.0` from GitHub Packages, so Kaizen updates once and needs no token.

## Inputs

- `fradelli/design-system: CHANGELOG.md` — sections `0.8.0` and `0.9.0`, with the migration notes for the required close labels.
- `package.json` and `pnpm-lock.yaml` — the `@fradelli/ui` dependency.
- `.npmrc` — the `@fradelli` scope mapping to GitHub Packages.
- `.github/workflows/ci.yml` — `packages: read`, `registry-url`, and `NODE_AUTH_TOKEN` in each job.
- `vendor/` — the five `fradelli-ui-*.tgz` files; `vendor/braces/` is a separate override and stays.
- The files under `src/` that import `@fradelli/ui/dialog`, `@fradelli/ui/alert-dialog`, or `@fradelli/ui/toast` (`rg -l '@fradelli/ui/(dialog|alert-dialog|toast)"' src`) — usages that may need the close label.
- `src/app/globals.css` — the `kaizen-static-motion` reset, to compare with the reduced-motion rules in `@fradelli/ui/styles.css`.
- `src/components/shared/app-shell/components/kaizen-logo/kaizen-logo.module.css` — hex fallbacks equal to token values.
- `src/features/schedule/ui/components/calendar-grid/calendar-grid.module.css` — `calc(var(--fd-font-size-xs) * 5 / 6)` sizes.
- `src/features/training/ui/components/training-day-page/components/training-activity-card/training-activity-card.module.css` — the `[data-slot="card"]` override.

## Deliverables

- `package.json` with `"@fradelli/ui": "0.9.0"` and a `pnpm-lock.yaml` that resolves it from `registry.npmjs.org`.
- `.npmrc` without the `@fradelli` scope mapping.
- CI without the GitHub Packages registry, token, and `packages: read`, unless another package still needs them.
- Every `fradelli-ui-*.tgz` removed from `vendor/`.
- Close labels added where `0.8.0` requires them.
- Duplicated CSS removed, or kept with a one-line comment naming the missing package contract.
- A design system task registered in the playbook for each missing token found.
- `CHANGELOG.md` updated.

## Subtasks

- [x] Read the `0.8.0` and `0.9.0` release notes.
- [x] Remove the scope mapping, install with `pnpm add -E @fradelli/ui@0.9.0`, and remove the tarballs.
- [x] Remove the GitHub Packages registry and token from CI when nothing else uses them.
- [x] Add the required close labels and run the affected tests.
- [x] Compare each duplicated CSS rule with the package contract; remove the duplicates.
- [x] Register the missing tokens in the design system roadmap.
- [ ] Check desktop and mobile Chromium on Today, the schedule, and the workout executor.

## Validation

- `rg -n "vendor/fradelli-ui|npm.pkg.github.com" package.json pnpm-lock.yaml .npmrc` finds nothing.
- `ls vendor/*.tgz` finds nothing.
- `pnpm run ci` passes.
- The `pnpm install --frozen-lockfile` step of the pull request CI passes without a registry token.

## Acceptance criteria

- [x] `package.json` pins `@fradelli/ui` to `0.9.0`, without a range.
- [x] `vendor/` contains no `@fradelli/ui` tarball.
- [x] The pull request CI installs `@fradelli/ui` from public npm, without a token, and passes.
- [x] Each of the four CSS findings listed in Inputs is removed or has a comment naming the missing package contract.

## Out of scope

- Adopting the new `0.9.0` components in Kaizen screens.
- Adopting the components that the consolidated Mira release (DS-E04-T01) replaces, such as PendingButton and NavigationItem; that stays in KZ-E10-T09.
- `vendor/braces/` and the dependency overrides, owned by KZ-E12-T01.

## Result

- [Kaizen PR #114](https://github.com/fradelli/nextjs-kaizen-app/pull/114) merged into `developer` at `a9838d4`: pinned `@fradelli/ui` to `0.9.0` from public npm, removed the tarball and registry token, and supplied the required close labels.
- The merged CSS removes the logo fallbacks and documents the missing contracts for static motion, 10px calendar labels, and the Card background. [Playbook PR #107](https://github.com/fradelli/playbook/pull/107) registered DS-E02-T14 to DS-E02-T16 at `48dc84d`.
- [Pull request CI](https://github.com/fradelli/nextjs-kaizen-app/actions/runs/48587599688) passed on `92ea8c7`, including the frozen install without a registry token. Local `pnpm run ci` passed on `8ee61ba`; the final change adjusted only a CI comment.
- The pull request records desktop and mobile Chromium checks for the schedule and workout executor. It does not identify a separate Today check.
