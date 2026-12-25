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
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`: production Auth cutover, owner binding, and signup gates.
- `.github/PULL_REQUEST_TEMPLATE/release-promotion.md`: promotion PR template.
- Runbook and evidence approved in KZ-E08-T04.

## Deliverables

- Production available to the verified owner at the approved URL, with public signup disabled until [KZ-E15-T14](../E15-accounts-and-csharp-api/T14-enable-verified-public-signup.md).
- Release record with version, date, limitations, and next milestone.

## Subtasks

- [ ] Promote changes from `staging` to `master` through a PR.
- [ ] Run the approved migrations and load the shared exercise library.
- [ ] Verify the owner's account and existing workspace binding. Smoke-test enabled sign-in methods, a read, and a reversible mutation without opening public signup.
- [ ] Record version, date, limitations, and next milestone.

## Validation

- Read and mutate authorized workout and nutrition data at the production URL. Check that another unregistered email cannot create an account.

## Acceptance criteria

- [ ] The `staging` to `master` PR is merged using the release-promotion template.
- [ ] The production URL passes the sign-in, read, and mutation smoke test for workouts and nutrition.
- [ ] The release record lists version, date, limitations, next milestone, and the rollback path from KZ-E08-T04.

## Result

Not started.
