# Standards

Shared rules for every Fradelli project. The business rules of each product live in `projects/<project>/business-rules/`, not here.

This folder is being built by [PB-E02](../projects/playbook/epics/E02-shared-standards/README.md). Approved layout, from [PB-E02-T01](../projects/playbook/epics/E02-shared-standards/T01-inventory-kaizen-rules.md):

```txt
standards/
  general/      code semantics, layers, testing, dependencies, documentation, pull requests, Git, agents
  frontend/     React component organization, Next.js App Router, design system usage, style guide
  backend/      persistence, Prisma, migrations, transactions, security, observability
  profiles/
    next-fullstack.md   Next.js with Server Actions and no separate backend (Kaizen)
    next-plus-api.md    Next.js with a separate NestJS API and a generated client (Suna)
```

The [rule inventory](INVENTORY.md) says where each existing rule goes. The owner approved it on 2026-11-29.

Each project declares the profile it follows. General rules apply to every project.

## Available now

- [Writing standard](general/writing.md): how to write rules, documents, tasks, and acceptance criteria.
- [Pull request standard](general/pull-requests.md): titles, branches, commits, body, validation, and merge.
- [Pull request review standard](general/pull-request-review.md): review order, findings report, severities, repeated reviews, secrets, and breaking changes.
- [Dependency security remediation](general/dependency-security-remediation.md): audit failures and their remediation.
- [Branches and releases](general/branches-and-releases.md): long-lived branches, environments, promotion, hotfixes, the optional `release` stage, and the changelog of deployed apps.
- [Delivery pipeline contract](../docs/agents/delivery-pipeline.md): stages, skill catalog, skill template, and repository map. The skills are being built by [PB-E05](../projects/playbook/epics/E05-delivery-pipeline/README.md).
- [Forms with react-hook-form and Zod](frontend/react-hook-form.md): provider, schema, fields, step forms, and tests, for every React form built with react-hook-form.
- [Component reuse](frontend/component-reuse.md): where to look before creating interface code, how to share a component between screens, and the evidence a delivery records.
- [Drag and drop](frontend/drag-and-drop.md): the library, the gestures, the preview, and the checks of every screen where a person drags something.
- [Icon buttons](frontend/icon-buttons.md): when a button shows only its icon, when it keeps its text, and what it keeps for screen readers, keyboard, and touch.
- [React frontend review](frontend/react-review.md) — checklist and evidence for reviews of React changes.
- [Playbook integration](general/playbook-integration.md): the section each project repository copies, the local workspace, reading order, rule placement, status changes, and local setup.

The pull request and dependency standards came from the former Sandicts shared docs in PB-E00-T02, without Jira. The [rule inventory](INVENTORY.md) compares them with the Kaizen versions.
