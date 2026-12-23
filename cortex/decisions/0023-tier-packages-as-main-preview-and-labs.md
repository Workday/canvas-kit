---
summary: Ship components in three tiers, Main, Preview and Labs, that differ in review level and in how freely they may break, with components promoted from Labs to Preview to Main.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0023: Tier packages as Main, Preview and Labs

**Decision:** Components ship in three tiers and move from Labs to Preview to Main:

| Tier | Package | Review | May break |
| --- | --- | --- | --- |
| Main | `@workday/canvas-kit-react` | Full design and a11y, high code standard | Only in a major |
| Preview (beta) | `@workday/canvas-kit-preview-react` | Full design and a11y, code standard may not be met | Any release, with notice and migration path |
| Labs (alpha) | `@workday/canvas-kit-labs-react` | No full review | Any release, notice not guaranteed |

**Why:** Preview and Labs let components ship and change without forcing a major version on everything else; Labs gets a component out early while its API is still moving ([PACKAGES.mdx](../../modules/docs/mdx/PACKAGES.mdx), [CONTRIBUTING.mdx](../../modules/docs/mdx/CONTRIBUTING.mdx)). Why three tiers isn't recorded. The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** Not recorded.

**Consequences:** A Preview component that shares a name with a Main one is meant to replace it. All tiers share one version number, so the version alone doesn't signal stability. Promotion criteria are in [open questions](../open-questions.md).
