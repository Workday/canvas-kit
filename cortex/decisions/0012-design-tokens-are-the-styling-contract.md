---
summary: Styles take their values from @workday/canvas-tokens-web, preferring system tokens, and don't hardcode values a token covers.
status: proposed
decided-by: not recorded
date: 2024-05-22
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
  ]
---

# 0012: Design tokens from @workday/canvas-tokens-web are the styling contract

**Decision:** Visual values in Canvas Kit styles come from `@workday/canvas-tokens-web`, not from ad
hoc values. Prefer `system` tokens (semantic and themeable). Use `base` only when no semantic token
fits, and treat `brand` as the keys for setting a theme rather than for styling. Don't hardcode a
color or spacing value that a token already covers; if a one-off value has no token, say so
explicitly. Consume whole type levels (`...system.type.body.md`) instead of individual font
properties, and let the styling utilities wrap tokens instead of writing `var(...)` by hand. Both
[AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md)
("Design tokens are the styling contract") and
[STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)
state this.

**Why:** Two sources give reasons for moving to the tokens, both about the token package itself:

- The [v11 upgrade guide](../../modules/docs/mdx/11.0-UPGRADE-GUIDE.mdx) says the new tokens take
  advantage of CSS variables and "provide semantic tokens that can translate to theming components",
  and that theming was "at the top of our minds". From v11 components require
  `@workday/canvas-tokens-web` to be installed, because v10 had provided fallbacks.
- The [Token Migration Overview](../../modules/docs/mdx/tokens/TokenMigrationOverview.mdx) lists the
  benefits as better performance (CSS variables avoid Emotion's dynamic styling cost), enhanced
  theming (system and brand tokens are semantic and themeable), cross-platform consistency (one
  source of truth across web, iOS and Android), and future-proofing. It sets the hierarchy as base
  ("use sparingly"), system ("use these in most cases") and brand (tenant customization).

No source gives a separate reason for the "never hardcode" rule. It follows from these benefits, but
that link isn't written down. The v14 guide
[deprecated the old JS tokens](../../modules/docs/mdx/14.0-UPGRADE-GUIDE.mdx) from
`@workday/canvas-kit-react/tokens` in favor of `@workday/canvas-tokens-web`.

**Date note:** `date:` is the publish date of
[v11.0.0](https://github.com/Workday/canvas-kit/releases/tag/v11.0.0), whose upgrade guide made
`@workday/canvas-tokens-web` required. It is only the earliest sourced trace, not a recorded
decision date, and it does not mean the owner approved this decision. Attribution is not recorded.

**Weighed:** not recorded.

**Consequences:** Components depend on the consumer installing `@workday/canvas-tokens-web` (see the
"My Styles Seem Broken?" troubleshooting entry in the v11 guide). Library code has an extra rule
about legacy token paths; see [0013](0013-library-code-prefers-system-legacy-tokens.md).
