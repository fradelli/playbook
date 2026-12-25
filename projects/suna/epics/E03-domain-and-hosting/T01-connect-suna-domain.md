---
id: SU-E03-T01
epic: SU-E03
project: suna
repository: fradelli/nextjs-suna-app
depends_on: []
---

# Connect the Suna domain to the VPS

## Objective

Make `appsuna.com.br` resolve, with TLS, to the Suna frontend on the VPS.

## Context

- The Suna frontend deploys to Vercel through GitHub Actions, checked on 2026-12-25. Unknown: where the Suna API runs. The first subtask records it.
- The VPS also hosts Kaizen and future apps, so its HTTPS proxy is shared. KZ-E17-T02 uses the same one.
- The owner bought `appsuna.com.br` on 2026-12-20. Registrar access and payment stay with the owner.

## Decisions

- 2026-12-20, owner: a VPS hosts Suna, with Docker, automatic HTTPS, and DNS on Cloudflare. It replaces Vercel, and AWS is not used: no customer requires it and no high load is expected at launch. Review this if either changes.
- 2026-12-25, owner: the VPS is bought and its configuration is not finished. Everything moves to it.

## Inputs

- `fradelli/playbook: docs/decisions/frontend-deployment-target.md` — the tiers and origins of the Vercel setup this task replaces.
- `fradelli/playbook: projects/kaizen/epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md` — the same setup for Kaizen.
- `.github/workflows/cd-vercel-preview.yml` and `.github/workflows/cd-vercel-production.yml` — the deployments that the VPS replaces.
- `.env.example` — the API address and the sign-in callback addresses that change with the domain.

## Deliverables

- Deploy workflows that publish the frontend to the VPS, in place of the Vercel ones.
- The Suna production domain, and a preview domain if the frontend has a stable preview, answered by the HTTPS proxy of the VPS with TLS.
- `docs/operations/DOMAIN-AND-DNS.md` with the DNS records, the registrar, the renewal date, and how to move the domain to another host.

## Subtasks

- [ ] Confirm that the VPS configuration is finished, and record where the Suna API runs today.
- [ ] Point the domain's name servers at the registrar to Cloudflare, and create the DNS records there.
- [ ] Run the frontend in a container on the VPS, and point the deploy workflows to it.
- [ ] Configure the HTTPS proxy for its addresses, with automatic certificates.
- [ ] Redirect the alternative host names to the canonical address.
- [ ] List the API origins and sign-in callbacks that must change to the new domain.
- [ ] Record the DNS records, the renewal date, and the move procedure.

## Validation

- `nslookup -type=NS appsuna.com.br` returns Cloudflare name servers, and `nslookup` on each address returns the records listed in `docs/operations/DOMAIN-AND-DNS.md`.
- `curl -I https://<production address>` answers over HTTPS with a valid certificate.
- `git grep` finds no token, secret value, or VPS access detail in the repository.

## Acceptance criteria

- [ ] The Suna production address answers over HTTPS with a valid certificate.
- [ ] No workflow deploys the frontend to Vercel.
- [ ] The alternative host names redirect to `https://appsuna.com.br`.
- [ ] `docs/operations/DOMAIN-AND-DNS.md` lists every DNS record and the domain renewal date.
- [ ] The list of API origins and sign-in callbacks to change is recorded.

## Out of scope

- Changing the Suna API configuration to the new domain.

## Risks

- SU-E00-T09 and SU-E16-T02 change the same workflows. Finish one task before another starts.

## Result

Not started.
