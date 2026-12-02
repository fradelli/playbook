---
id: DS-E01-T06
epic: DS-E01
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Publish the package for installation without a token

## Objective

Anyone can install an exact version of `@fradelli/ui` without an access token.

## Context

- The repository is public, and `publishConfig` publishes to GitHub Packages with `restricted` access and the license `UNLICENSED`.
- GitHub Packages asks for a token even to install a public npm package: `https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry`. Changing the access there is not enough.
- The roadmap viewer (PB-E03-T08) needs it.

## Decisions

- 2026-11-29, maintainer: make the package public. Priority `P3`.

## Authorization

The first public publication and the license need the approval of the maintainer. A published version cannot be taken back.

## Inputs

- `package.json` — `publishConfig`, `license`, and `files`.
- `.github/workflows/release.yml` — how a release is published.
- `scripts/verify-publish-context.mjs` — the publication guard.
- `scripts/validate-package.mjs` — the tarball inspection.
- `docs/decisions/0001-shared-design-system-foundation.md` — the paragraph that keeps the package private.
- `README.md` — section "Current status".

## Deliverables

- A decision record under `docs/decisions/` that replaces that paragraph of ADR 0001.
- The release workflow and the guard publishing to the chosen place.
- `README.md` with the installation steps.

## Subtasks

- [ ] Ask the maintainer where to publish: the public npm registry, or the tarball as an asset of the GitHub release.
- [ ] Ask the maintainer for the license.
- [ ] Inspect the tarball for anything that must not be public.
- [ ] Change the release workflow and the guard, and keep the current GitHub Packages publication for its consumers.
- [ ] Document the installation and add a Changeset.

## Validation

- `npm run ci` passes.
- In an empty folder with no `.npmrc` token, installing the new version succeeds and its lockfile holds an integrity hash.

## Acceptance criteria

- [x] A clean install of an exact version succeeds with no token.
- [x] `package.json` states the license that the maintainer chose.
- [x] The decision record names the place of publication and replaces the private rule of ADR 0001.

## Out of scope

- Changing how Kaizen and Suna install the package.

## Result

- Design System PR #29 adds MIT licensing and public npm distribution. Version PR #25 releases `0.8.0`.
- npm automated review initially delayed public availability, so the release job's immediate install check returned HTTP 404.
- On 2026-12-01, a clean install of `@fradelli/ui@0.8.0` succeeded without a token using empty npm configuration files. The lockfile records the exact version, MIT license, public registry tarball, and integrity hash.
