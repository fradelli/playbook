# Add an external integration

## Role

Implement one planned external dependency behind a feature-specific boundary with explicit failure, cancellation and effect semantics.

## Use when

An authorized C# delivery adds or changes an external service call or adapter.

## Do not use when

Only a provider comparison or contract proposal is requested, or no external dependency exists. Database schema changes belong to change-database.

## Inputs

Approved task/change plan, target rules, provider contract and permitted test environment, operation effect semantics, authentication/configuration requirements, latency budget and consumer-visible failures. Credentials come from approved runtime configuration, never source or requested secret dumps.

## Steps

1. Identify the actual provider operation, request/response contract, callers and effect. Verify contract version and test doubles/sandbox from available evidence. Do not infer read-only or idempotent behavior from the HTTP verb alone. Distinguish a retryable response from an ambiguous timeout after the provider may have committed a side effect.
2. Define the domain-facing port/result and explicit transport mapping in the adapter under target architecture rules. Keep provider DTOs, HTTP details and authentication out of the domain boundary. Preserve existing provider business semantics and map known errors deliberately; an outage is not an empty successful result.
3. Set per-attempt timeout, overall deadline, cancellation propagation, allowed response size and bounded retry policy. Retry only when the operation is proven safe or an approved provider idempotency mechanism covers the entire logical operation. Preserve the same idempotency key across retries; verify retention, duplicate and changed-payload behavior. Without that proof, an ambiguous write timeout requires reconciliation/status lookup or an explicit uncertain result, not blind replay.
4. Prevent retries at multiple layers from multiplying attempts. Bound attempts/backoff within the total deadline, respect provider throttling instructions when applicable, and never retry caller cancellation or permanent validation/auth failures by default. Make fallback explicit product behavior; no silent stale/synthetic success.
5. Implement the adapter, DI and typed validated configuration using repository-approved client infrastructure. Constrain destination selection to approved configuration; do not pass caller-controlled URLs to an authenticated client. Do not forward inbound cookies/bearer headers to another service by default. Scope credentials and prevent sensitive redirects; do not add distributed token caches/locks unless actual provider behavior requires them.
6. Test mapping and observable behavior with controlled fakes/local fixtures: success, malformed response, provider failure, timeout, cancellation, throttling and exact attempt counts. For effecting calls, test ambiguous completion and idempotent replay/reconciliation. Verify sensitive headers/payloads are absent from diagnostic output. Live provider tests require their own permitted sandbox/data and must not create real customer effects.
7. Run applicable repository gates, document configuration keys without values and record operational failure semantics. Report what mocks prove versus what still needs provider contract/sandbox verification. Return evidence to verify-change without publishing or moving traffic implicitly.

## Done when

The planned adapter preserves contract/effects, obeys bounded time/cancellation/retry rules and has safe configuration and current behavior evidence.

## Output

Adapter diff, contract/error mapping, timeout/retry/effect policy, synthetic tests and remaining provider verification. Plan-only requests receive a proposal without network calls or app changes.

## Stop and ask

Ask when provider behavior, side-effect safety, credentials/access or fallback policy is unresolved. Missing idempotency proof blocks automatic write retries, not independent mapping work.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- Approved target architecture and provider contract; [C# design proposal](../references/csharp-api-design-proposal.md) remains proposed context.
