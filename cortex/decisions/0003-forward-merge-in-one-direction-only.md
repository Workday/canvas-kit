---
summary: Forward-merge runs one way only, by workflow; why one way is not recorded.
status: proposed
decided-by: unknown
date: 2021-07-19
updated: 2026-12-10
links:
  [
    '../../.github/workflows/forward-merge.yml',
    '../../utils/get-forward-merge-branch.js',
    '../../utils/forward-merge.js',
    '../../modules/docs/mdx/MAINTAINING.mdx',
    '../../AGENTS.md',
    'https://github.com/Workday/canvas-kit/issues/1654',
    'https://github.com/Workday/canvas-kit/pull/1662',
  ]
---

# 0003: Forward-merge in one direction only

**Decision:** Changes flow only from lower-versioned branches to higher ones: `support` to `master`
to `prerelease/minor` to `prerelease/major`. Nothing merges backward automatically. A GitHub Action
does the merging; the workflow first tries a fast-forward, then a verified merge, and opens a PR for
a person if both fail. The one-way rule is also stated in
[AGENTS.md § Branching strategy](../../AGENTS.md).

The chain is encoded in two places, and they are different things:

- **In CI:** [forward-merge.yml](../../.github/workflows/forward-merge.yml) finds the next branch
  with the external action `Workday/canvas-kit-actions/get-next-branch@v2`, which lives outside this
  repo and whose logic wasn't inspected. The same file lists the pairs explicitly for the
  pull-request fallback
  (`support+master,master+prerelease/minor,prerelease/minor+prerelease/major`).
- **In local verification:** when the fast-forward fails, the `verify-merge` job runs
  `node utils/forward-merge.js`, which imports the local helper
  [get-forward-merge-branch.js](../../utils/get-forward-merge-branch.js). That helper holds its own
  copy of the chain. A reviewer running the script by hand uses this one, not `get-next-branch@v2`.

**Why:** Partly recorded.

- **Why it's automated:** [#1654](https://github.com/Workday/canvas-kit/issues/1654) says forward
  merging was done by hand-made PRs against `master` only and "should be more automatic to decrease
  developer overhead in maintaining several release branches."
  [#1662](https://github.com/Workday/canvas-kit/pull/1662) implemented it.
- **Why only forward:** Not recorded.
  [MAINTAINING.mdx § Forward Merge Workflow](../../modules/docs/mdx/MAINTAINING.mdx) describes the
  direction ("changes made in lower-versioned branches are forwarded to higher-versioned branches")
  without giving a reason for it. A reason would be a guess, so none is written here.
- **Dates and attribution:** `decided-by: unknown` means no source names who decided. `date:` is
  inferred, not a decision date: it is the earliest trace of forward merging found, the job added in
  [55ea08b](https://github.com/Workday/canvas-kit/commit/55ea08b51c935d8b9ec94b70311b037f96a57538)
  (2021-07-19), which merged only `support/v4.x` into `master`. The full four-branch chain appears
  in #1662 (merged 2022-07-06).

**Weighed:** Not recorded.

**Consequences:**

- A fix made on `support` reaches every later branch. A feature or breaking change made on
  `prerelease/major` doesn't flow back.
- Before a minor or major release, every earlier branch has to be forward-merged first. The
  [release minor workflow](../../modules/docs/mdx/MAINTAINING.mdx) fails if `master` has commits
  that `prerelease/minor` doesn't.
- Forward merges for `support` and `master` run only on release commits (`[skip release]`);
  `prerelease/minor` forward-merges on every push. Failed automatic merges become PRs that use the
  merge strategy, not squash, so their commits stay in history.
- The chain exists in more than one place (the external action, the pair list in
  `forward-merge.yml`, the local helper). Nothing found records how they are kept in sync.
