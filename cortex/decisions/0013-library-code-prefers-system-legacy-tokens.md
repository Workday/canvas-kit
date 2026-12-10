---
summary: Library source under modules/**/lib/** uses system.legacy.* tokens when a legacy counterpart exists, so components work with older token package versions.
status: proposed
decided-by: not recorded
date: 2026-08-05
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/issues/4123",
    "https://github.com/Workday/canvas-kit/pull/4124",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
  ]
---

# 0013: Library code prefers system.legacy tokens

**Decision:** In Canvas Kit library source (`modules/**/lib/**`), use `system.legacy.*` tokens (and
`base.legacy`, `brand.legacy` where they apply) for any token that has a legacy equivalent. Outside
`lib/` (stories, examples, docs, consumer apps), prefer the non-legacy `system.*` tokens. When adding
styles in a `lib/` file, check whether the non-legacy token has a `system.legacy.*` counterpart and
use that path if it does. This is the maintainer rule in
[STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)
and the "Don't" list in
[AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md).

**Why:** STYLE.md says the `legacy` namespace "carries `var()` fallbacks to deprecated CSS variables so
components keep working when consumers are on older `@workday/canvas-tokens-web` versions", so
published components "must not assume consumers have migrated to the latest token names". The
issue that added this rule, [#4123](https://github.com/Workday/canvas-kit/issues/4123), says the same
in fewer words: STYLE.md told contributors not to use legacy tokens, "but we still need it while we
support different token versions". It was fixed by PR
[#4124](https://github.com/Workday/canvas-kit/pull/4124), merged 2026-08-05, whose description doesn't
add anything further. The [v14 upgrade guide](../../modules/docs/mdx/14.0-UPGRADE-GUIDE.mdx) is
consistent with this: it says tokens v3 is backwards compatible with older Canvas Kit versions and
that upgrading the tokens package is recommended but "not required".

**Date note:** `date:` is the day PR [#4124](https://github.com/Workday/canvas-kit/pull/4124) merged
and issue [#4123](https://github.com/Workday/canvas-kit/issues/4123) was opened, the earliest
sourced trace of the written rule. It is only the earliest sourced trace, not a recorded decision
date, and it does not mean the owner approved this decision. Attribution is not recorded.

**Weighed:** not recorded.

**Consequences:** The `legacy` namespace is a maintainer-only compatibility path. It is not a
shortcut for app authors, and new example or app code shouldn't use it just because components do.
The [v16 upgrade guide](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/16.0-UPGRADE-GUIDE.mdx)
lists many component changes that use `system.legacy.*`, and also lists Canvas Tokens v4.4.0 under
"What You Need". Which token versions the legacy paths must still cover, and when the legacy
namespace can be dropped, aren't recorded; see [open-questions.md](../open-questions.md).
