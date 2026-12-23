---
summary: Forward-merge runs one way only, by workflow; why one way is not recorded.
status: accepted
decided-by: owner
date: 2021-07-19
updated: 2026-12-23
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

**Decision:** Changes flow one way, `support` → `master` → `prerelease/minor` → `prerelease/major`, and nothing merges backward automatically. [forward-merge.yml](../../.github/workflows/forward-merge.yml) does the merging and opens a PR when it can't. The exceptions are releases: [release-minor.yml](../../.github/workflows/release-minor.yml) pulls `prerelease/minor` into `master`, and [release-major.yml](../../.github/workflows/release-major.yml) pushes `master` to `support` and pulls `prerelease/major` into `master`.

**Why:** Partly recorded. Automation replaced hand-made PRs to cut maintainer overhead ([#1654](https://github.com/Workday/canvas-kit/issues/1654), implemented in [#1662](https://github.com/Workday/canvas-kit/pull/1662)). Why merges only go forward is not recorded. The date is the earliest trace of forward merging ([55ea08b](https://github.com/Workday/canvas-kit/commit/55ea08b51c935d8b9ec94b70311b037f96a57538)).

**Weighed:** Not recorded.

**Consequences:** A fix on `support` reaches every later branch; a change made on `prerelease/major` doesn't flow back. Earlier branches must be forward-merged before a minor or major release. The branch chain is encoded in the workflow (including an external action) and in [get-forward-merge-branch.js](../../utils/get-forward-merge-branch.js), and nothing records how they stay in sync.
