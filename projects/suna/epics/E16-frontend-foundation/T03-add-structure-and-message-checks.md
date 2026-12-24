---
id: SU-E16-T03
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T03, SU-E02-T01, SU-E16-T02]
---

# Add the structure and message checks

## Objective

CI rejects a component in the wrong place, an import that crosses a layer, and a message that is missing or unused.

## Context

- Suna documents its boundaries but no tool checks them. Its CI does not run the visual system check or the end-to-end tests.
- The layer check of Kaizen has known gaps: it reads imports with regular expressions, accepts dynamic imports and cross-feature imports, and does not treat `ui/hooks` and `ui/lib` as `ui`.

## Inputs

- `eslint.config.mjs`, `package.json`, and `.github/workflows/ci-pr.yml` — the current rules, scripts, and jobs.
- `src/i18n/` — the message catalog and its types.
- `fradelli/nextjs-kaizen-app: scripts/validate-component-structure.mjs`, `validate-layer-boundaries.mjs`, `validate-ui-icons.mjs`, and `validate-i18n.mjs` in the same folder, with their tests — the checks to adapt.
- `fradelli/nextjs-kaizen-app: eslint.config.mjs` — type import and icon rules.

## Deliverables

- `scripts/` with the four checks and their tests, without the gaps listed in Context.
- `package.json` with `structure:check` and `i18n:check`.
- `scripts/structure-baseline.json` with the files that SU-E16-T04 and SU-E16-T05 still move. The list may only shrink.
- `.github/workflows/ci-pr.yml` with the two checks, `visual-system:check`, and the end-to-end tests.

## Subtasks

- [ ] Adapt the checks to a feature whose `data` layer wraps the generated client.
- [ ] Prove each check with a planted error.
- [ ] Record the current violations in the baseline.
- [ ] Add the checks to CI.

## Validation

- The tests of the checks pass.
- A disposable branch with an import from `ui` to `src/lib/api/generated/` fails CI.
- A disposable branch with a missing message key fails CI.

## Acceptance criteria

- [ ] CI runs `structure:check`, `i18n:check`, `visual-system:check`, and the end-to-end tests on every pull request.
- [ ] A new violation fails, even when it is in a file of the baseline.
- [ ] `i18n:check` accepts `pt-BR` as the only locale.

## Out of scope

- Moving feature files.
- A second locale.

## Result

Not started.
