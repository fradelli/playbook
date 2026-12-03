---
id: DS-E01-T07
epic: DS-E01
project: design-system
repository: fradelli/design-system
depends_on: []
---

# Make the public npm release rerunnable

## Objective

The public npm release passes when the publication succeeds, and a rerun after a failed check publishes nothing again.

## Context

- On 2026-12-02 the manual `Release` run for `0.9.0` published the package, but the anonymous install check ran half a second later and failed with `ETARGET`. npm was still processing the version; a later anonymous install resolved `0.9.0` with integrity.
- Every public npm release can fail the same way.
- **Re-run failed jobs** reruns the whole `public-npm` job, and `npm publish` refuses a version that already exists, so the rerun also fails.

## Inputs

- `.github/workflows/release.yml` — the `public-npm` job.
- `docs/governance/releasing.md` — sections "Automated flow" and "Recovery and rollback".
- `README.md` — the paragraph on public npm publication.

## Deliverables

- The install check of the `public-npm` job retries for a few minutes before it fails.
- The publish step skips a version that is already on public npm.
- `docs/governance/releasing.md` describes the public npm publication and the safe rerun.

## Subtasks

- [x] Retry the anonymous install, bypassing the npm cache, with a fixed number of attempts and a clear error after the last one.
- [x] Skip the publish step when public npm already serves the version.
- [x] Run both steps locally against a published version and a missing one.
- [x] Document the publication and the rerun in the release runbook.

## Validation

- Locally, the skip check stops before publishing for `0.9.0` and continues for a missing version.
- Locally, the install check passes for `0.9.0` and fails after the last attempt for a missing version.
- CI `Validate package` passes on the pull request.
- The next public npm release passes without a manual check.

## Acceptance criteria

- [ ] A public npm release passes when npm takes a few minutes to serve the version.
- [ ] A rerun after a failed check skips the publication and repeats only the check.
- [x] The runbook tells the maintainer when a rerun is safe.

## Out of scope

- Publishing to public npm from the automated flow without the manual run.
- Publishing `0.8.1` to public npm.

## Result

Done on 2026-12-02 in `fradelli/design-system` PR #39 (`d98a538`).

- The install check retries `npm install --prefer-online` up to 10 times, 30 seconds apart, and ends with an error annotation. The publish step exits with a notice when `npm view` finds the version on public npm.
- Both steps ran locally against public npm: the skip check stopped for `0.9.0` and continued for `9.9.9`; the install check passed for `0.9.0` and, with 2 attempts, failed with the error for `9.9.9`.
- CI `Validate package` passed on the pull request. No Changeset: only CI and documentation change.
- `docs/governance/releasing.md` has the section "Public npm publication".
- Open: the two release criteria are proven only at the next public npm release, which is the first run of the new job.
