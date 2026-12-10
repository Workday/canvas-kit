---
summary: AGENTS.md allows visual-only changes on master; its v16 example is unconfirmed.
status: proposed
decided-by: unknown
date: 2026-08-03
updated: 2026-12-10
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

**Decision:** [AGENTS.md § Branching strategy](../../AGENTS.md) says a change that only alters
appearance (colors, spacing, shape that follow updated design tokens) with no prop or API change
"can" target `master`, even though `master` otherwise takes only patches and small updates, and that
a breaking API change may not. This decision records that rule as written. It does not confirm the
example `AGENTS.md` gives for it. [MAINTAINING.mdx](../../modules/docs/mdx/MAINTAINING.mdx) says
only that `master` takes "patches and small updates only" and doesn't mention visual changes.

**Why:** Not recorded. `AGENTS.md` states the rule and offers "the v16 Sana visual update" as an
example, but gives no reason. It was added by
[#4114](https://github.com/Workday/canvas-kit/pull/4114), whose description says only that it
updates the upgrade guide and adds the file.

**The v16 example is unconfirmed.** It is not stated here as fact that the v16 Sana update landed on
`master` without an API break:

- The v16 Sana PRs checked, [#4014](https://github.com/Workday/canvas-kit/pull/4014) (Card),
  [#3999](https://github.com/Workday/canvas-kit/pull/3999) (v16 setup) and
  [#4001](https://github.com/Workday/canvas-kit/pull/4001) (KBD), all targeted `prerelease/major`,
  not `master`. No PR was found that put the v16 visual update on `master`. Only a few PRs were
  checked, so this doesn't prove there was none.
- A later visual change did target `master`:
  [#4268](https://github.com/Workday/canvas-kit/pull/4268) (Sana Sans tabular numerals, a font-face
  change). It isn't the "follows updated tokens" case and isn't the v16 update, so it doesn't settle
  the example either.

**Dates and attribution:** `decided-by: unknown` means no source names who decided. `date:` is
inferred, not a decision date: it is the merge date of #4114 (2026-08-03), the earliest trace found
of the rule.

**Weighed:** Not recorded.

**Consequences:**

- `AGENTS.md` says visual-only changes may land on `master`, so `master` shouldn't be assumed
  breaking-change-free in every dimension. How much weight to give that without a confirmed
  precedent is open.
- This is not a path for API changes. Anything that changes a prop, export, default or behavior
  still follows [0004](0004-breaking-api-changes-only-on-prerelease-major.md).
- Whether a given change counts as "visual-only" is a judgment call; when in doubt, ask.
- Open: what precedent supports this rule? See [open-questions.md](../open-questions.md).
