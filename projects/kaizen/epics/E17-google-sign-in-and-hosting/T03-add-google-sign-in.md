---
id: KZ-E17-T03
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E17-T01]
external: [Owner creates the local Google OAuth client]
---

# Add Google sign-in to the web app

## Objective

Let anyone with a Google account sign in, stay signed in, and sign out of the Kaizen web app.

## Inputs

- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — library, sessions, cookies, and abuse limits from KZ-E17-T01.
- `prisma/schema.prisma` and `prisma/migrations/` — where the account and session tables go.
- `fradelli/nextjs-suna-app: src/features/auth/sign-in/` — sign-in screens to use as reference.
- `fradelli/nextjs-suna-app: src/lib/routes/safe-return-to.ts` — safe return address.
- `src/lib/security/request-origin.ts` — origin check.
- `src/lib/env/server.ts` and `.env.example` — server variables.
- `src/app/layout.tsx` and `src/components/shared/app-shell/app-shell.tsx` — where the account entry appears.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- The person chooses Google and returns to the page they wanted.
- A first sign-in creates the account.
- The person signs out of this device.
- A failed or cancelled Google sign-in shows a message and a way to try again.

## Deliverables

- The account and session tables, with their migration.
- The sign-in page and the account entry, in Portuguese and English.
- A server-only session reader.
- The Google variables in `.env.example`, with no value.
- `docs/operations/GOOGLE-OAUTH.md` with the redirect addresses for each environment.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Add the library chosen in KZ-E17-T01 and its tables.
- [ ] Check the issuer, audience, expiration, and verified email of the Google identity.
- [ ] Create the account on the first sign-in.
- [ ] Apply the abuse limits of KZ-E17-T01.
- [ ] Build the sign-in page, the account entry, and sign-out.
- [ ] Accept only return addresses inside Kaizen.
- [ ] Document the Google client setup for local, preview, and production.

## Validation

- Tests cover a missing, expired, and altered session, an unverified Google email, and an external return address.
- A local browser test signs in with Google, reloads, opens a second tab, and signs out.
- Browser storage holds no session token.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] A person with a Google account signs in and returns to the page they wanted.
- [ ] A Google account without a verified email gets no session.
- [ ] JavaScript in the page cannot read the session token.
- [ ] After sign-out, the previous session cookie opens no session.
- [ ] A return address outside Kaizen is refused.

## Out of scope

- Workspaces owned by accounts: KZ-E17-T04.
- Requiring a session to read or change data: KZ-E17-T05.
- The preview and production Google clients, which KZ-E08-T01 and KZ-E08-T03 configure.

## Result

Not started.
