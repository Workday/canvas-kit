---
summary: Breaking changes target prerelease/major; whether one needs a major version bump depends on the package.
status: accepted
decided-by: owner
date: 2021-09-17
updated: 2026-12-23
links:
  [
    '../../modules/docs/mdx/MAINTAINING.mdx',
    '../../.github/PULL_REQUEST_TEMPLATE.md',
    '../../AGENTS.md',
    '../../modules/docs/mdx/PACKAGES.mdx',
    '../../modules/docs/mdx/CONTRIBUTING.mdx',
    '../../.github/workflows/release-major.yml',
    'https://github.com/Workday/canvas-kit/pull/1268',
    'https://github.com/Workday/canvas-kit/pull/4114',
  ]
---

# 0004: Breaking changes target prerelease/major

**Decision:** A pull request with a breaking change (a removed or renamed export, a changed prop default, altered behavior) targets `prerelease/major` ([CONTRIBUTING.mdx](../../modules/docs/mdx/CONTRIBUTING.mdx#which-branch-to-target)). The major version itself is bumped on `master`, when the [major release](../../.github/workflows/release-major.yml) brings `prerelease/major` into it.

Whether a breaking change needs a major version depends on the package:

| Package | A breaking change |
| --- | --- |
| Main | Needs a major version |
| Preview and Labs | Doesn't need a major version |

That difference is about versioning. It doesn't by itself allow a Preview or Labs break on another branch. [0023](0023-tier-packages-as-main-preview-and-labs.md) defines the three packages and the notice each one owes consumers.

**Why:** Canvas Kit has many downstream apps, some several majors behind, so public API changes in Main affect consumers. Preview and Labs are where components can change without forcing a major on everything else ([PACKAGES.mdx](../../modules/docs/mdx/PACKAGES.mdx)). The date is when [#1268](https://github.com/Workday/canvas-kit/pull/1268) merged, the earliest trace of the branch rule in the [PR template](../../.github/PULL_REQUEST_TEMPLATE.md).

**Weighed:** Not recorded.

**Consequences:** Base a breaking change on `prerelease/major`, whichever package it's in. `support` takes none.
