---
id: SU-E16-T01
epic: SU-E16
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E02-T01, SU-E02-T03]
---

# Update the frontend libraries

## Objective

Every library of the Suna frontend is at its newest stable version that the rest of the toolchain accepts.

## Context

- Versions on npm on 2026-12-24: `next` 16.5.3, `react` and `react-dom` 19.3.1, `next-intl` 4.17.5, `@tanstack/react-query` 5.108.9, `react-hook-form` 7.94.0, `@hookform/resolvers` 7.0.27, `vitest` 5.1.2, and `orval` 8.55.0.
- `typescript-eslint` 8.77.0 accepts TypeScript below 6.1.0, so TypeScript 7 does not fit.
- `eslint-plugin-react`, `eslint-plugin-import`, and `eslint-plugin-jsx-a11y` declare support only up to ESLint 9.
- `@next/eslint-plugin-next` is at 14.2.35, two majors behind Next.js.

## Decisions

- 2026-12-24, owner: keep TypeScript 6, ESLint 9, and `@types/node` 24 until their tools or the runtime move.

## Inputs

- `package.json` and `package-lock.json` — declared versions and overrides.
- `scripts/patch-minimatch-brace-expansion.mjs` — the `postinstall` patch, which fails when no matching `minimatch` is installed.
- `eslint.config.mjs` — the plugins wrapped with `fixupPluginRules`.
- `orval.config.ts` and `src/lib/api/generated/` — the client that a new Orval can change.
- `docs/frontend/sandicts-frontend-tech-decisions.md` — the documented versions.
- `fradelli/playbook: standards/general/dependency-security-remediation.md` — rules for each override.

## Deliverables

- `package.json` and `package-lock.json` with exact versions, and only the overrides that an open advisory still needs.
- The code, tests, and generated client that the new versions change.
- `docs/frontend/sandicts-frontend-tech-decisions.md` with the new versions and the reason for each one held back.

## Subtasks

- [x] Read the changelog of each major update: `@hookform/resolvers`, `vitest`, `@testing-library/jest-dom`, `jsdom`, and `globals`.
- [x] Update Next.js, React, and their types, then the remaining runtime libraries.
- [x] Update the test and lint tools, with `@next/eslint-plugin-next` at the version of Next.js.
- [x] Remove each override and patch that the audit no longer needs.

## Validation

- `npm ls` reports no invalid or missing peer dependency.
- The lint, type, test, build, contract, audit, visual system, format, and end-to-end commands of `package.json` pass.
- Headless Chromium at 1280, 390, and 320 px shows sign-in, the player shell, and the public home without a new console error.

## Acceptance criteria

- [x] `next` and `@next/eslint-plugin-next` have the same version.
- [x] Every dependency in `package.json` has an exact version.
- [x] `npm outdated` lists only the versions that the tech decisions document explains.
- [x] The dependency audit in CI passes.

## Out of scope

- The React Compiler.
- The `@fradelli/ui` version, which SU-E02-T03 sets.

## Result

Done on 2026-12-25 with [Suna PR #100](https://github.com/fradelli/nextjs-suna-app/pull/100), merged into `developer` as `b7f0049`.

- The six CI checks passed, and an independent review of the final commit found nothing open.
- The audit passes without any override, so all overrides, the `minimatch` patch, and `@eslint/compat` are gone.
- Next.js and its lint plugin are at 16.5.3, and React is at 19.3.1. `@fontsource/roboto` stays at 5, because version 6 has no `.woff` file.
- `experimental.agentUpgrade` is off in `next.config.ts`. Next.js 16.5 enables it by default and adds upgrade instructions for agents to `AGENTS.md`.
- Home and sign-in are pixel-identical to the previous versions at 1280, 390, and 320 px. The player shell opened with a mocked session, without a real API.
- A focus race in the onboarding prototype test failed two of three CI runs. The test now waits for the first focus of the page.
- Open: on the local development server, 31 of 32 end-to-end tests pass. `app-shell.spec.ts:3` times out in the full run, as it did before this task. It passes alone and against the production build. CI does not run these tests.
