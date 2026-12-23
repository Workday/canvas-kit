---
summary: Stencil pseudo-class selectors are paired with a class twin (&:hover, &.hover) so StaticStates and Chromatic can capture them.
status: accepted
decided-by: owner
date: 2026-08-03
updated: 2026-12-18
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
  ]
---

# 0016: Pair pseudo-class selectors with class twins

**Decision:** Pair hover, focus, active and disabled pseudo-selectors with a class twin, such as `'&:hover, &.hover'` or `'&:focus-visible, &.focus'` ([STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)).

**Why:** A visual snapshot can't trigger these states. `StaticStates` forces them with class names, so a selector without a twin can't be tested ([testing guide](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/TESTING.mdx#L352-L371)). The date is when the rule was added to `AGENTS.md` ([7bc8122](https://github.com/Workday/canvas-kit/commit/7bc812262707b293c8dc519f3c4284f60cdf16bc)).

**Weighed:** Not recorded.

**Consequences:** Stories opt in to Chromatic with `parameters: {chromatic: {disable: false}}`. No lint rule checks the pairing, so review does; see [open questions](../open-questions.md).
