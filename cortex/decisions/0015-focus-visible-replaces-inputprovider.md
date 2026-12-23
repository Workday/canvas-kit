---
summary: Focus styles use :focus-visible and browser heuristics; InputProvider and data-whatinput were removed in v14.
status: accepted
decided-by: owner
date: 2025-09-10
updated: 2026-12-18
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
    "https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible",
  ]
---

# 0015: :focus-visible replaces InputProvider and data-whatinput

**Decision:** v14 removed `InputProvider`. Focus styles use `:focus-visible`, and components don't use `data-whatinput` or remove the `:focus` outline without a `:focus-visible` replacement. Visible focus indicators are required by default ([API pattern guidelines](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L155)).

**Why:** `InputProvider` existed to style focus consistently while IE11 was supported. Without IE11, browser heuristics can decide ([v14 upgrade guide](../../modules/docs/mdx/14.0-UPGRADE-GUIDE.mdx)). The date is the [v14.0.0 release](https://github.com/Workday/canvas-kit/releases/tag/v14.0.0).

**Weighed:** Not recorded.

**Consequences:** Visual tests need a class twin for focus styles ([0016](0016-pair-pseudo-class-selectors-with-class-twins.md)). The deprecated `hideMouseFocus` and `mouseFocusBehavior` helpers still exist. On `support` at v15.1.24 the [guidelines](https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L159) still described `InputProvider`; see [open questions](../open-questions.md).
