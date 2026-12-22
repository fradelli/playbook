# SU-E03 — Domain and hosting

## Expected outcome

Suna answers at its own domain, with TLS, on Vercel.

## Decisions

- 2026-12-10, owner: Vercel hosts Suna for now. A VPS or AWS may replace it later.
- 2026-12-10, owner: Suna is the first Fradelli product to migrate to a C# API. [SU-E04](../E04-csharp-api/README.md) holds that migration.

## Scope

- The Suna domain, its DNS, and the Vercel project of the Suna frontend.

## Out of scope

- The C# API and its hosting: [SU-E04](../E04-csharp-api/README.md).
- The Kaizen domain: [KZ-E17-T02](../../../kaizen/epics/E17-google-sign-in-and-hosting/T02-connect-kaizen-domain.md).

## Order

| Task | Depends on | Outcome |
| --- | --- | --- |
| [SU-E03-T01](T01-connect-suna-domain.md) | Owner buys the Suna domain | The Suna domain points to the Suna Vercel project with TLS |

Status lives only in the project `README.md`.

## Closing criteria

- [ ] Every task is `DONE`.
- [ ] The Suna production address answers over HTTPS with a valid certificate.
