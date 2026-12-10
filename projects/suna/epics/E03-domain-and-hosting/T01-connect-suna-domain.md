---
id: SU-E03-T01
epic: SU-E03
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
external: [Owner buys the Suna domain]
---

# Connect the Suna domain to Vercel

## Objective

Make the Suna domain resolve, with TLS, to the Vercel project of the Suna frontend.

## Context

- Unknown: whether the Suna frontend already has a Vercel project, and where the Suna API runs. The first subtask records both.
- The owner buys the domain. Registrar access and payment stay with the owner.

## Inputs

- `fradelli/playbook: docs/decisions/frontend-deployment-target.md` — section "Decision", for the Vercel setup already used in Fradelli.
- `fradelli/playbook: projects/kaizen/epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md` — the same setup for Kaizen.
- `.env.example` — the API address and the sign-in callback addresses that change with the domain.

## Deliverables

- The Suna production domain, and a preview domain if the frontend has a stable preview, verified in Vercel with TLS.
- `docs/operations/DOMAIN-AND-DNS.md` with the DNS records, the registrar, the renewal date, and how to move the domain to another host.

## Subtasks

- [ ] Record whether a Suna Vercel project exists and where the Suna API runs.
- [ ] Create or reuse the Vercel project, with automatic Git deployments turned off.
- [ ] Add the domains to the project and create the DNS records at the registrar.
- [ ] Redirect the alternative host names to the canonical address.
- [ ] List the API origins and sign-in callbacks that must change to the new domain.
- [ ] Record the DNS records, the renewal date, and the move procedure.

## Validation

- `nslookup` on each address returns the records that Vercel asks for.
- `curl -I https://<production address>` answers over HTTPS with a valid certificate.
- `git grep` finds no token or secret value in the repository.

## Acceptance criteria

- [ ] The Suna production address answers over HTTPS with a valid certificate.
- [ ] Vercel shows each Suna domain as verified.
- [ ] `docs/operations/DOMAIN-AND-DNS.md` lists every DNS record and the domain renewal date.
- [ ] The list of API origins and sign-in callbacks to change is recorded.

## Out of scope

- Changing the Suna API configuration to the new domain.

## Result

Not started.
