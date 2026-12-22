---
id: SU-E04-T08
epic: SU-E04
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01, SU-E04-T04, SU-E04-T05, SU-E04-T07]
---

# Move the frontend to the C# API

## Objective

The Suna frontend uses only the C# API.

## Inputs

- `fradelli/dotnet-suna-api: openapi/suna-api.json` — the new contract, delivered by the SU-E04 tasks.
- `orval.config.ts` — the contract source.
- `src/lib/api/runtime/` — request, error, and session code.
- `src/features/auth/` — sign-in, One Tap, and protected routes.
- `e2e/auth-happy-path.spec.ts` — the current end-to-end sign-in.
- `fradelli/playbook: docs/decisions/api-contract-governance.md` — error contract and drift check.

## Deliverables

- `orval.config.ts` reading `../dotnet-suna-api/openapi/suna-api.json`, then the file on `develop` of the new repository.
- The regenerated client, and a runtime that reads Problem Details.
- A CI step that fails when the generated client is out of date.
- `.env.example` and `README.md` with the new API.

## Subtasks

- [ ] Change the contract source and regenerate the client.
- [ ] Adapt the error and session runtime.
- [ ] Add the drift check to CI.
- [ ] Run the end-to-end tests against the preview API.

## Validation

- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- `npm run test:e2e` passes against the C# API.
- `git grep nestjs-suna-api` finds only history documents.

## Acceptance criteria

- [ ] Magic link, Google, renewal, sign-out, and profile requests reach the C# API.
- [ ] CI fails when the client differs from the contract.
- [ ] No current file points to the NestJS API.

## Rollback

- Revert the pull request while the NestJS preview is still online.

## Result

Not started.
