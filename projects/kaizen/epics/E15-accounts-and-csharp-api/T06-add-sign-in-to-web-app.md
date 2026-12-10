---
id: KZ-E15-T06
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T04]
---

# Add sign-in to the web app

## Objective

Let a person sign in, stay signed in, and sign out of the Kaizen web app.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — cookies, forwarding, token verification, and renewal.
- `fradelli/dotnet-kaizen-api: openapi/` — versioned API contract from KZ-E15-T02 to KZ-E15-T04.
- `fradelli/nextjs-suna-app: src/features/auth/sign-in/` — sign-in screens to use as reference.
- `fradelli/nextjs-suna-app: src/lib/routes/safe-return-to.ts` — safe return address.
- `src/lib/security/request-origin.ts` — origin check.
- `src/app/layout.tsx` and `src/components/shared/app-shell/app-shell.tsx` — where the account entry appears.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- The person asks for a magic link or uses Google, and returns to the page they wanted.
- Expired, used, and replaced links each show a message and a way to ask for another one.
- The person signs out of this device or of every device.
- When the API is down, a valid access token keeps opening pages and sign-in shows an error with a retry.

## Deliverables

- The sign-in page, the magic link page, and the account entry, in Portuguese and English.
- A server-only session reader that verifies the access token.
- Session renewal before the page renders.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Generate the API client from the OpenAPI file.
- [ ] Forward the authentication requests and their cookies on the Kaizen domain.
- [ ] Check the origin of every authentication request that changes state.
- [ ] Verify the signature, issuer, audience, and expiration of the access token on the server.
- [ ] Renew the session, including parallel requests and two open tabs.
- [ ] Build the screens and the sign-out.
- [ ] Accept only return addresses inside Kaizen.

## Validation

- Tests cover a missing, expired, altered, and renewed session, and an external return address.
- A browser test signs in by captured email, reloads, opens a second tab, renews, and signs out.
- Browser storage holds no token.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` pass.

## Acceptance criteria

- [ ] An invited person signs in and returns to the page they wanted.
- [ ] Two tabs that renew at the same time stay signed in.
- [ ] JavaScript in the page cannot read the session tokens.
- [ ] After sign-out, the previous refresh cookie creates no session.
- [ ] A return address outside Kaizen is refused.

## Out of scope

- Requiring a session to read or change data: KZ-E15-T07.

## Result

Cancelled on 2026-12-10 by the owner: Kaizen gets sign-in in the Next.js app first. Replaced by KZ-E17-T03.
