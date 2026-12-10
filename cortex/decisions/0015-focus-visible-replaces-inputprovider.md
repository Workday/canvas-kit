---
summary: Focus styles use :focus-visible and browser heuristics; InputProvider and data-whatinput were removed in v14.
status: proposed
decided-by: not recorded
date: 2025-09-10
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
    "https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
    "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible",
  ]
---

# 0015: :focus-visible replaces InputProvider and data-whatinput

**Decision:** Canvas Kit removed `InputProvider` (and its use in `CanvasProvider`) in v14. Focus
styles now use the `:focus-visible` pseudo-selector, so browser heuristics decide when an element
shows a focus indicator. Components don't use `data-whatinput` selectors or remove the outline on
`:focus` without a `:focus-visible` replacement. Visible focus indicators are required by default.
The rule is written in
[AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L200-L203)
at `63cf447c4` ("Focus management": visible focus indicators are required by default; use
`:focus-visible`; "Never remove `outline` on `:focus` without a `:focus-visible` replacement"; "Do
not use `data-whatinput` or `InputProvider` (removed in v14)") and repeated in its
[Quick reference](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L430-L432), and in the
[Focus indicators](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L155)
section of `API_PATTERN_GUIDELINES.mdx` at the same commit. The v14 guide tells consumers to use
`:focus-visible` for their own focus styles.

**Why:** The [v14 upgrade guide](../../modules/docs/mdx/14.0-UPGRADE-GUIDE.mdx) says the provider
"was needed when we still supported IE11 to ensure we could be consistent on styling based on user
input events". Since dropping that support and moving to `:focus-visible`, "we no longer need this
provider", and the team now lets browser heuristics decide.

**Date note:** `date:` is the publish date of
[v14.0.0](https://github.com/Workday/canvas-kit/releases/tag/v14.0.0), whose upgrade guide records
the `InputProvider` removal. It is only the earliest sourced trace, not a recorded decision date,
and it does not mean the owner approved this decision. Attribution is not recorded.

**Weighed:** not recorded.

**Consequences:** Static-state visual tests need a class twin for focus styles, such as
`'&:focus-visible, &.focus'`; see [0016](0016-pair-pseudo-class-selectors-with-class-twins.md). The
deprecated helpers `hideMouseFocus` and `mouseFocusBehavior` still exist in
`modules/react/common/lib/styles/hideMouseFocus.ts` with `@deprecated` notes pointing to
`:focus-visible`; when they're removed isn't recorded. Historically, `API_PATTERN_GUIDELINES.mdx` at
the `support` v15.1.24 release commit
[`ae62b8b94`](https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L159)
still had an "Input Provider" section telling components to support `InputProvider` and showing a
`data-whatinput` example, which contradicts this decision. `master` at `63cf447c4` replaced it with
the Focus indicators section. Whether `support` has since been updated wasn't checked; see
[open-questions.md](../open-questions.md).
