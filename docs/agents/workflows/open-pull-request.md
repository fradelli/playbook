# Open the pull request

## Role

Propose the verified delivery in the repository's review format and report CI for the proposed head.

## Use when

The committed delivery has verification evidence and a findings report without blocking findings, both for its head.

## Do not use when

The request is for review, merge, or a local draft only.

## Inputs

The mapped repository and base, PR template, task, committed head, verification evidence, and findings report.

## Steps

1. Read the repository map, its pull request template, the task and the `verify-change` evidence. Resolve the target base and committed head. Inspect `git diff <base>...<head>` and confirm the evidence and the findings report name that head. Return stale or incomplete evidence to verification, and a missing or stale report to review.
2. Use the repository's title, branch and template rules. Describe the behavior and real files in the final diff. Leave out work that was reverted or is still uncommitted. Mark a validation item only when current-head evidence from `verify-change` says it passed. Record any skipped or inapplicable check and the reason. When interface code changed, put the result of steps 6 to 8 of [reuse-components](reuse-components.md) in `Validation`; without it, return to verification.
3. Find a pull request for the exact branch and target base. Update it or push the scoped branch and open a draft unless the owner specified otherwise. Preserve other contributors' review comments.
4. Confirm the published head matches the verified commit and inspect the required checks. Report the results and links, or record pending or unavailable checks and how to resume the check at that head. Return failures to verification. The owner decides and performs the merge.

## Done when

The pull request shows the verified head and the required checks have a result. Pending checks remain a resumption point.

## Output

Pull request URL, verified head, CI results and any open gate.

## Stop and ask

Required evidence or the findings report is missing, the target base is ambiguous, or the existing pull request belongs to different work.

## Standards

Follow the [pull request standard](../../../standards/general/pull-requests.md) and the repository template.
