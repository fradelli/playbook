# Map a repository

## Role

Describe how one repository participates in the delivery pipeline. Write facts that another agent can verify and use.

## Use when

An authorized repository needs its first map, or a known map fact changed.

## Do not use when

The current task only needs to consume an existing, accurate map, or the repository to map is unknown.

## Inputs

The target repository and its Playbook project, the caller's scope, the repository's tracked rules, package manifests and CI definitions, and the [map contract](../delivery-pipeline.md#repository-map) and [schema](../repository-map.schema.json).

## Steps

1. Confirm the checkout root and intended project. Match the repository's owner/name to the task and use branch rules, CI targets, or the remote default to establish the delivery base. Resolve contradictory branch sources before writing. Do not expose credentials embedded in a remote URL.
2. Read a bounded set of tracked files: entry rules, build manifests, CI, and the documentation they cite. Check an existing map's `neverRead` first. Discover restrictive paths by name or from documented policy and ignore patterns. Never open a credential store, environment value file, local override, private key, or user configuration, even to check that it contains secrets. Avoid content searches across the whole tree.
3. Build `docs/agents/repository-map.json`. Record the existing install command when needed; give each gate its real command, change classes, and prerequisites in `requires`. Record applicable change types, rule paths and sections, the repository's changelog policy, protected and generated paths, and paths to never read. Use repository-relative paths and the contract's notation for rules owned by another repository. Include a stack skill only if the catalog defines it. Use empty protected or generated lists only when the repository evidence supports them.
4. Check facts the schema cannot establish: that the commands are declared, the base is the delivery branch, the documents and named sections exist, and the rules apply to the stated paths. Keep a brief evidence trail in the report. Leave unknown required facts unresolved rather than guessing or recording an invented default.
5. Run `npm run skill:check -- <map file>` from the playbook. If checking the repository's full integration, also run `npm run skill:check -- <repository root>` and identify any separate adapter finding. Changed agent configuration requires its own task scope.

## Done when

The map passes its check, every required field is backed by repository evidence, and no unknown fact is presented as a policy.

## Output

The map and a short report with the verified identity, base, commands that require a service, validator result, and any unresolved fact.

## Stop and ask

The target, delivery branch, or required policy cannot be established safely, sources disagree, or mapping requires access beyond the authorized scope. Do not open a denied file to settle a gap.

## Standards

- [Map contract](../delivery-pipeline.md#repository-map) and [schema](../repository-map.schema.json).
- [Playbook integration](../../../standards/general/playbook-integration.md).
