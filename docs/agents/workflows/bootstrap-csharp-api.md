# Bootstrap a C# API

## Role

Create a minimal, verifiable C# API foundation in an explicitly authorized destination, without implementing a product feature or moving traffic.

## Use when

An approved delivery needs a new C# API solution or the verified missing foundation of an existing destination.

## Do not use when

The request is only an architecture proposal, feature mapping, or endpoint work in an established API. A migration plan does not itself authorize repository creation.

## Inputs

Authorized destination and scope; repository rules/map; approved architecture and runtime/package choices; planned files and validation commands. For design discussions only, the [design proposal](../references/csharp-api-design-proposal.md) distinguishes proposed Suna conventions from approved standards.

## Steps

1. Confirm destination ownership, current Git status and whether the API already exists. Resolve the absolute target and planned outputs within the authorized workspace. Inventory collisions, shared configuration and nested Git boundaries. Do not overwrite, delete, initialize over another repository or absorb unrelated files.
2. Establish a file/command manifest before writing: solution and project boundaries, dependency arrows, package/tool versions, configuration keys, HTTP foundation, tests and CI. An existing approved template may supply it; inspect its scripts/side effects first. Prefer its documented dry run. If no template exists, prepare the equivalent explicit manifest; do not invent a mandatory proprietary generator.
3. Resolve missing architecture/runtime choices before their dependent writes. Use the approved repository shape; the proposal is not an automatic company-wide mandate. Include only infrastructure the initial slice requires. In-memory catalogs need no database packages or credentials. Record omitted optional capabilities and their later owners.
4. Create the foundation in the isolated destination using the manifest. For a generator, run its safe preview and ensure reruns cannot silently overwrite user files or duplicate registration. Otherwise make file additions explicit and stop on collisions. Record created/modified paths and reversible local cleanup boundaries. Keep remote creation, package publishing, deployment and migrations outside bootstrap authorization unless explicitly included.
5. Wire composition, configuration validation, health, contract generation and central error/logging behavior required by the approved plan. Separate liveness from dependency readiness; no fictitious DB check. Use harmless documented configuration examples, never production credentials. No sample business endpoint should masquerade as a delivered feature.
6. Run the verified repository commands for restore, formatting, build, unit/HTTP foundation tests and contract checks. Confirm project references respect the agreed direction. Resolve placeholders in delivered paths and identify deliberately deferred capabilities. A compiling skeleton is a foundation, not a migrated endpoint.
7. Report exact files, commands/results, provenance of template/versions and remaining prerequisites. Return endpoint work to create-endpoint only when its own plan and implementation authorization exist.

## Done when

The authorized foundation is isolated, collision-safe, follows approved dependency boundaries and passes its applicable foundation gates without product logic, hidden schema changes or traffic movement.

## Output

Foundation diff and evidence, or a manifest-only proposal when execution was not authorized. Distinguish proposed files from created files and commands planned from commands executed.

## Stop and ask

Ask for unresolved destination ownership, incompatible existing files, missing approved runtime/architecture choices, or additional external actions. Preserve current work when a collision occurs. Do not ask again for choices already settled.

## Standards

- [Shared rules](../rules.md) and [delivery contract](../delivery-pipeline.md).
- Approved target repository architecture/map and stack standards.
- [Design proposal and pilot correction](../references/csharp-api-design-proposal.md), only as a labeled proposal where no approved target standard exists.
