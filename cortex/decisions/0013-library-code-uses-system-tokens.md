---
summary: Library code uses the same system, base and brand tokens as everything else; the legacy namespace is gone.
status: accepted
decided-by: owner
date: 2026-12-17
updated: 2026-12-23
links: ["https://github.com/Workday/canvas-kit/pull/4266", "https://github.com/Workday/canvas-kit/pull/4124", "../../STYLE.md"]
---

# 0013: Library code uses the system tokens

**Decision:** Library source uses `system.*`, `base.*` and `brand.*` tokens, the same as stories and apps. It doesn't use `system.legacy.*` ([STYLE.md](../../STYLE.md#design-tokens)).

**Why:** [#4266](https://github.com/Workday/canvas-kit/pull/4266) moved components to the tokens package that carries dark mode and dropped the fallbacks for older token names. Before that, library code used the legacy paths so it kept working with older tokens packages ([#4124](https://github.com/Workday/canvas-kit/pull/4124)). The date is when #4266 merged.

**Weighed:** Not recorded.

**Consequences:** Components no longer fall back to old token names, so consumers need a current tokens package.
