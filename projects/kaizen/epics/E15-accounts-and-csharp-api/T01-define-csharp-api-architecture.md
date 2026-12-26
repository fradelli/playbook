---
id: KZ-E15-T01
epic: KZ-E15
project: kaizen
repository: fradelli/nextjs-kaizen-app
depends_on: []
---

# Define the C# API architecture

## Objective

Record how the Kaizen web app uses its new C# API for authentication and how product modules move into that API later.

## Decisions

- 2026-12-25, owner: use the Suna C# API's technology and architecture as the baseline. Kaizen uses .NET 10 LTS, ASP.NET Core controllers, EF Core 10 with Npgsql and PostgreSQL, and a four-layer modular monolith.
- 2026-12-25, owner: the first sign-in release uses the C# API. Next.js consumes it from the beginning and continues to run the current product use cases during the transition.
- 2026-12-25, owner: signup is open using Google, magic link, or email and password after email verification, once the owner authorizes its activation. Each proof leads to one Kaizen account and one workspace.
- Kaizen uses one deployable API. The API starts with Auth. Nutrition, schedule, and workouts move in separate work under [KZ-E16](../E16-backend-migration/README.md).

## Inputs

- `fradelli/playbook: docs/decisions/suna-csharp-api.md` — approved Suna stack and deployment boundaries.
- `fradelli/dotnet-suna-api: docs/architecture.md`, `docs/persistence.md`, and `docs/authentication.md` — layer references, migration, HTTP contract, and concurrent refresh behavior.
- `docs/architecture/TARGET-ARCHITECTURE.md` and `docs/decisions/DATABASE-AND-ORM.md` — current Next.js data access and PostgreSQL ownership.
- `docs/decisions/GOOGLE-SIGN-IN-AND-HOSTING.md` — prior library choice, original session policy, server-side Google flow, owner binding, and release gates.
- `fradelli/playbook: projects/kaizen/epics/E17-google-sign-in-and-hosting/README.md` — approved VPS and domain decisions.
- `docs/decisions/PRIVACY-AND-OPERATIONS.md` and `docs/decisions/PUBLIC-SINGLE-WORKSPACE-MODE.md` — public-signup conditions, cookie policy, and ownership of existing data.
- [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect), [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), and [OWASP Forgot Password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) — implementation guidance.

## Deliverables

- `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` with the layer and schema boundaries, browser and server session contract, signup and linking policy, provider choices, and rollout gates.
- `docs/architecture/TARGET-ARCHITECTURE.md` updated with the C# Auth boundary and references to the current decisions.

## Subtasks

- [x] Define `Kaizen.Domain` for entities and rules, `Kaizen.Application` for use cases and ports, `Kaizen.Infrastructure` for EF Core, email and Google adapters, and `Kaizen.Api` for controllers, composition and OpenAPI. Follow Suna's dependency direction and direct controller-to-use-case calls.
- [x] Confirm the repository name `fradelli/dotnet-kaizen-api`. Define one EF Core context, migrations applied in a deployment step, generated OpenAPI, Problem Details with `code` and `requestId`, and xUnit, WebApplicationFactory and Testcontainers validation.
- [x] Assign C# ownership of authentication tables and Prisma ownership of current workspace and product tables. Define separate migration histories and least-privilege roles. Specify the stable account ID Next.js uses to bind the workspace without dual writes.
- [x] Document deployment on the approved VPS. Define the API proxy routes that operate before Next.js deploys, the web integration sequence, and the shared or separate PostgreSQL handoff. The owner confirms each environment's database location before provisioning.
- [x] Define a single server-side session contract for pages, Server Actions and Route Handlers, with API-owned revocation, browser-readable states without secrets, and host-only HttpOnly cookies. Review Kaizen's 30-day idle and 90-day absolute proposal against the Suna refresh pattern. Record expiry, rotation, concurrent refresh behavior, CSRF, and what an unavailable API means for protected requests.
- [x] Keep the Google authorization-code redirect on the server. Define verified-email normalization, Google identity by provider subject, account linking with fresh proof of the existing account, and conflict handling for mismatched identities and changed email addresses.
- [ ] Define separate magic-link, password-setup and reset proof purposes. Record link lifetime and throttling, password policy and approved adaptive hasher, change/reset session revocation, and safe defaults. Use OWASP guidance to select and benchmark the parameters before implementation.
- [x] Keep the public-signup switch distinct from sign-in for existing accounts. Record provider and origin setup, privacy policy, deletion, export, and abuse-control evidence required before production signup opens.
- [x] Run a read-only inventory for any existing account or session state before cutover. Record how stable account and workspace IDs are preserved if a deployment already has accounts. Legacy workspace ownership requires an explicit owner binding.

## Validation

- Walk through first signup by each method, linking two methods, an identity conflict, two simultaneous signups, password reset, cross-account access, owner workspace binding, and an unavailable auth API.
- Verify the proposed architecture against the Suna reference and check each changed Kaizen decision for an explicit replacement or retained requirement.
- Run the Kaizen documentation checks.

## Acceptance criteria

- [x] The approved decision identifies the four projects, their dependencies, the Auth module, and one migration and writer owner for each schema and current data boundary.
- [x] The session contract works for browser navigation and server-side code, and revoked or unverifiable sessions cannot reach workspace data.
- [x] The rules define verification, linking, account creation and failure behavior for all three methods and retain the privacy and abuse gates for public production signup.
- [x] The owner binding preserves existing data, and account identity can support later modules without moving product data in this epic.
- [x] The VPS deployment plan separates direct API checks from web integration and assigns database provisioning and schema migrations to their owning tasks.

## Result

- Delivered `docs/decisions/CSHARP-API-AND-AUTHENTICATION.md` and the C# Auth boundary in `docs/architecture/TARGET-ARCHITECTURE.md` (Kaizen PR #149, `ecbb632`). The owner approved the decision on 2026-12-26.
- The seven CI jobs passed on the merged head `dd973c7`. The twelve scenarios of the decision were walked through on paper. No independent review ran.
- Playbook PR #175 (`c52731a`) aligned the tasks that still described refresh tokens or signing keys.
- The inventory found no account or session table, no sign-in route, and no GitHub deployment. No database was opened; KZ-E17-T04 repeats the check on the target database.
- Open: the password hasher parameters are chosen but not measured. KZ-E15-T10 measures them on the VPS, so that subtask stays unchecked.
