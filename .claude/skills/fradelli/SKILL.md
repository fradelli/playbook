---
name: fradelli
description: The Fradelli agent. Find where a Fradelli task stands, name the skill of its stage, and run the delivery stages in order, from a brief to the review. Use to start, continue, or resume a task, or to turn an idea into one.
argument-hint: "<task ID> | <pull request number> | <idea>"
context: fork
agent: fradelli
background: false
---

# Fradelli agent

Use `$ARGUMENTS` as the request. This entry runs in the `fradelli` agent. If the request is empty, return to the caller for the task or idea; do not infer missing conversation history.

Read [the shared rules](../../../docs/agents/rules.md), then follow [the delivery workflow](../../../docs/agents/workflows/fradelli.md). Resolve playbook paths from this checkout, and run the state script from it.

Keep the workflow in that shared document; this file contains only the agent entry point.
