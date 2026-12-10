# Write the changelog

## Role

Record the effect of the committed change for its consumers, using the release mechanism of the repository.

## Use when

The change class calls for a release record or an explicit decision to omit it.

## Do not use when

The repository has no change record requirement and the reason is already recorded.

## Inputs

The repository map, release rules, target base, committed head, and scoped task.

## Steps

1. Read the repository map for the target base, change class, changelog policy and release rules. Pin the base and proposed head to commits. Inspect `git diff <base>...<head>` and its changed files. Include only behavior present in this diff.
2. Classify the consumer impact as major, minor, patch, or none under the repository's rules. Explain the reason and ask the owner if compatibility remains unclear.
3. If the map says file and the class requires an entry, update the mapped changelog using its existing headings and placement. Describe the consumer-facing change and any migration action.
4. If the map says changeset and the class requires one, use its mapped path and command. Select affected packages and their SemVer levels. Use a short summary a consumer can understand.
5. If the map says none or excludes this class, record the reason in the delivery report. Verify that the entry where applicable covers the final product diff and omits reverted or uncommitted work.

## Done when

The mapped record is ready or the report explains why no entry applies.

## Output

The target path or reason no entry applies, base and head, SemVer impact and rationale.

## Stop and ask

The base, release policy, impacted package, or compatibility decision cannot be established.

## Standards

Follow the [release standard](../../../standards/general/branches-and-releases.md) and the policy of the mapped repository.
