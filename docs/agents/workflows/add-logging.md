# Add structured logging

## Role

Add useful, bounded diagnostic events without disclosing secrets or personal data or changing business behavior.

## Use when

A C# delivery needs new or corrected application/adapter logs and correlation.

## Do not use when

Only monitoring infrastructure or an audit-retention policy is requested. Debugging authorization does not permit dumping live payloads or credentials.

## Inputs

Authorized scope, target logging/correlation conventions, affected flows, diagnostic questions, allowed event fields and operational requirements. Inspect existing middleware/sinks before adding a second logging layer.

## Steps

1. Identify the diagnostic question and event owner. Reuse existing request correlation and completion/error ownership; avoid logging the same exception at every layer. Pick levels by operational meaning and expected frequency, not by a universal class-name template.
2. Define stable event/message templates and a small allowlist of structured properties, such as operation, outcome, duration and safe technical correlation. Do not serialize request/response/domain objects wholesale. Exclude passwords, credentials, connection strings, tokens, cookies, authorization headers, magic links, personal identifiers and payloads. Hashing personal data does not automatically make it safe to log.
3. Trace indirect leaks: exception messages/inner exceptions, upstream bodies, URL query strings, SQL parameter values, framework HTTP logging, scopes, trace baggage and sink enrichment. Redact/drop at the appropriate boundary and verify the final emitted record. Logging an exception object is not exempt from data minimization. Preserve useful exception classification without copying secret-bearing text.
4. Implement with the target structured logging API and stable templates. Validate/bound untrusted correlation input and prevent newline/control-character injection; do not let user-provided IDs become unrestricted field names or metric labels. Bound payload length/cardinality and avoid expensive serialization when the level is disabled.
5. Use elapsed-time measurements for duration and clearly distinguish business rejection, cancellation, dependency failure and unexpected exception. Do not add mediator/interceptor infrastructure just to satisfy a logging convention; follow the approved architecture. Never catch and suppress business errors merely to make logs look successful.
6. Capture events in an isolated test sink using synthetic secret/personal-data markers. Exercise success and failure paths, malformed correlation, exceptions and provider URLs/bodies. Assert required event fields/levels and that every forbidden marker is absent from rendered text, structured properties, scopes and exception fields. Include framework/sink output where it enriches records; application-template checks alone are insufficient.
7. Verify logging failure/disabled-level behavior does not alter business results under the target policy. Record retention/access prerequisites as operational decisions, not features implemented by a log statement. Run required repository gates and report residual untested sinks separately.

## Done when

Events answer the diagnostic need with appropriate levels, bounded fields and correlation; capture-based tests show no secret or personal-data leakage across exercised output paths and business behavior is preserved.

## Output

Logging diff, event/field policy, synthetic leakage tests and evidence. For plan-only work, deliver the event design and test cases without collecting production data or editing application code.

## Stop and ask

Ask when a requested field contains personal/sensitive data, retention/access requirements are unsettled for the requested output, or a required sink cannot be tested. Offer a safe technical field or aggregate instead of silently adding sensitive output.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- Approved target logging/privacy rules and [C# design proposal](../references/csharp-api-design-proposal.md) within its proposed scope.
