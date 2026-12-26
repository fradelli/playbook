---
id: SU-E00-T03
epic: SU-E00
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01, SU-E16-T02]
---

# Add the pre-commit code gate

## Objective

A commit in the Suna frontend repository is rejected when its code fails lint or the type check.

## Context

- The repository has no active commit hook, checked on 2026-11-29. The local `core.hooksPath` points to a folder that no longer exists.
- CI requires lint and the type check on pull requests to `developer`, but does not run `format:check`.
- On the maintainer's Windows machine, `tsc` with a warm cache takes about 5 s.
- SU-E00-T01 created the `CLAUDE.md` that this task extends. SU-E16-T02 moves the repository to pnpm first.

## Decisions

- 2026-11-30, maintainer: the two frontends use Husky 9 and run the same code validations; the base is the gate of another project: ESLint with fix and zero warnings, then TypeScript.
- 2026-11-30, maintainer: copy what works in that gate and fix its defects. Its hook is not installed after dependency installation, it lints the whole project, and its script can be checked out with CRLF.
- 2026-11-30, maintainer: the Suna API has no gate for now, because its backend moves to C# later.
- 2026-11-30, maintainer: priority `P1`.
- 2026-12-24, owner: Suna uses pnpm, so the gate runs with pnpm, as in Kaizen.

## Inputs

- `package.json` — scripts, development dependencies, and the package manager version.
- `eslint.config.mjs` and `.prettierignore` — files that each tool ignores.
- `tsconfig.json` — the `incremental` option that keeps the type check fast.
- `.gitattributes` — already has `* text=auto eol=lf`.
- `.github/workflows/ci-pr.yml` — the Quality job, which has no format check.
- `fradelli/playbook: projects/kaizen/epics/E00-repository-governance/T25-add-pre-commit-gate.md` — the same gate in Kaizen.

## Deliverables

- `package.json` and the lockfile with `husky` 9, `lint-staged`, and a `prepare` script that runs `husky`.
- `.lintstagedrc.json` with this content, identical in both frontends:

  ```json
  {
    "*.{ts,tsx,mjs}": [
      "eslint --fix --max-warnings=0 --no-warn-ignored",
      "prettier --write"
    ],
    "*.{json,css,yaml,yml}": "prettier --write"
  }
  ```

- `.husky/pre-commit` that runs `pnpm exec lint-staged` and then `pnpm typecheck`.
- `.github/workflows/ci-pr.yml` with `pnpm format:check` in the Quality job.
- `CLAUDE.md` and `README.md` with the gate, its installation in each worktree, and the rule that forbids `git commit --no-verify`.

## Subtasks

- [x] Install the dependencies with `pnpm add -D husky lint-staged` and add the `prepare` script.
- [x] Create `.lintstagedrc.json` and `.husky/pre-commit`, with the hook recorded as executable in Git.
- [x] Confirm that `husky` replaces the obsolete local `core.hooksPath`.
- [x] Run `pnpm format:check` in the Quality job of `.github/workflows/ci-pr.yml`.
- [x] Document the gate in `CLAUDE.md` and `README.md`.
- [x] Measure the hook time for one changed file, with and without the TypeScript cache.

## Validation

- After a clean install, `git config core.hooksPath` prints `.husky/_`.
- `git ls-files -s .husky/pre-commit` shows mode `100755`, and `git ls-files --eol .husky/pre-commit` shows `i/lf w/lf`.
- Run each commit in Acceptance criteria on a disposable branch and confirm the exit code and `git log -1`.
- Commit a partially staged file and confirm that its unstaged lines stay in the working tree and out of the commit.
- `git add --renormalize .` followed by `git diff --cached --stat` lists no file outside this task.
- The CI of the pull request passes.

## Acceptance criteria

- [x] On Windows, a commit with an ESLint error that has no automatic fix, or with an ESLint warning, is rejected.
- [x] On Windows, a commit with a TypeScript error is rejected.
- [x] A commit with only a formatting deviation succeeds and contains the formatted file.
- [x] ESLint and Prettier run only on staged files.
- [x] A new worktree has the hook active after `pnpm install`.

## Out of scope

- Changes to the ESLint and Prettier rules; the gate runs the configuration of the repository.
- Tests, build, and audit in the hook; they stay in CI.
- Checks of the commit message and of the branch name.
- A gate in the Suna API.

## Risks

- The type check reads the whole working tree, so an unstaged error also rejects the commit.
- The hook does not run in a worktree without installed dependencies; CI remains the required gate.
- The other tasks that change `package.json` and the lockfile must not run at the same time as this one.

## Result

Done on 2026-12-26 with [Suna PR #103](https://github.com/fradelli/nextjs-suna-app/pull/103), merged into `develop` as `8128259`.

- The six CI checks passed, with the new format check in Quality. Locally, 275 tests passed.
- Real commits on Windows proved each criterion: an ESLint error, an ESLint warning, and a type error were rejected; a formatting deviation was fixed; a partially staged file kept its unstaged line; a new worktree had the hook after `pnpm install`.
- A commit of one file takes about 18 s with a warm TypeScript cache and 28 s without it. The first one after a clean install took 183 s once, with no known cause.
- When `pnpm install` answers "Already up to date" and the hook is missing, `pnpm run prepare` installs it.
