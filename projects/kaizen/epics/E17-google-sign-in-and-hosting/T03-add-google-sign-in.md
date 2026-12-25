---
id: KZ-E17-T03
epic: KZ-E17
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: [KZ-E15-T11, KZ-E17-T01]
external: [Owner creates the local Google OAuth client]
---

# Connect the web app to Kaizen API authentication

## Objective

Let people sign up and sign in with Google, magic link, or email and password through the C# API.

## Inputs

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` — approved C# session boundary, signup policy, and origins from KZ-E15-T01.
- `fradelli/dotnet-kaizen-api: openapi/kaizen-api.json` — Auth contract from KZ-E15-T03, KZ-E15-T04, KZ-E15-T10, and KZ-E15-T11.
- `fradelli/nextjs-suna-app: src/features/auth/sign-in/` — sign-in screens to use as reference.
- `fradelli/nextjs-suna-app: src/lib/routes/safe-return-to.ts` — safe return address.
- `src/lib/security/request-origin.ts` — origin check.
- `src/lib/env/server.ts` and `.env.example` — server variables.
- `src/app/layout.tsx` and `src/components/shared/app-shell/app-shell.tsx` — where the account entry appears.
- `messages/en.json` and `messages/pt-BR.json` — message catalogs.

## Expected behavior

- The person chooses Google, receives a magic link, or submits a password. Each method uses the same server-side session reader and internal return-path policy.
- The UI handles signup availability, pending email confirmation, expired or used links, existing-account linking, recovery, and provider cancellation in English and Brazilian Portuguese.
- A signed-in person can change a password and sign out. Unavailable, expired, or revoked sessions block protected requests and offer a way back to sign-in.

## Deliverables

- The generated API client, server-only session adapter, and same-origin auth routes or forwarding defined by the decision.
- Google, magic-link and password forms, callbacks, setup, change, recovery, account entry, and sign-out in both locales.
- `.env.example` with configuration keys and `docs/operations/GOOGLE-OAUTH.md` with the redirect addresses and credential owners for each environment.
- Integration fixtures and browser scenarios for the three methods and the signup and password switches.
- A `CHANGELOG.md` entry.

## Subtasks

- [ ] Generate the client from the C# contract and validate drift in CI. Keep account creation and session verification in the C# API.
- [ ] Implement the server-only reader for pages, Server Actions, and Route Handlers. Preserve the API's cookie and origin checks. Accept only internal return paths.
- [ ] Use an OIDC redirect for Google. Use purpose-bound email callbacks with no referrer, no shared cache, and no analytics or third-party scripts on the callback.
- [ ] Build localized credential forms with labels, password-manager autocomplete, visible pending and retry states, and neutral errors. Keep callbacks and credentials out of persistent browser storage and offline write queues.
- [ ] Wire sign-out and reset to clear local session data. Coordinate cache, draft, and queue handling with KZ-E17-T06.
- [ ] Document local, preview, and production callback setup and test feature-off and provider-unavailable behavior.

## Validation

- Integration tests cover missing, expired, and revoked sessions, unsafe return paths, invalid links, neutral errors, and deterministic Google cancellation.
- Browser checks with the local API and test inbox cover signup through each method, credential recovery, reload, a second tab, sign-out, mobile controls, and offline retries. KZ-E08-T02 runs the real preview cases.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:integration`, and `pnpm build` pass.

## Acceptance criteria

- [ ] All three methods lead to the same session and safe destination for the same linked account.
- [ ] An unverified signup cannot open a session and the interface supports a fresh verification or recovery request.
- [ ] JavaScript cannot read session cookies, and the server rejects missing, expired, and revoked sessions.
- [ ] After sign-out, the previous session cookie opens no session.
- [ ] A return address outside Kaizen is refused.

## Out of scope

- Workspaces owned by accounts: KZ-E17-T04.
- Requiring a session to read or change data: KZ-E17-T05.
- The preview and production Google clients, which KZ-E08-T01 and KZ-E08-T03 configure.

## Result

Not started.
