---
id: KZ-E00-T25
epic: KZ-E00
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Add the pre-commit code gate

## Objective

A commit in the Kaizen repository is rejected when its code fails lint or the type check.

## Context

- The repository has no commit hook and no `.gitattributes`, checked on 2026-11-29.
- CI already requires lint, formatting, and the type check on pull requests to `developer`.
- On the maintainer's Windows machine, `tsc` with a warm cache takes about 6 s.

## Decisions

- 2026-11-30, maintainer: the two frontends use Husky 9 and run the same code validations; the base is the gate of another project: ESLint with fix and zero warnings, then TypeScript.
- 2026-11-30, maintainer: copy what works in that gate and fix its defects. Its hook is not installed after dependency installation, it lints the whole project, and its script can be checked out with CRLF.
- 2026-11-30, maintainer: the Suna API has no gate for now, because its backend moves to C# later.
- 2026-11-30, maintainer: priority `P1`.

## Inputs

- `package.json` — scripts, development dependencies, and the package manager version.
- `eslint.config.mjs` and `.prettierignore` — files that each tool ignores.
- `tsconfig.json` — the `incremental` option that keeps the type check fast.
- `.github/workflows/ci.yml` — the Quality job that the hook must not contradict.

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
- `.gitattributes` with only `/.husky/* text eol=lf`.
- `CLAUDE.md` and `README.md` with the gate, its installation in each worktree, and the rule that forbids `git commit --no-verify`.

## Subtasks

- [x] Install the dependencies with `pnpm add -D husky lint-staged` and add the `prepare` script.
- [x] Create `.lintstagedrc.json` and `.husky/pre-commit`, with the hook recorded as executable in Git.
- [x] Add `.gitattributes` limited to `.husky/`, and confirm that no other tracked file changes.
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
- A repository-wide `text=auto` rule would convert three Prisma migrations stored with CRLF and change their checksums; `.gitattributes` stays limited to `.husky/`.
- KZ-E12-T01 also changes `package.json` and the lockfile; the two tasks must not run at the same time.

## Result

- Merged [Kaizen PR #117](https://github.com/fradelli/nextjs-kaizen-app/pull/117) into `developer` at `22103b1fae1cad98d4eabbec9dc40a60895f95e3`. The merge tree matches reviewed head `a31750864f01faa10c8daf06266684e1cb0ea4fc`.
- Independent review found no issues. All seven [CI jobs](https://github.com/fradelli/nextjs-kaizen-app/actions/runs/48895970245) passed. The local CI script suite passed all 63 tests.
- Windows fixtures rejected the ESLint error, ESLint warning, and TS2322 with exit code 1 and no change to HEAD. Formatting-only commit `4f09ad0` preserved its unstaged hunk and left an unstaged lint error untouched.
- Frozen install activated `.husky/_` in a new worktree. Git reported mode `100755` and `i/lf w/lf`. Renormalization staged only the eight delivery files.
- One-file hook runs took 16.59 s cold and 11.52 s warm. The dependency audit passed at the moderate threshold and reported one low-severity advisory.
