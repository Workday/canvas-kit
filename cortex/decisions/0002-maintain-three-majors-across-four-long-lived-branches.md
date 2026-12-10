---
summary: Three majors live at once on four long-lived branches; why three majors is not recorded.
status: proposed
decided-by: unknown
date: 2021-09-17
updated: 2026-12-10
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

**Decision:** Canvas Kit maintains the previous, current and next major versions at the same time,
on four long-lived branches: `support` (previous major, patches only), `master` (current major,
patches and small updates), `prerelease/minor` (current major, new features) and `prerelease/major`
(next major, patches, new features and breaking changes). The rule is stated in
[MAINTAINING.mdx § Branches](../../modules/docs/mdx/MAINTAINING.mdx) and repeated in
[AGENTS.md § Branching strategy](../../AGENTS.md).

**Why:** Partly recorded.

- **Why features go to prerelease branches, not `master`:**
  [#1272](https://github.com/Workday/canvas-kit/pull/1272) (Release Note) says "All patches will be
  automatically released," and that to make this work, "a new pull request lint job is run to make
  sure that all features target a prerelease branch" (its example: `prerelease/v5.3` instead of
  `master`). That is the stated link between feature targeting and automatic patch releases.
- **Why three majors, and why four branches rather than fewer:** not recorded. #1272 doesn't address
  it, and no source found does. No reason is guessed here.
- [MAINTAINING.mdx](../../modules/docs/mdx/MAINTAINING.mdx) was added by
  [#1764](https://github.com/Workday/canvas-kit/pull/1764) to fix
  [#1694](https://github.com/Workday/canvas-kit/issues/1694), whose motivation is that "a lot of
  implicit knowledge" wasn't written down. It documents the model; it doesn't argue for it.
- [Commit 95b31c1](https://github.com/Workday/canvas-kit/commit/95b31c1ae82e9a0996996e03a41c86f68419c96e)
  (2021-09-23) renamed `support/v4.x` to `support`, `prerelease/v5.3` to `prerelease/minor` and
  `prerelease/v6` to `prerelease/major`, with no reason given. The structure, under versioned names,
  predates the current names.
- **Dates and attribution:** `decided-by: unknown` means no source names who decided. `date:` is
  inferred, not a decision date: it is the merge date of #1272 (2021-09-17), the earliest trace
  found of the prerelease-branch rule.

**Weighed:** Not recorded.

**Consequences:**

- A change has to land on the branch that matches its kind, because each branch has a different rule
  about what it accepts. See [0003](0003-forward-merge-in-one-direction-only.md),
  [0004](0004-breaking-api-changes-only-on-prerelease-major.md) and
  [0005](0005-visual-only-changes-may-land-on-master.md).
- Releases follow the branches. Per [MAINTAINING.mdx](../../modules/docs/mdx/MAINTAINING.mdx),
  patches on `support` and `master` publish automatically, minor releases are triggered by hand from
  `prerelease/minor` about every three weeks, and major releases about every six months.
- Whoever asks which branch a PR targets has to read these rules; the branch name alone doesn't tell
  you what it accepts.
