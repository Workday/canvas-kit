---
summary: Three majors live at once on four long-lived branches; why three majors is not recorded.
status: accepted
decided-by: owner
date: 2021-09-17
updated: 2026-12-18
links:
  [
    '../../modules/docs/mdx/MAINTAINING.mdx',
    '../../AGENTS.md',
    'https://github.com/Workday/canvas-kit/pull/1272',
    'https://github.com/Workday/canvas-kit/commit/95b31c1ae82e9a0996996e03a41c86f68419c96e',
    'https://github.com/Workday/canvas-kit/pull/1764',
  ]
---

# 0002: Maintain three majors across four long-lived branches

**Decision:** Canvas Kit maintains the previous, current and next majors at once, on four branches: `support` (previous major, patches only), `master` (current major, patches and small updates), `prerelease/minor` (current major, new features) and `prerelease/major` (next major, anything including breaking changes). See [MAINTAINING.mdx § Branches](../../modules/docs/mdx/MAINTAINING.mdx) and [AGENTS.md](../../AGENTS.md).

**Why:** Partly recorded. Features target prerelease branches so that patches can be released automatically ([#1272](https://github.com/Workday/canvas-kit/pull/1272)). Why three majors and four branches is not recorded. The date is when [#1272](https://github.com/Workday/canvas-kit/pull/1272) merged, the earliest trace of the rule.

**Weighed:** Not recorded.

**Consequences:** A change has to target the branch that matches its kind (see [0003](0003-forward-merge-in-one-direction-only.md), [0004](0004-breaking-changes-target-prerelease-major.md) and [0005](0005-visual-only-changes-may-land-on-master.md)). Patches on `support` and `master` publish automatically, and minor and major releases are cut from the prerelease branches.
