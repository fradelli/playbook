---
id: KZ-E08-T05
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E08-T04]
---

# Release the personal MVP

## Objective

Promote the validated version to production and close the personal MVP of Diet and Workout.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md`: Google sign-in and open sign-up.
- `.github/PULL_REQUEST_TEMPLATE/release-promotion.md`: promotion PR template.
- Runbook and evidence approved in KZ-E08-T04.

## Deliverables

- Production available at the generated URL, with access by invitation.
- Release record with version, date, limitations, and next milestone.

## Subtasks

- [ ] Promote changes from `staging` to `master` through a PR.
- [ ] Run the approved migrations and import.
- [ ] Run a sign-in, read, and mutation smoke test with a test Google account.
- [ ] Record version, date, limitations, and next milestone.

## Validation

- Read and mutate workout and nutrition data with a test Google account at the production URL.

## Acceptance criteria

- [ ] The `staging` to `master` PR is merged using the release-promotion template.
- [ ] The production URL passes the sign-in, read, and mutation smoke test for workouts and nutrition.
- [ ] The release record lists version, date, limitations, next milestone, and the rollback path from KZ-E08-T04.

## Result

Not started.
