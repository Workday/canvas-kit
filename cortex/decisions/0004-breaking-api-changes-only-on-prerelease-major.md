---
summary: Breaking API changes belong on prerelease/major; exceptions are rare and unspecified.
status: proposed
decided-by: unknown
date: 2021-09-17
updated: 2026-12-10
links:
  [
    '../../modules/docs/mdx/MAINTAINING.mdx',
    '../../.github/PULL_REQUEST_TEMPLATE.md',
    '../../AGENTS.md',
    'https://github.com/Workday/canvas-kit/pull/1268',
    'https://github.com/Workday/canvas-kit/pull/4114',
    '../open-questions.md',
  ]
---

# 0004: Breaking API changes only on prerelease/major

**Decision:** Breaking API changes (removed or renamed exports, changed prop defaults, altered
behavior) belong on `prerelease/major`, the next major. This is the default and the documented norm;
it is not a rule with a known, documented exception process.

What the sources say, without smoothing them over:

- [MAINTAINING.mdx § Branches](../../modules/docs/mdx/MAINTAINING.mdx): `prerelease/major` takes
  "major breaking changes"; `support` takes "no new features or breaking changes"; `master` takes
  "patches and small updates only."
- [AGENTS.md](../../AGENTS.md): breaking API changes "do not" go on `master`, they "belong on
  `prerelease/major` only," and `prerelease/minor` is for non-breaking features. It also says
  breaking changes outside `prerelease/major` "are rare."
- The [PR template](../../.github/PULL_REQUEST_TEMPLATE.md): "It is extremely rare to put breaking
  changes outside a `prerelease/major` branch."

So the sources agree that exceptions exist but are rare, and `AGENTS.md` also words the rule as
"only." Which sentence is authoritative, what would qualify as an exception, and who approves one is
not recorded.

**Why:** The nearest recorded reason is in `AGENTS.md` (added by
[#4114](https://github.com/Workday/canvas-kit/pull/4114), whose own description doesn't discuss
branching): Canvas Kit is consumed by many downstream applications, so "every public API change
affects downstream consumers," including "consumer apps that may be several major versions behind,"
and breaking changes therefore belong on `prerelease/major`. That is the repository's stated
rationale, not a recorded statement from whoever first set the rule. Whether semantic versioning or
the release automation also drove it is not recorded.

**Dates and attribution:** `decided-by: unknown` means no source names who decided. `date:` is
inferred, not a decision date: it is the merge date of
[#1268](https://github.com/Workday/canvas-kit/pull/1268) (2021-09-17), the earliest commit found
containing the PR template's "extremely rare" sentence. #1268's description says only that it
updates the template for "release automation"; it doesn't explain the sentence.

**Weighed:** Not recorded.

**Consequences:**

- A change that removes or renames an export, changes a default, or alters behavior should target
  `prerelease/major`, even if it seems small.
- This decision does not authorize a breaking change on `support`, `master` or `prerelease/minor`.
  If a change looks breaking and the target isn't `prerelease/major`, say so and ask a maintainer;
  don't conclude that it is a permitted exception. See [open-questions.md](../open-questions.md).
