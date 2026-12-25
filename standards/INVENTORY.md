# Rule inventory

Classifies each section of the Kaizen rule documents, and of the shared engineering documents already in the playbook, before any rule moves. PB-E02-T02 and PB-E02-T03 write the rules at their targets.

The maintainer approved every class and target, the layout, and the conflict decisions below on 2026-11-29. The text of each rule is reviewed in the pull request that writes it. Until then, each source stays in force.

## Sources

| Code | Document | Read at |
| --- | --- | --- |
| TA | `fradelli/nextjs-kaizen-app: docs/architecture/TARGET-ARCHITECTURE.md` | `1ff0949` |
| SG | `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md` | `1ff0949` |
| DS | `fradelli/nextjs-kaizen-app: docs/DOCUMENTATION-STANDARD.md` | `1ff0949` |
| PR | `fradelli/nextjs-kaizen-app: docs/delivery/PULL-REQUEST-STANDARD.md` | `1ff0949` |
| AG | `fradelli/nextjs-kaizen-app: AGENTS.md` | `1ff0949` |
| CL | `fradelli/nextjs-kaizen-app: CLAUDE.md` | `1ff0949` |
| CS | `docs/engineering/code-semantics.md` | `55d51df` |
| AC | `docs/decisions/api-contract-governance.md` | `55d51df` |

`AGENTS.md` has no rules since KZ-E00-T17; its global rules are in `CLAUDE.md`, which is why CL is listed. Facts about Suna come from `fradelli/nextjs-suna-app` at `b62bc74` and `fradelli/nestjs-suna-api` at `d2e69d1`.

## Classes

| Class | Applies to |
| --- | --- |
| general | Every project |
| frontend | Every project with a React interface |
| backend | Server code and databases, inside Next.js or in a separate API |
| profile | One stack profile only |
| project-only | One product; the rule stays in that repository |

A section that mixes classes has one row per part. A project-only target names the place where the rule stays.

## Target architecture

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| TA-01 | `Arquitetura alvo do Kaizen` | Header and reading route | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-02 | `Status` | Date, decision, and task | project-only | Kaizen `TARGET-ARCHITECTURE.md` | History |
| TA-03 | `Drivers` | Goals of the personal MVP | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-04 | `Stack escolhida` | Exact pinned versions; no `latest`, beta, or release candidate; lockfile required | general | `standards/general/dependencies.md` | C-01 |
| TA-05 | `Stack escolhida` | Node.js 24, TypeScript strict, Zod at the input boundary, PostgreSQL, Prisma 7, Vitest | profile | `standards/profiles/next-fullstack.md` and `standards/profiles/next-plus-api.md` | Suna has Node.js 24, Zod, and Vitest in both repositories, and PostgreSQL with Prisma 7 in the API; pnpm differs (C-02) |
| TA-06 | `Stack escolhida` | Next.js on the Node.js runtime of Vercel, Neon | profile | `standards/profiles/next-fullstack.md` | Playwright is listed here, but Kaizen does not install it at `1ff0949` |
| TA-07 | `Forma do sistema` | One full-stack application; the browser never reaches the database; no HTTP request to its own routes | profile | `standards/profiles/next-fullstack.md` | C-03 |
| TA-08 | `Estrutura de diretórios alvo` | Folder tree of the application | profile | `standards/profiles/next-fullstack.md` | C-04 |
| TA-09 | `Estrutura de diretórios alvo` | No empty folder, global barrel, or layer without a consumer | general | `standards/general/code-semantics.md` | — |
| TA-10 | `Semântica e legibilidade do código` | Names, cohesion, named external formats, tests that describe behavior, comments, semantic review | general | `standards/general/code-semantics.md` | Merge with CS; overlap in C-05 |
| TA-11 | `Semântica e legibilidade do código` | Layer imports checked by `pnpm structure:check` | project-only | Kaizen `TARGET-ARCHITECTURE.md` | The rule behind it is TA-19 |
| TA-12 | `Boundaries` | Heading of the layer sections | general | `standards/general/layered-architecture.md` | — |
| TA-13 | `Domínio` | Pure types and rules; no React, Next.js, Prisma, Zod, `process.env`, or network | general | `standards/general/layered-architecture.md` | Add NestJS to the forbidden imports |
| TA-14 | `Domínio` | List of diet and training rules | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-15 | `Aplicação` | Use cases depend on the domain and on small interfaces; no component or generated Prisma model | general | `standards/general/layered-architecture.md` | The use case list stays in Kaizen |
| TA-16 | `Dados` | Implements the ports; Prisma types do not reach the interface or the domain; infrastructure errors are sanitized | backend | `standards/backend/persistence.md` | C-04 |
| TA-17 | `Dados` | Workspace filter, JSON import, version activation | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-18 | `UI` | Server Components load DTOs through use cases; Client Components only for local interaction, with serializable DTOs | profile | `standards/profiles/next-fullstack.md` | C-06 |
| TA-19 | `Dependências permitidas` | Dependency direction between layers; a reverse import fails the check | general | `standards/general/layered-architecture.md` | C-04 |
| TA-20 | `UI` | Tokens, typography, focus, motion, and primitives come from `@fradelli/ui`; the product keeps shell, pages, texts, and domain color mapping | frontend | `standards/frontend/design-system.md` | — |
| TA-21 | `Organização dos componentes React` | One folder per component, auxiliary files, hooks, private children, no empty file, explicit imports | frontend | `standards/frontend/react-components.md` | — |
| TA-22 | `Organização dos componentes React` | Thin `src/app`; shared blocks in `src/components/shared`; business blocks in `src/features/<feature>` | frontend | `standards/frontend/react-components.md` | Suna has the same three folders and also `src/components/ui` |
| TA-23 | `Organização dos componentes React` | Smallest possible `"use client"` leaf; client modules import no server code or secret | frontend | `standards/frontend/next-app-router.md` | — |
| TA-24 | `Organização dos componentes React` | `server-only` data code; Server Actions in their own modules | profile | `standards/profiles/next-fullstack.md` | C-03 |
| TA-25 | `Next.js` | Heading of the Next.js sections | frontend | `standards/frontend/next-app-router.md` | — |
| TA-26 | `Server Components` | Default for pages and first reads; secrets and Prisma objects are never serialized to the client | frontend | `standards/frontend/next-app-router.md` | — |
| TA-27 | `Server Components` | Reads through the application layer; cache by plan version; no public cache for mutable data | profile | `standards/profiles/next-fullstack.md` | C-06 |
| TA-28 | `Client Components` | Smallest boundary; keep the draft while a mutation runs or fails; no optimistic confirmation of persistence | frontend | `standards/frontend/next-app-router.md` | — |
| TA-29 | `Client Components` | No fetch to an internal Route Handler when a Server Action is enough | profile | `standards/profiles/next-fullstack.md` | C-03 |
| TA-30 | `Server Actions` | Nine-step order of a mutation; a Server Action is a public endpoint | profile | `standards/profiles/next-fullstack.md` | C-03; the server-side checks repeat in TA-46 |
| TA-31 | `Route Handlers` | Only with a real HTTP consumer; no internal REST, OpenAPI, or BFF | profile | `standards/profiles/next-fullstack.md` | C-03, C-16 |
| TA-32 | `Rotas do P0` | Product routes and date parameters | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-33 | `Definições importadas` | Provenance of imported plans | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-34 | `Metadados de execução de treino` | Exercise execution metadata | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-35 | `Modelo conceitual` | Heading of the model sections | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-36 | `Plataforma mínima` | Workspace, import batch, and activation | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-37 | `Treino` | Training entities | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-38 | `Alimentação` | Nutrition entities | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-39 | `Regras relacionais obrigatórias` | UUID keys, explicit uniqueness, integer `revision`, no cascade into history, UTC timestamps, `date` for civil dates, SQL constraints in the migration | backend | `standards/backend/database.md` | Suna also uses UUID keys in `auth.prisma` |
| TA-40 | `Regras relacionais obrigatórias` | Plan, import, load, and nutrition constraints; `America/Sao_Paulo` for display | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-41 | `Fluxos` | Heading of the flow sections | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-42 | `Importação` | Idempotent JSON import | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-43 | `Leitura operacional` | Request, use case, repository, minimal DTO, Server Component | profile | `standards/profiles/next-fullstack.md` | The fixed workspace stays in Kaizen |
| TA-44 | `Mutação` | Form, Server Action, validation, command with the expected revision, transaction, typed result | profile | `standards/profiles/next-fullstack.md` | C-07 |
| TA-45 | `Transações e concorrência` | Atomic use case, expected revision, conflict on zero rows, typed known errors, request ID for unexpected ones, retry only when idempotent | backend | `standards/backend/transactions.md` | C-07; the training and nutrition items stay in Kaizen |
| TA-46 | `Segurança` | Secrets validated at boot, origin and input validation, ownership resolved on the server, security headers, logs without payload or secret, separate runtime and migration roles, TLS | backend | `standards/backend/security.md` | C-08 |
| TA-47 | `Segurança` | Public single workspace without authentication | project-only | Kaizen `TARGET-ARCHITECTURE.md` | C-08 |
| TA-48 | `Organização do Prisma e configuração de banco` | Schema by domain in `prisma/models/`, thin `prisma.config.ts`, typed environment, lazy Client with a bounded pool, pooled runtime and direct migration URLs, generated Client not committed or edited | backend | `standards/backend/prisma.md` | C-09 |
| TA-49 | `Organização do Prisma e configuração de banco` | ESM and the Next.js Node.js runtime; no NestJS or CommonJS convention | profile | `standards/profiles/next-fullstack.md` | The Suna API is NestJS |
| TA-50 | `Migrations` | Heading of the migration sections | backend | `standards/backend/migrations.md` | — |
| TA-51 | `Desenvolvimento` | Migration against a local disposable database, reviewed SQL, schema and migration in one commit, validation from scratch | backend | `standards/backend/migrations.md` | The `pnpm` command stays in Kaizen |
| TA-52 | `CI, staging e produção` | `migrate deploy` in a single job, no `db push` or reset, expand and contract, applied migrations never edited, fix forward | backend | `standards/backend/migrations.md` | Environment names: C-10 |
| TA-53 | `Estratégia de testes` | Test level for each layer; a real PostgreSQL for relational tests; a bug gets a test at the lowest level that reproduces it | general | `standards/general/testing.md` | — |
| TA-54 | `Estratégia de testes` | Data document validators and the diet and training journeys | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-55 | `Casos obrigatórios` | Required product cases | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-56 | `Observabilidade e falhas` | Request ID, sanitized health check, error categories, no personal data in metric labels, separate backup and deploy evidence | backend | `standards/backend/observability.md` | C-07 |
| TA-57 | `Incrementos` | Order of the epics | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-58 | `Incrementos` | No abstraction for a future phase without a consumer | general | `standards/general/engineering-principles.md` | Same rule as CL-07 |
| TA-59 | `Alternativas rejeitadas no P0` | Kaizen decisions against NestJS, REST, monorepo, SQLite, Redux, and TanStack Query | project-only | Kaizen `TARGET-ARCHITECTURE.md` | C-03, C-06: Suna uses NestJS and TanStack Query |
| TA-60 | `Fontes oficiais` | Links | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |
| TA-61 | `Critério de conclusão` | Completion of the architecture decision | project-only | Kaizen `TARGET-ARCHITECTURE.md` | — |

## Style guide

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| SG-01 | `Guia de estilo para o @fradelli/ui` | Components and tokens belong to the design system, behavior to the screens; consume an exact published version | frontend | `standards/frontend/design-system.md` | C-01 |
| SG-02 | `Origem e distribuição` | Look in the `@fradelli/ui` catalog first; a missing component is added there and published | frontend | `standards/frontend/design-system.md` | Rebuilding the package itself belongs to `fradelli/design-system` |
| SG-03 | `Tipografia, ícones e densidade` | IBM Plex Sans, Figtree, Lucide, type scale, icon-only controls with accessible names | frontend | `standards/frontend/style-guide.md` | C-11 |
| SG-04 | `Tipografia, ícones e densidade` | Tones of the local preview | project-only | Kaizen `guia-de-estilo.md` | — |
| SG-05 | `Tema escuro e cores semânticas` | Dark surfaces, contrast of each pair, darker border and lighter focus of the same family | frontend | `standards/frontend/style-guide.md` | Surface values: C-12 |
| SG-06 | `Tema escuro e cores semânticas` | Color of each Kaizen intention | project-only | Kaizen `guia-de-estilo.md` | — |
| SG-07 | `Estados e composição` | Recipe styles, focus, accessible state, dialogs that return the focus, fields that group label and error | frontend | `standards/frontend/style-guide.md` | — |
| SG-08 | `Estados e composição` | Schedule cards and the warm-up collapsible | project-only | Kaizen `guia-de-estilo.md` | — |
| SG-09 | `Barra persistente de execução — decisão de 13/11/2026` | Workout bar | project-only | Kaizen `guia-de-estilo.md` | — |
| SG-10 | `Barra persistente de execução — decisão de 13/11/2026` | Motion stops with reduced motion; no interactive element inside another | frontend | `standards/frontend/style-guide.md` | — |
| SG-11 | `Ajustes aprovados do executor — 13/11/2026` | Workout executor layout | project-only | Kaizen `guia-de-estilo.md` | — |
| SG-12 | `Revisão antes de publicar` | Check theme, states, keyboard, focus return, long names, zoom, and touch | frontend | `standards/frontend/style-guide.md` | Publishing the package belongs to `fradelli/design-system` |

## Documentation standard

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| DS-01 | `Padrão da documentação` | Title | project-only | Kaizen `DOCUMENTATION-STANDARD.md` | — |
| DS-02 | `Fontes e identidade` | Status only in the playbook, stable IDs, rules and decisions in their own places, a folder name proves nothing, an old test report proves nothing about today | general | `standards/general/documentation.md` | — |
| DS-03 | `Tipos e destino` | Document types, folder, and minimum content | general | `standards/general/documentation.md` | C-13; `data/` migration types stay in Kaizen |
| DS-04 | `Cabeçalho comum` | Type, area, and related tasks; no invented owner, date, or approval | general | `standards/general/documentation.md` | C-13; Portuguese field values: C-14 |
| DS-05 | `Estado atual e histórico` | Current state apart from history; a partial report closes no task; historical documents keep their body | general | `standards/general/documentation.md` | Overlaps `standards/general/writing.md`, "Documents" |
| DS-06 | `Pastas, arquivos e links` | English lowercase folders, relative links, fix every link on a move, no personal path or private content | general | `standards/general/documentation.md` | — |
| DS-07 | `Manutenção e verificação` | Catalog and indexes copy no status count | general | `standards/general/documentation.md` | — |
| DS-08 | `Manutenção e verificação` | `pnpm docs:check` and the preservation command | project-only | Kaizen `DOCUMENTATION-STANDARD.md` | — |

## Pull request standard

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| PR-01 | `Pull request standard` | Points to the playbook standard | project-only | Kaizen `PULL-REQUEST-STANDARD.md` | — |
| PR-02 | `Task IDs` | `KZ-` IDs checked in CI | project-only | Kaizen `PULL-REQUEST-STANDARD.md` | — |
| PR-03 | `Task IDs` | The body declares the main task under `Notes` | general | `standards/general/pull-requests.md` | Already there, without the exact line format |
| PR-04 | `Direction and merge` | Base, head, and method of each merge | general | `standards/general/branches-and-releases.md` | C-10 |
| PR-05 | `Promotions` | Source commit, merge method, environment, evidence, and rollback in the body | general | `standards/general/branches-and-releases.md` | C-10; not in the standard yet |
| PR-06 | `Validation commands` | Kaizen commands | project-only | Kaizen `PULL-REQUEST-STANDARD.md` | — |

## Agent instructions

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| AG-01 | `Agent instructions` | Points to `CLAUDE.md` | general | `standards/general/playbook-integration.md` | Already there |
| CL-01 | `Kaizen rules` | Purpose of the file | project-only | Kaizen `CLAUDE.md` | — |
| CL-02 | `Playbook` | Copied integration section | general | `standards/general/playbook-integration.md` | Already there |
| CL-03 | `Context route` | Nested instructions, indexes, no recursive reading, history only when needed | general | `standards/general/agent-context.md` | The paths stay in Kaizen |
| CL-04 | `General rules` | English | general | playbook `CLAUDE.md`, "Language" | Already there |
| CL-05 | `General rules` | Separate facts, decisions, proposals, and unknowns | general | `standards/general/writing.md` | Already there |
| CL-06 | `General rules` | Public repository; preserve local changes, IDs, and history; a destructive change needs a migration and rollback | general | `standards/general/engineering-principles.md` | Public content is partly in the playbook `CLAUDE.md` |
| CL-07 | `General rules` | No abstraction, dependency, endpoint, or service without a consumer | general | `standards/general/engineering-principles.md` | — |
| CL-08 | `General rules` | No diagnosis or unvalidated nutrition content | project-only | Kaizen `CLAUDE.md` | — |
| CL-09 | `Product and architecture` | Full-stack, public access, dates, Server Actions | project-only | Kaizen `CLAUDE.md` | Summary of TA; the profile holds the rules |
| CL-10 | `Reading by change type` | Sections to read for each change | project-only | Kaizen `CLAUDE.md` | Points to the standards after the migration |
| CL-11 | `Git and validation` | Never recreate a branch; `git diff --check`; check for secrets; validation by change type | general | `standards/general/pull-requests.md` | — |
| CL-12 | `Git and validation` | Base branch, commands, and changelog of Kaizen | project-only | Kaizen `CLAUDE.md` | C-10; changelog: C-15 |
| CL-13 | `Agent and local skills` | Claude Code is the only agent; a skill on disk is no proof that it loaded; local settings are not versioned | general | `standards/general/agent-context.md` | — |

## Code semantics

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| CS-01 | `Sandicts Code Semantics` | A name predicts operation, scope, and effects | general | `standards/general/code-semantics.md` | Title still says Sandicts |
| CS-02 | `Commands and queries` | Names by action and target; reveal creation, revocation, and filters | general | `standards/general/code-semantics.md` | Replace the Suna examples with neutral ones |
| CS-03 | `UI and reusable helpers` | `handle...` near the event only; simulated operations keep the name; generic helpers may stay generic | general | `standards/general/code-semantics.md` | C-05 |
| CS-04 | `Files and directories` | Responsibility names; cohesive helpers; never rename generated files | general | `standards/general/code-semantics.md` | C-05 |
| CS-05 | `Current vocabulary and integration boundaries` | Suna identity and sport vocabulary | project-only | Suna repository chosen in PB-E00-T03 | Blocked until that decision |
| CS-06 | `Review before finishing an implementation` | Semantic review checklist | general | `standards/general/code-semantics.md` | Merge with the review of TA-10 |

## API contract governance

| Row | Section | Rule | Class | Target | Notes |
| --- | --- | --- | --- | --- | --- |
| AC-01 | `API Contract Governance` | Title and metadata | profile | `standards/profiles/next-plus-api.md` | Links name former Sandicts repositories |
| AC-02 | `Decision` | The backend and its OpenAPI document are the source; the frontend consumes the Orval client | profile | `standards/profiles/next-plus-api.md` | C-03 |
| AC-03 | `Ownership` | What backend, frontend, and shared documents own | profile | `standards/profiles/next-plus-api.md` | C-03 |
| AC-04 | `Public Error Contract` | Stable error envelope; branch on `statusCode` and `code` | profile | `standards/profiles/next-plus-api.md` | C-07 |
| AC-05 | `Public Error Contract` | No token, cookie, stack trace, or internal detail in an error | backend | `standards/backend/security.md` | Same rule as TA-46 |
| AC-06 | `Compatibility Classification` | Heading of the compatibility sections | profile | `standards/profiles/next-plus-api.md` | — |
| AC-07 | `Compatible` | Compatible changes | profile | `standards/profiles/next-plus-api.md` | — |
| AC-08 | `Coordinated` | Changes that need both repositories | profile | `standards/profiles/next-plus-api.md` | Names Jira, which is no longer used |
| AC-09 | `Breaking` | Breaking changes and their migration | profile | `standards/profiles/next-plus-api.md` | — |
| AC-10 | `Deprecation` | Steps before removing a contract | profile | `standards/profiles/next-plus-api.md` | — |
| AC-11 | `Delivery Workflow` | Order of a change across repositories | profile | `standards/profiles/next-plus-api.md` | — |
| AC-12 | `Success Responses` | Success statuses; no universal envelope | profile | `standards/profiles/next-plus-api.md` | — |
| AC-13 | `Drift Prevention` | Generated artifacts checked in CI and never edited | profile | `standards/profiles/next-plus-api.md` | C-09 |

## Conflicts

| ID | Subject | Kaizen | Suna or another source | Decision of 2026-11-29 |
| --- | --- | --- | --- | --- |
| C-01 | Exact published versions | TA and SG ask for them, but `@fradelli/ui` is a local tarball at `1ff0949` | `@fradelli/ui` `0.5.0`; `package.json` has ranges such as `^5.101.0` | Exact versions in every `package.json`, with a lockfile. DS-E04-T03 and KZ-E10-T10 remove the Kaizen exception; Suna adapts when it resumes |
| C-02 | Package manager | pnpm | npm in both repositories | Let each project choose; the rule is one manager, pinned, with a lockfile |
| C-03 | Server boundary | Server Actions; no internal REST or OpenAPI | Separate NestJS API, OpenAPI, and Orval; no `use server` file | Profile rules; no general rule |
| C-04 | Layer and folder names | `domain`, `application`, `data`, `ui` by feature | API: `domain`, `application`, `infrastructure`, `presentation` by module | One general rule for the direction of dependencies; each profile keeps its folder names, and no code is renamed |
| C-05 | Code names | `handle` and `process` are avoided when they hide the purpose; `*.utils.ts` imports no React | `handle...` is accepted near the event; `.helpers.ts` is accepted too | Merge into one rule: accepted near the event, avoided elsewhere; `.utils.ts` for pure functions |
| C-06 | Remote data on the client | Server Components; TanStack Query rejected | TanStack Query | Profile rule |
| C-07 | Error contract | Typed action result, error category, and request ID | HTTP envelope with `code` and `requestId` | General: stable code and request ID; the form is a profile rule |
| C-08 | Authentication | None, by decision, with a fixed workspace | Accounts, sessions, and Google sign-in | Server-side ownership is shared; authentication is project-only |
| C-09 | Generated code | Prisma Client is not committed | Orval output and the OpenAPI artifact are committed | One rule: commit generated code only when it is a contract between repositories; never edit it |
| C-10 | Branches and promotion | `developer`, `staging`, `master` | Both Suna repositories run CI on `developer` and `staging` | `standards/general/branches-and-releases.md` applies; KZ-E00-T23 covers Kaizen, and SU-E00-T09 covers the Suna frontend |
| C-11 | Icons | Lucide | `@phosphor-icons/react` | Lucide, as the design system asks; SU-E02-T01 covers Suna |
| C-12 | Background surface | About `#191919` in the guide | Design system token `--fd-color-background` is `#0b0b0c` at `v0.7.0` | Tokens win; remove values from the guide |
| C-13 | Documentation folders and header | Folder by type and a three-field header | `docs/ai` and `docs/frontend`; front matter in the shared documents | The Kaizen form for every project: folder by type and the three-field header. Suna adapts when it resumes; historical documents are not rewritten |
| C-14 | Language | TA, SG, and most of DS are in Portuguese | Playbook rule: English | Written in English at the target; KZ-E00-T18 covers Kaizen |
| C-15 | Changelog | A record when a task finishes | `standards/general/branches-and-releases.md`: four sections, dated on release | The standard wins; KZ-E00-T23 covers Kaizen |
| C-16 | Internal HTTP | TA-31 forbids internal REST, but `src/app/workout/calendar-day/route.ts` returns JSON for a date at `1ff0949` | The API is the only HTTP source | The rule allows an internal route that only reads, for navigation on the client. Writes stay in Server Actions, and the Kaizen code does not change |

`standards/general/dependency-security-remediation.md` has no Kaizen counterpart among these sources, so there is nothing to compare. `standards/general/pull-requests.md` differs from the Kaizen page only in PR-03 to PR-05.

## Layout

The planned `general/`, `frontend/`, `backend/`, and `profiles/` folders fit every row, with three changes approved on 2026-11-29:

- NestJS and API contract rules go to `profiles/next-plus-api.md`, not to `backend/`, because only that stack has a separate API.
- `backend/` holds persistence, database, Prisma, migrations, transactions, security, and observability, which Kaizen needs inside Next.js.
- `general/` also holds layered architecture, testing, dependencies, engineering principles, documentation, and agent context.

## Not covered

- No NestJS rule appears in the sources. The architecture documents of `fradelli/nestjs-suna-api` are outside the inputs of PB-E02-T01, so PB-E02-T02 reads them as its own inputs for `next-plus-api.md`.
- Suna's own frontend rules were not classified. They were read only for the facts in the conflicts.
