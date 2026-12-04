---
id: KZ-E08-T01
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T05, KZ-E07-T05, KZ-E15-T07, KZ-E15-T08]
---

# Publish preview

## Objective

Connect the project to Vercel and publish a verifiable preview without promoting production.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md`: privacy and operations decision.
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`: sign-in and API decision.
- `docs/decisions/CI-CD-GOVERNANCE.md`: CI/CD rules.
- `.github/workflows/`: pipelines to adjust.
- `prisma/migrations/`: migrations applied before the deploy.
- `src/app/`: application under test.
- `tests/e2e/`: smoke tests.
- `src/components/shared/app-shell/components/`: the install hint of KZ-E13-T02, checked on the preview.

## Deliverables

- Vercel project, preview variables, and a working deploy.
- Documented promotion and failure diagnosis.

## Subtasks

- [ ] Link the repository and define the build directory.
- [ ] Configure a database and secrets exclusive to preview.
- [ ] Associate `staging` with the stable preview.
- [ ] Run CI on the promoted SHA and confirm the immutable checkout.
- [ ] Use a pinned Vercel CLI, a prebuilt build, and a single deploy run at a time.
- [ ] Apply compatible migrations before the deploy.
- [ ] Connect the preview to the API preview.
- [ ] Run a sign-in, read, and mutation smoke test with an invited test account.
- [ ] Document promotion and failure diagnosis.
- [ ] Run the install checks deferred by KZ-E13-T02 on the preview.

## Validation

- The smoke test (sign-in, read, and mutation with an invited test account) passes at the preview address.
- `git grep` finds no secret value in the repository.
- Deferred by KZ-E13-T02, only when KZ-E13-T02 (P3) is done: Chrome DevTools Application > Manifest shows no installability error; on an Android phone, Chrome fires `beforeinstallprompt` and the card's "Install" button opens the native dialog; on an iPhone, Safari shows the Share steps; the installed icon opens Kaizen without the browser bar and without the card; at 390 and 320 px the card covers neither the bottom navigation nor dialog actions. If Chrome does not fire the event, record it for KZ-E14-T03.

## Acceptance criteria

- [ ] The preview URL serves a build produced from the `staging` commit.
- [ ] The preview uses a database and secrets that production does not use.
- [ ] No secret value is versioned in the repository.

## Result

Not started.
