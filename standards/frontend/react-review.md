# React frontend review

Apply this checklist when a pull request changes React UI or behavior that feeds it, including hooks, styles, or helpers. Check the changed code and read its callers as needed to understand the effect. Use the repository's rules for its component structure, design system, and naming conventions.

| Area | What to check |
| --- | --- |
| Readability | Names reveal intent and side effects. Look for deeply nested branches, flag parameters that hide separate behaviors, unexplained literals, and abstractions whose indirection costs more than it saves. |
| Responsibilities | Check that components, hooks, and helpers have distinct responsibilities. Keep domain logic and orchestration in the appropriate project layers, and give side effects an owner. |
| Composition and reuse | Check for duplicated logic, derived values, and styles. Apply the [component reuse standard](component-reuse.md): report interface code that rebuilds what another screen or the design system already has. Check whether a component or extracted child has a cohesive responsibility and follows the repository's organization. |
| HTML and accessibility | Use native controls for their intended purpose, such as a button for an action and a link for navigation. Check accessible names, headings, lists, appropriate ARIA, and keyboard and focus behavior where the change can affect them. |
| State and effects | Derive values during render when existing props or state determine them. Handle work caused by a user action in its handler. Check that effects synchronize with an external system and clean up when needed. Check for stale dependencies and duplicated state. Require measurement for a performance claim about removing or adding memoization, and consider any identity contract that depends on it. |
| Unused code | Look for unused code, exports, props, translations, and temporary diagnostics left by the change. Trace consumers before suggesting removal. Check that lint suppressions and leftover TODOs have a clear reason under the repository's rules. |

Exercise affected keyboard, responsive, and loading, empty, or error states when inspection and existing tests cannot establish the behavior. Record what was checked. Use the [pull request review standard](../general/pull-request-review.md) for findings and human review. Cite the changed line, concrete effect, and supporting evidence for each finding. Treat an unmeasured performance hypothesis or a stylistic preference without a project rule as a question for validation. Respect recorded decisions unless new evidence shows a concrete problem.
