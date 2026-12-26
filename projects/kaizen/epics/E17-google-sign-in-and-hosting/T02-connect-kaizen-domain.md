---
id: KZ-E17-T02
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T01]
---

# Connect the Kaizen domain to the VPS

## Objective

Make `appkaizen.com.br` resolve, with TLS, to the VPS for production and the stable preview.

## Context

- KZ-E08-T01 and KZ-E08-T03 publish the preview and production. This task only prepares the addresses they use.
- The owner bought `appkaizen.com.br` on 2026-12-20. Registrar access and payment stay with the owner.
- The approved sign-in decision still names Vercel, keeps DNS at the registrar, and writes the addresses as `<kaizen-domain>`.
- The VPS also hosts Suna and future apps, so its HTTPS proxy is shared. SU-E03-T01 uses the same one.

## Decisions

- 2026-12-20, owner: a VPS hosts Kaizen, with Docker, automatic HTTPS, and DNS on Cloudflare. It replaces Vercel, and AWS is not used: no customer requires it and no high load is expected at launch. Review this if either changes.
- 2026-12-25, owner: the VPS is bought and its configuration is not finished. Everything moves to it.

## Inputs

- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — sections 8 and 9, for the container, the Caddy proxy, and the domain layout from KZ-E17-T01.
- `docs/decisions/BRANCHING-AND-ENVIRONMENTS.md` — which branch serves preview and production.
- `docs/decisions/CI-CD-GOVERNANCE.md` — deploys run only from GitHub Actions.

## Deliverables

- The production and preview addresses answered by the HTTPS proxy of the VPS, with TLS.
- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` updated with the VPS, Cloudflare DNS, and `appkaizen.com.br`.
- `docs/operations/DOMAIN-AND-DNS.md` with the DNS records, the registrar, the renewal date, and how to move the domain to another host.

## Subtasks

- [ ] Confirm that the VPS configuration is finished.
- [ ] Update the hosting and domain sections of the sign-in decision. Mark the historical Next.js authentication selection as replaced and point to KZ-E15-T01 for the current contract.
- [ ] Point the domain's name servers at the registrar to Cloudflare.
- [ ] Create the DNS records in Cloudflare for production and the stable preview.
- [ ] Configure the HTTPS proxy of the VPS for both addresses, with automatic certificates.
- [ ] Make the proxy overwrite the `X-Forwarded-*` headers. If Cloudflare proxies the traffic, trust only its address ranges, so that the sign-in limits see the address of each person.
- [ ] Redirect the alternative host names to the canonical address.
- [ ] Record the DNS records, the renewal date, and the move procedure.

## Validation

- `nslookup -type=NS appkaizen.com.br` returns Cloudflare name servers, and `nslookup` on each address returns the records listed in `docs/operations/DOMAIN-AND-DNS.md`.
- `curl -I https://<production address>` answers over HTTPS with a valid certificate.
- `git grep` finds no token, secret value, or VPS access detail in the repository.

## Acceptance criteria

- [ ] The production and preview addresses answer over HTTPS with a valid certificate.
- [ ] The alternative host names redirect to `https://appkaizen.com.br`.
- [ ] The sign-in decision names the VPS and the `appkaizen.com.br` addresses.
- [ ] `docs/operations/DOMAIN-AND-DNS.md` lists every DNS record and the domain renewal date.

## Out of scope

- Publishing the app: KZ-E08-T01 and KZ-E08-T03.
- The Suna domain: SU-E03-T01.

## Result

Not started.
