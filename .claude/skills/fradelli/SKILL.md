---
name: fradelli
description: The Fradelli agent. Find where a Fradelli task stands, name the skill of its stage, and run the delivery stages in order, from a brief to the review. Use to start, continue, or resume a task, or to turn an idea into one.
argument-hint: "<task ID> | <pull request number> | <idea>"
---

# Fradelli agent

Use `$ARGUMENTS` as the request. When it is empty, take the request from the conversation.

Read [the shared rules](../../../docs/agents/rules.md), then follow [the delivery workflow](../../../docs/agents/workflows/fradelli.md). Resolve playbook paths from this checkout, and run the state script from it.

Keep the workflow in that shared document; this file contains only the agent entry point.
