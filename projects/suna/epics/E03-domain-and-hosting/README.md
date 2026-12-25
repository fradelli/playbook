# SU-E03 — Domain and hosting

## Expected outcome

Suna answers at `appsuna.com.br`, with TLS, on a VPS.

## Decisions

- 2026-12-10, owner: Vercel hosts Suna for now. A VPS or AWS may replace it later. Replaced on 2026-12-20.
- 2026-12-10, owner: Suna is the first Fradelli product to migrate to a C# API. [SU-E04](../E04-csharp-api/README.md) holds that migration.
- 2026-12-20, owner: a VPS hosts Suna, with Docker, automatic HTTPS, and DNS on Cloudflare. It replaces Vercel, and AWS is not used: no customer requires it and no high load is expected at launch. Review this if either changes.
- 2026-12-20, owner: the Suna domain is `appsuna.com.br`, bought on this date.
- 2026-12-25, owner: the VPS is bought and its configuration is not finished. Everything moves to it.

## Scope

- The Suna domain, its DNS, its HTTPS entry on the VPS, and the move of the frontend to it.

## Out of scope

- The C# API and its hosting: [SU-E04](../E04-csharp-api/README.md).
- The Kaizen domain: [KZ-E17-T02](../../../kaizen/epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md).

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E03-T01](T01-connect-suna-domain.md) | — | The Suna domain points to the VPS with TLS |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] The Suna production address answers over HTTPS with a valid certificate.
