---
id: PB-E03-T04
epic: PB-E03
project: playbook
repository: fradelli/playbook
depends_on: [PB-E03-T01]
---

# Use the design system tokens in the roadmap viewer

## Objective

The roadmap viewer reads its style values from the `@fradelli/ui` tokens of a pinned design system release, and a weekly job opens an issue when a newer release exists.

## Context

- `viewer/styles.css` copies the dark tokens of `@fradelli/ui` by hand, so a design system change never reaches the viewer.
- `@fradelli/ui` is published to GitHub Packages with restricted access, so installing it would need a token on every machine and in CI.
- `fradelli/design-system` is public and tags each release (`v0.7.0` on 2026-11-28). jsDelivr serves `src/styles/tokens.generated.css` from a tag as `text/css`, for example `https://cdn.jsdelivr.net/gh/fradelli/design-system@v0.7.0/src/styles/tokens.generated.css`.
- The token file covers colors, typography, spacing, radii, focus, motion, and the glass surface as `--fd-*` variables.

## Decisions

- 2026-11-28, maintainer: the viewer loads the token file from a release tag through jsDelivr, so it keeps working with no installed packages.
- 2026-11-28, maintainer: a weekly GitHub Actions job compares the pinned tag with the latest design system release and opens an issue when they differ. `npm run roadmap:check` stays offline.
- 2026-11-28, maintainer: the viewer keeps a minimal local fallback for each token it uses, so the page stays usable offline. The weekly job also confirms that the fallbacks match the pinned tag.

## Inputs

- `viewer/index.html` — the `<head>` links, where the token file is added.
- `viewer/styles.css` — the `:root` block of copied tokens and every hard-coded color, radius, font size, and duration below it.
- `fradelli/design-system: src/styles/tokens.generated.css` — the `--fd-*` names and values to map.
- `fradelli/design-system: README.md` — the section on loading fonts and tokens at the application root.
- `.github/workflows/roadmap-check.yml` — the pinned action versions, Node.js version, and permissions style for the new workflow.
- `README.md` — section "Roadmap viewer".

## Deliverables

- `viewer/index.html` links the token file from one pinned tag, before `styles.css`.
- `viewer/styles.css` takes every color, radius, spacing, font, and motion value from `--fd-*` tokens, each with a local fallback such as `var(--fd-color-background, #0b0b0c)`.
- `scripts/design-system-check.mjs` and its tests. It reads the pinned tag from `viewer/index.html`, compares it with the latest release of `fradelli/design-system`, and compares each fallback with the value in the pinned token file.
- `.github/workflows/design-system-check.yml`, which runs the script every week and on manual dispatch. When the tag is behind or a fallback differs, it opens an issue or updates the open one.
- A paragraph in the "Roadmap viewer" section of `README.md` that names the pinned tag and how to update it.

## Subtasks

- [ ] Map each viewer variable and hard-coded value to its `--fd-*` token, and list the values that have no token.
- [ ] Add the token link and rewrite `viewer/styles.css` to use the tokens with fallbacks.
- [ ] Write `scripts/design-system-check.mjs` with tests for a tag behind the latest release, a fallback that differs, and both in sync.
- [ ] Add the weekly workflow with only the permissions it needs (`contents: read`, `issues: write`).
- [ ] Update `README.md`.
- [ ] Run `npm run roadmap:check`, `npm test`, and the viewer in the browser, online and offline.

## Validation

- `npm run roadmap:check` and `npm test` pass.
- With `npm run roadmap:view`, the network panel shows the token file from the pinned tag with `200`, and the page looks the same as before the change.
- With the network blocked, the page still shows the dark theme from the fallbacks.
- A manual run of the workflow on a branch with an older tag opens an issue that names both versions.

## Acceptance criteria

- [ ] `viewer/index.html` loads `tokens.generated.css` from exactly one pinned `fradelli/design-system` tag.
- [ ] `rg -n "#[0-9a-fA-F]{3,8}" viewer/styles.css` finds hex colors only as `var(--fd-*, ...)` fallbacks.
- [ ] The weekly workflow opens an issue when the pinned tag is older than the latest release or a fallback differs from the pinned token file.
- [ ] The viewer works with no installed packages.

## Out of scope

- Using the React components or the built `dist/styles.css` of `@fradelli/ui`, which are not public.
- Changing the design system to publish its CSS somewhere else.

## Risks

- PB-E03-T03 also changes `viewer/styles.css`. Run the two tasks one after the other, not at the same time.
- jsDelivr or GitHub can be unavailable. The fallbacks keep the page usable, and the weekly job retries on the next run.

## Result

Not started.
