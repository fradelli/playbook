---
id: SU-E16-T03
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T03, SU-E16-T02]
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

- [x] Adapt the checks to a feature whose `data` layer wraps the generated client.
- [x] Prove each check with a planted error.
- [x] Record the current violations in the baseline.
- [x] Add the checks to CI.

## Validation

- The tests of the checks pass.
- A disposable branch with an import from `ui` to `src/lib/api/generated/` fails CI.
- A disposable branch with a missing message key fails CI.

## Acceptance criteria

- [x] CI runs `structure:check`, `i18n:check`, `visual-system:check`, and the end-to-end tests on every pull request.
- [x] A new violation fails, even when it is in a file of the baseline.
- [x] `i18n:check` accepts `pt-BR` as the only locale.

## Out of scope

- Moving feature files.
- A second locale.

## Result

- [Suna PR #104](https://github.com/fradelli/nextjs-suna-app/pull/104) merged into `develop` as `d4f4dff`.
- All six [CI jobs](https://github.com/fradelli/nextjs-suna-app/actions/runs/52018177565) passed, including the checkers and Playwright.
- The baseline records 96 existing violations. The catalog validates 346 messages in `pt-BR`.
- In a disposable local copy, the CI commands rejected a misplaced component, an inline SVG, a generated-client import from a UI file in the baseline, and a missing message key.
