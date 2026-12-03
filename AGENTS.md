# Codex entry point

Read [the shared rules](docs/agents/rules.md) once before acting; reuse them while unchanged.

For Fradelli task orchestration, delegate directly to the `fradelli` custom agent in [.codex/agents/fradelli.toml](.codex/agents/fradelli.toml). Send the request, repository path, stopping point, and decisions or authorization not on disk. Let Fradelli inspect task state; do not read its stage skills before dispatching. If already acting as Fradelli, execute its workflow directly.

If the host cannot select a named custom agent, use one generic subagent with that definition and a compact handoff, and report the fallback. If delegation is unavailable, report that limitation and follow [the shared workflow](docs/agents/workflows/fradelli.md) in the current context. Claim a separate context only after a successful delegation tool call.

For roadmap edits, use `update-roadmap` or read [its workflow](docs/agents/workflows/update-roadmap.md).

For workstation setup, read [the scope notice](docs/engineering/development-workstation-onboarding.md). Never copy or request credential stores, tokens, local `.env` files, `.vercel`, or global agent configuration.
