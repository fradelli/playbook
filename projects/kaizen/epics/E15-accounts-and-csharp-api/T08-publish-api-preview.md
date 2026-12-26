---
id: KZ-E15-T08
epic: KZ-E15
project: kaizen
repository: fradelli/dotnet-kaizen-api
depends_on: [KZ-E15-T11, KZ-E17-T02]
external: [Owner confirms the preview database location, Owner provides preview Google and email credentials]
---

# Publish the API preview

## Objective

Publish the C# API at a stable preview address with repeatable deploy and rollback.

## Inputs

- `fradelli/nextjs-kaizen-app: docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — database ownership and session boundary.
- `fradelli/nextjs-kaizen-app: docs/operations/DOMAIN-AND-DNS.md` — VPS and HTTPS routing from KZ-E17-T02.
- `fradelli/dotnet-suna-api: Dockerfile` and `.github/workflows/ci-pr.yml` — C# image and verification reference.
- `docs/authentication.md` and `openapi/kaizen-api.json` — three methods, switches, and provider prerequisites.
- `fradelli/playbook: standards/general/branches-and-releases.md` — environments and promotion.

## Deliverables

- A container image and a deploy workflow for the approved hosting.
- Isolated preview PostgreSQL infrastructure, an Auth schema and role, and Google, email and rate-limit secrets in the host secret store. The keys that protect the Google sign-in state persist across restarts.
- `docs/operations/auth-deploy.md` as the source for provider origins, Google redirect URIs, credential owners, sender DNS, flags, deployment, telemetry, and rollback. KZ-E08-T06 adds production values other than secrets.

## Subtasks

- [ ] Build the image to run without a privileged user.
- [ ] Provision or verify the approved preview PostgreSQL before any deploy. For a shared database, hand its connection coordinates to KZ-E08-T01 for Prisma setup. For separate databases, provision the Auth database and record which Prisma database the web task provisions.
- [ ] Give the API roles limited to Auth. Confirm their grants before the Prisma migrations run.
- [ ] Apply migrations before the deploy.
- [ ] Deploy the exact commit that CI approved.
- [ ] Route the API upstream and its Google callback through the VPS proxy without a Next.js deployment. Configure the preview Google client and SMTP sender. Check email delivery and consume the captured challenges directly through the API. Verify the callback response and session cookie before following any return redirect to the web app.
- [ ] Keep public preview signup disabled. Use synthetic fixtures and a protected API qualification surface for the registration checks. Require the owner's authorization before a temporary test window, restrict access before enabling signup, and close signup before removing the restriction.
- [ ] Measure the first answer after inactivity.
- [ ] Run one rollback.

## Validation

- The health endpoints answer at the preview address.
- Direct API checks cover the Google callback, SMTP and challenge consumption, password enrollment and recovery, and session check and revocation independently of the web preview.
- Inspect role grants and confirm the API roles cannot write outside Auth. KZ-E08-T01 repeats the check against actual Prisma tables.
- `git grep` finds no secret value.

## Acceptance criteria

- [ ] The preview serves the commit that CI approved.
- [ ] The preview uses secrets and a database that production does not use.
- [ ] All three methods pass direct API checks, and a request outside the protected test surface cannot create a preview account.
- [ ] The procedure records the time of the first answer after inactivity.
- [ ] A rollback returns the previous commit to the preview address.

## Out of scope

- Production: KZ-E08-T06.
- Next.js callback pages, cookie forwarding and browser flows: KZ-E08-T01 and KZ-E08-T02.

## Result

Not started.
