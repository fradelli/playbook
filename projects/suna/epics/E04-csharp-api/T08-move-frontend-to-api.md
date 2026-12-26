---
id: SU-E04-T08
epic: SU-E04
project: suna
repository: fradelli/nextjs-suna-app
depends_on: [SU-E00-T01, SU-E04-T04, SU-E04-T05, SU-E04-T07, SU-E04-T10, SU-E16-T04]
---

# Move the frontend to the C# API

## Objective

The Suna frontend uses only the C# API.

## Inputs

- `fradelli/dotnet-suna-api: openapi/suna-api.json` — the new contract, delivered by the SU-E04 tasks.
- `orval.config.ts` — the contract source.
- `src/lib/api/runtime/` — request, error, and session code.
- `src/features/auth/` — sign-in, One Tap, and protected routes. SU-E16-T04 leaves the API calls in its `data` layer.
- `.github/workflows/ci-pr.yml` — the Contract job, which reads the NestJS repository at the branch name of the frontend.
- `e2e/auth-happy-path.spec.ts` — the current end-to-end sign-in.
- `fradelli/playbook: docs/decisions/api-contract-governance.md` — error contract and drift check.

## Deliverables

- `orval.config.ts` reading `../dotnet-suna-api/openapi/suna-api.json`, then the file on `develop` of the new repository.
- The regenerated client, and a runtime that reads Problem Details.
- The Contract job of CI reading the new repository at `develop`.
- `.env.example` and `README.md` with the new API.

## Subtasks

- [ ] Change the contract source and regenerate the client.
- [ ] Adapt the error and session runtime.
- [ ] Point the Contract job to the new repository.
- [ ] Run the end-to-end tests against the preview API.
- [ ] Compare the account and contexts reached by Google and magic link for one invited test address. Exercise cookie renewal after reload and sign-out with the preview web and API origins.

## Validation

- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- `npm run test:e2e` passes against the C# API.
- `git grep nestjs-suna-api` finds only history documents.

## Acceptance criteria

- [ ] Magic link, Google, renewal, sign-out, and profile requests reach the C# API.
- [ ] Google and magic link reach the same account, and both sessions survive reload and end on sign-out.
- [ ] CI fails when the client differs from the contract.
- [ ] No current file points to the NestJS API.

## Rollback

- Revert the pull request while the NestJS preview is still online.

## Result

Not started.
