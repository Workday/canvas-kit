---
summary: Styles take their values from @workday/canvas-tokens-web, preferring system tokens, and don't hardcode values a token covers.
status: accepted
decided-by: owner
date: 2024-05-22
updated: 2026-12-22
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
  ]
---

# 0012: Design tokens from @workday/canvas-tokens-web are the styling contract

**Decision:** Visual values that a token covers come from `@workday/canvas-tokens-web`, not hardcoded values. A one-off value with no matching token is allowed when the author says so. Prefer `system` tokens, use `base` only when no semantic token fits, and keep `brand` for theming. Use whole type levels (`...system.type.body.md`) and the styling utilities in place of hand-written `var(...)` ([STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)).

**Why:** Tokens as CSS variables perform better than Emotion's dynamic styling, can be themed through semantic tokens, and give web, iOS and Android one source of truth ([Token Migration Overview](../../modules/docs/mdx/tokens/TokenMigrationOverview.mdx), [v11 upgrade guide](../../modules/docs/mdx/11.0-UPGRADE-GUIDE.mdx)). The date is the [v11.0.0 release](https://github.com/Workday/canvas-kit/releases/tag/v11.0.0), which made the tokens package required.

**Weighed:** Not recorded.

**Consequences:** Consumers must install the tokens package. Library code follows the same rule ([0013](0013-library-code-uses-system-tokens.md)).
