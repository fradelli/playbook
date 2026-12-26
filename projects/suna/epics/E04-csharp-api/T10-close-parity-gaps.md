---
id: SU-E04-T10
epic: SU-E04
project: suna
repository: fradelli/dotnet-suna-api
depends_on: [SU-E04-T04, SU-E04-T05]
---

# Close the parity gaps of the C# API

## Objective

The C# API has the error contract and the safeguards that the frontend needs before it moves from the NestJS API.

## Context

- A comparison of the 13 operations on 2026-12-26 found every operation in C#, and these differences that no decision explains.
- `docs/decisions/api-contract-governance.md` in the playbook asks for `issues` in validation errors and for exact error codes in the contract. The API sent `errors` with C# names, and one `default` error without codes.

## Decisions

- 2026-12-26, owner: plan and fix the gaps now, before SU-E04-T08 generates the client from this contract.

## Inputs

- `src/Suna.Api/Errors/`, `src/Suna.Api/Json/JsonSetup.cs`, and `src/Suna.Api/OpenApi/OpenApiSetup.cs` — the error body and the contract.
- `src/Suna.Application/Auth/AuthenticateSession.cs` and `src/Suna.Api/Controllers/AuthController.cs` — the check that refuses a blocked account.
- `src/Suna.Api/Cors/` and `src/Suna.Api/Program.cs` — startup checks and server limits.
- `fradelli/playbook: docs/decisions/api-contract-governance.md` — section "Public Error Contract".
- `fradelli/playbook: projects/suna/business-rules/accounts-and-access.md` — SU-BR-010.

## Deliverables

- Validation errors with `issues`, each with a message and the JSON path of the field.
- `openapi/suna-api.json` with the error statuses and codes of each operation.
- Sign-out and sign-out-all for a blocked or disabled account.
- A startup check that the CORS origins accept the web app, and a request body limit of 100 KB.
- `docs/architecture.md`, `docs/authentication.md`, `README.md`, and `CHANGELOG.md` with the new behavior.

## Subtasks

- [x] Write the tests and see them fail on the current code.
- [x] Fix the API and regenerate the contract.
- [x] Update the documents.

## Validation

- The restore, format, build, test, and OpenAPI drift commands documented in `README.md` pass.
- The client generator of the frontend accepts the new contract.

## Acceptance criteria

- [x] An invalid field appears in `issues` with its JSON name, also when it is missing, and no message has the name of a .NET type.
- [x] A test fails when an operation answers a code that the contract does not list.
- [x] A blocked account signs out of one session or of all of them.
- [x] Outside development, the API does not start when the CORS origins leave out the web app.
- [x] A body over 100 KB answers 413.

## Out of scope

- Error codes in the request logs, a stricter email check, the code of an expired link that was replaced, a reply-to address, and the count of emoji in a display name. The owner decides these.
- The frontend changes, which belong to SU-E04-T08.

## Result

Done on 2026-12-26 with [API PR #6](https://github.com/fradelli/dotnet-suna-api/pull/6), merged into `develop` as `05455b4`.

- The seven CI checks passed, the container image included. No independent review ran.
- 181 tests pass, 125 of them integration tests. The new tests fail on `1f1df9e`.
- Orval 8.55.0 with `--fail-on-warnings` and `tsc` accept the new contract.
- `issues[].path` keeps the shape of the NestJS API, so SU-E04-T08 can keep the form mapping of the frontend.
- A startup test that already existed failed once under load, inside `Microsoft.AspNetCore.Mvc.Testing`, and did not repeat in 12 runs.
