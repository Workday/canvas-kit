---
summary: Stencil pseudo-class selectors are paired with a class twin (&:hover, &.hover) so StaticStates and Chromatic can capture them.
status: proposed
decided-by: not recorded
date: 2026-08-03
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx",
  ]
---

# 0016: Pair pseudo-class selectors with class twins

**Decision:** When a stencil or style uses a hover, focus, active or disabled pseudo-selector, pair it
with a class twin so visual testing can capture it: `'&:hover, &.hover'`,
`'&:focus-visible, &.focus'`, `'&:disabled, &.disabled'`. The rule is stated in
[AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md)
(Testing, "Visual") and
[STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)
(Stencil rules), and
[API_PATTERN_GUIDELINES.mdx](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L155)
at the same commit (`63cf447c4`, `master`) applies it to focus with `'&:is(.focus, :focus-visible)'`.

**Why:** The [testing guide](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/TESTING.mdx#L352-L371) at `63cf447c4` says "Not all visual states are
application states (E.g. `focus`, `hover`, and `active` on a button element)", so a visual snapshot
can't reach them by rendering alone. `StaticStates` turns pseudo-selectors into CSS class names
(`:focus` becomes `.focus`) and a class name is added to the component, which "allows visual
styling, like focus rings, to be tested automatically". AGENTS.md and STYLE.md name this purpose as
Chromatic and static-state testing. A pseudo-selector without a class twin can't be forced on in
that wrapper.

The sources don't say why the twin class names are `hover`, `focus`, `active` and `disabled`, other
than that this is the `StaticStates` mapping.

**Date note:** `date:` is the date of commit
[`7bc8122627`](https://github.com/Workday/canvas-kit/commit/7bc812262707b293c8dc519f3c4284f60cdf16bc),
which first added the class-twin rule to AGENTS.md. `StaticStates` itself predates it. It is only
the earliest sourced trace, not a recorded decision date, and it does not mean the owner approved
this decision. Attribution is not recorded.

**Weighed:** not recorded.

**Consequences:** Each interactive-state style needs both selectors, which makes style objects
longer. Chromatic is off by default, so a story opts in with `parameters: {chromatic: {disable:
false}}` per AGENTS.md. No lint rule for this pairing was found: the custom rules in
`utils/custom-lint-rules` only cover imports. So it appears to be enforced in review; see
[open-questions.md](../open-questions.md). Focus styles also follow
[0015](0015-focus-visible-replaces-inputprovider.md).
