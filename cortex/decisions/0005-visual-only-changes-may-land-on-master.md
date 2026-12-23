---
summary: AGENTS.md allows visual-only changes on master; its v16 example is unconfirmed.
status: accepted
decided-by: owner
date: 2026-08-03
updated: 2026-12-18
links:
  [
    '../../AGENTS.md',
    '../../modules/docs/mdx/MAINTAINING.mdx',
    'https://github.com/Workday/canvas-kit/pull/4114',
    'https://github.com/Workday/canvas-kit/pull/4268',
    'https://github.com/Workday/canvas-kit/pull/4014',
    '../open-questions.md',
  ]
---

# 0005: Visual-only changes that follow updated tokens may land on master

**Decision:** A change that only alters appearance to follow updated design tokens, with no prop or API change, may target `master`, as [AGENTS.md](../../AGENTS.md) states.

**Why:** Not recorded. The rule arrived with `AGENTS.md` in [#4114](https://github.com/Workday/canvas-kit/pull/4114), which gives the v16 Sana update as an example. That example is unconfirmed: the v16 Sana PRs checked, such as [#4014](https://github.com/Workday/canvas-kit/pull/4014), targeted `prerelease/major`.

**Weighed:** Not recorded.

**Consequences:** `master` shouldn't be assumed free of visual changes. API, export, default and behavior changes still follow [0004](0004-breaking-changes-target-prerelease-major.md), and when it's unclear whether a change is visual-only, ask. What precedent supports the rule is in [open questions](../open-questions.md).
