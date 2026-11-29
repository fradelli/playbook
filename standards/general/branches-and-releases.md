# Branches and releases

This standard covers the long-lived branches, environments, promotion, hotfixes, and changelog of every deployed Fradelli app, such as Kaizen and Suna. It doesn't apply to the playbook, which keeps only `main`, or to the design system, which releases with Changesets.

Branch names, pull request titles, and merge methods follow the [pull request standard](pull-requests.md).

## Branches and environments

| Branch | Environment | Receives |
| --- | --- | --- |
| `<agent>/<ID>-<description>` | None, or a per-branch preview when the host offers one | Work on one task |
| `develop` | Preview | Squash merges of task pull requests |
| `main` | Production | Promotion merges from `develop`, and hotfixes |

- Cut every task branch from `develop`, and open its pull request against `develop`.
- Keep `develop` releasable at every commit. Unfinished work either stays on its task branch or goes in behind a feature flag that is off in production.
- Protect `develop` and `main`, so they change only through pull requests with passing checks.
- Keep preview and production configuration and secrets separate. Never reuse a preview secret in production.

## Promotion to production

1. Open a pull request from `develop` to `main`, titled with the main task ID of the release.
2. Date the `[Unreleased]` section of `CHANGELOG.md` in that pull request (see [Changelog](#changelog)).
3. Merge with a merge commit, so `main` gets the exact commits that were tested on preview.
4. Merge `main` back into `develop`, so the two branches share the release commit.

Promote by merge only. When a single change has to reach `main` without the rest of `develop`, a cherry-pick is the exception. Record the cherry-picked commits and the reason under `Notes` in the pull request.

## Hotfix

A hotfix fixes production when `develop` holds changes that aren't ready to release.

1. Cut `<agent>/<ID>-hotfix-<description>` from `main`.
2. Open its pull request against `main`, with the changelog entry and a dated release section.
3. After the merge, merge `main` back into `develop`, so the fix isn't lost on the next promotion.

When `develop` is releasable, fix it there and promote instead.

## Optional `release` stage

A `release` branch between `develop` and `main` is deployed to a production-like environment. It isn't in use yet. Adopt it in an app only when at least one of these is true:

- A release needs manual acceptance in an environment with production-like data and configuration.
- Work keeps merging into `develop` while a release is being validated.

Flow with the stage:

1. Open a pull request from `develop` to `release`, and merge it with a merge commit.
2. Validate on the release environment. Fix problems with task pull requests against `release`.
3. Promote `release` to `main` with a merge commit, and date the changelog there.
4. Merge `main` back into `develop`.

A hotfix then merges back into both `release` and `develop`. Record when an app adopts the stage in its `CLAUDE.md`.

## Changelog

`CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

- Add the entry in the task pull request, under `[Unreleased]`.
- Give every release, `[Unreleased]` included, the four sections `Added`, `Changed`, `Fixed`, and `Removed`, in that order.
- Fill a section that has no entries with `- No changes in this category.` Remove that line when the section gets its first entry.
- In the promotion pull request, rename `[Unreleased]` to the release heading `[<YYYY-MM-DD>]`, the production date. Then add a new, empty `[Unreleased]` above it.
- Name the task ID at the end of each entry.

Example:

```markdown
# Changelog

## [Unreleased]

### Added

- No changes in this category.

### Changed

- No changes in this category.

### Fixed

- No changes in this category.

### Removed

- No changes in this category.

## [2026-12-05]

### Added

- Service worker and offline app shell (KZ-E14-T03).

### Changed

- No changes in this category.

### Fixed

- Calendar drag and drop saves the new time (KZ-E11-T03).

### Removed

- No changes in this category.
```
