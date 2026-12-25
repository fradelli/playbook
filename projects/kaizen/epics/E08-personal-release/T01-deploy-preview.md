---
id: KZ-E08-T01
epic: KZ-E08
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E06-T05, KZ-E07-T05, KZ-E15-T08, KZ-E17-T02, KZ-E17-T05]
---

# Publish preview

## Objective

Publish a verifiable preview on the VPS, at the preview address of KZ-E17-T02, without promoting production.

## Inputs

- `docs/plans/release/E08.md`: epic plan.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md`: privacy and operations decision.
- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md`: web and API session and origin contract.
- `docs/operations/GOOGLE-OAUTH.md`: Google client setup for the preview.
- `docs/decisions/CI-CD-GOVERNANCE.md`: CI/CD rules.
- `.github/workflows/`: pipelines to adjust.
- `prisma/migrations/`: migrations applied before the deploy.
- `src/app/`: application under test.
- `tests/e2e/`: smoke tests.
- `src/components/shared/app-shell/components/`: the install hint of KZ-E13-T02, checked on the preview.

## Deliverables

- Preview container on the VPS, preview variables, and a working deploy.
- Documented promotion and failure diagnosis.

## Subtasks

- [ ] Configure a database and secrets exclusive to preview.
- [ ] Associate `staging` with the stable preview.
- [ ] Run CI on the promoted SHA and confirm the immutable checkout.
- [ ] Deploy to the VPS a container image built in CI, with a single deploy run at a time.
- [ ] Apply compatible migrations before the deploy.
- [ ] Configure the Next.js preview to use the C# preview API. Verify the approved hosts, Google callback, SMTP and session cookies with the deploy runbook from KZ-E15-T08.
- [ ] Run a sign-in, read, and mutation smoke test with synthetic data using Google, magic link, and password.
- [ ] Document promotion and failure diagnosis.
- [ ] Run the install checks deferred by KZ-E13-T02 on the preview.

## Validation

- The sign-in, read, and mutation smoke tests pass for the three methods at the preview address.
- `git grep` finds no secret value in the repository.
- Deferred by KZ-E13-T02, only when KZ-E13-T02 (P3) is done: Chrome DevTools Application > Manifest shows no installability error; on an Android phone, Chrome fires `beforeinstallprompt` and the card's "Install" button opens the native dialog; on an iPhone, Safari shows the Share steps; the installed icon opens Kaizen without the browser bar and without the card; at 390 and 320 px the card covers neither the bottom navigation nor dialog actions. If Chrome does not fire the event, record it for KZ-E14-T03.

## Acceptance criteria

- [ ] The preview URL serves a build produced from the `staging` commit.
- [ ] The preview uses a database and secrets that production does not use.
- [ ] No secret value is versioned in the repository.

## Result

Not started.
