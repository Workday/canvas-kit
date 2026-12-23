---
summary: Library code has no default exports and no TypeScript `enum`, and prop names don't repeat the component name or encode color, position, size or direction.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0024: API conventions: no default exports, no enums, neutral prop names

**Decision:** No default exports and no TypeScript `enum` (use string unions) in library code. Prop names don't repeat the component name (`type`, not `buttonType`) or encode color, position, size or direction (`leftIcon`).

**Why:** Enums are hard to extend and use, and unions autocomplete better. Names that encode appearance break when the color, layout or size scale changes ([API pattern guidelines](https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx)). No reason is recorded for the default export or repeated name rules. The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** For enums, string unions or `as const` objects. Whether `as const` enum-like objects are still welcome is in [open questions](../open-questions.md).

**Consequences:** No lint rule enforces these, so review does. Some enums and a deprecated default export remain; removing one is a breaking change.
