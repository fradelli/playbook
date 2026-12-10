---
id: KZ-E17-T02
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T01]
external: [Owner buys the Kaizen domain]
---

# Connect the Kaizen domain to Vercel

## Objective

Make the Kaizen domain resolve, with TLS, to the Kaizen Vercel project for production and the stable preview.

## Context

- KZ-E08-T01 and KZ-E08-T03 publish the preview and production. This task only prepares the project and the addresses they use.
- The owner buys the domain. Registrar access and payment stay with the owner.

## Inputs

- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — domain layout and registrar from KZ-E17-T01.
- `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` — which branch serves preview and production.
- `docs/decisions/CI-CD-GOVERNANCE.md` — deploys run only from GitHub Actions.
- `fradelli/playbook: docs/decisions/frontend-deployment-target.md` — section "Decision", for the Vercel setup already used in Fradelli.

## Deliverables

- A Kaizen Vercel project with automatic Git deployments turned off.
- The production and preview domains verified in Vercel, with TLS.
- `docs/operations/DOMAIN-AND-DNS.md` with the DNS records, the registrar, the renewal date, and how to move the domain to another host.

## Subtasks

- [ ] Create the Vercel project and link the repository, with Git deployments turned off.
- [ ] Add the production and preview domains to the project.
- [ ] Create the DNS records at the registrar and wait for verification.
- [ ] Redirect the alternative host names to the canonical address.
- [ ] Record the DNS records, the renewal date, and the move procedure.

## Validation

- `nslookup` on each address returns the records that Vercel asks for.
- `curl -I https://<production address>` answers over HTTPS with a valid certificate.
- `git grep` finds no token or secret value in the repository.

## Acceptance criteria

- [ ] The production and preview addresses answer over HTTPS with a valid certificate.
- [ ] Vercel shows each domain as verified.
- [ ] Vercel creates no deployment from a Git push.
- [ ] `docs/operations/DOMAIN-AND-DNS.md` lists every DNS record and the domain renewal date.

## Out of scope

- Publishing the app: KZ-E08-T01 and KZ-E08-T03.
- The Suna domain: SU-E03-T01.

## Result

Not started.
