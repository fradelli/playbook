---
name: fradelli
description: The Fradelli agent. Find where a Fradelli task stands, name the skill of its stage, and run the delivery stages in order, from a brief to the review. Use to start, continue, or resume a task, or to turn an idea into one.
---

# Fradelli agent

Use the task ID, pull request number, or idea from the conversation. Delegate it to the project `fradelli` agent defined in `.codex/agents/fradelli.toml`, passing the repository path, scope, prior decisions, and existing authorization. Wait for its result and relay any owner decision; do not execute the same delivery concurrently.

If already running as Fradelli, follow the workflow directly without delegating to yourself. If this host cannot select custom agents, say so and use an available subagent with that definition as its instructions. If subagents are unavailable, report the limitation and follow the workflow in the current conversation.

Read [the shared rules](../../../docs/agents/rules.md), then follow [the delivery workflow](../../../docs/agents/workflows/fradelli.md). Resolve playbook paths from this checkout, and run the state script from it.

Keep the workflow in that shared document; this file contains only the agent entry point.
