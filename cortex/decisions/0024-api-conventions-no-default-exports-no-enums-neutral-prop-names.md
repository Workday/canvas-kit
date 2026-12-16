---
summary: Library code has no default exports and no TypeScript `enum`, and prop names don't repeat the component name or encode color, position, size or direction.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0024: API conventions: no default exports, no enums, neutral prop names

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** Three API conventions apply to library and component code:

1. **No default exports.** Export everything as a named export.
2. **No TypeScript `enum`.** Use disjoint string unions, or an `as const` object when an object of values is
   wanted.
3. **Prop names are neutral.** A prop name doesn't repeat the component name (`type`, not
   `buttonType`), and avoids names that encode color, position, size or direction (`blueIcon`,
   `leftIcon`, `mediumIcon`).

**Evidence that this is the rule, and how strong it is:**

- The rules are written in [API_PATTERN_GUIDELINES.mdx](https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx)
  on `support` (pinned to `ae62b8b94`, since the copy on `master` may differ), under Naming > Props, Naming > Enums, and Code Style > Exports. The same document
  opens with "This repo hasn't seen a full audit, so you may find examples that contradict these
  guidelines." It is a guideline, not a checked rule, and other parts of it are out of date: it
  recommends `styled` components, `defaultProps` and `InputProvider` patterns that the `master`
  maintainer guide now tells contributors to avoid. Treat each rule on its own merits and don't
  treat the page as current as a whole.
- The same three conventions are restated as current rules in the
  ["Component architecture" section of AGENTS.md at `63cf447c4`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L160-L163),
  which is on `master`, not `support`. That gives them current standing.
- **No lint rule enforces any of the three.** `eslint.config.js` on `support` has no rule for
  `enum`, default exports or prop naming.
- **The code has exceptions.** On `support` at `ae62b8b94`, `modules/react` source still contains 7 TS
  enums. Five are marked `@deprecated` (`StatusIndicatorType`, `StatusIndicatorEmphasis`,
  `BrandingColor`, `ContentDirection`, `SystemIconCircleSize`). `ErrorType` in
  [types.ts](../../modules/react/common/lib/types.ts) and `BreakpointKey` in
  [breakpoints.ts](../../modules/react/common/lib/theming/breakpoints.ts) are not. The only real default
  export in `react` source is the deprecated `styled` in
  [styled.ts](../../modules/react/common/lib/theming/styled.ts). (`modules/codemod` uses default exports
  because its transforms export one; this decision is about library and component code.)

**Why:** Recorded for two of the three, and not recorded for the third.

- **Enums:** "Enums have issues with overloading or extending. They are also more difficult to use and
  create a different experience from JavaScript. These union types also have a better autocomplete
  experience." (API_PATTERN_GUIDELINES.mdx.)
- **Color, position and size in prop names:** the doc gives examples. `blueIcon` "may not be blue to
  everyone" and changing colors is a breaking change; `leftIcon` stops making sense when RTL moves it
  or something is added to its left; `mediumIcon` breaks when a size is added between existing sizes.
- **Prop names that repeat the component name** (`type`, not `buttonType`): the rule is stated, with
  no reason. Why: not recorded.
- **Default exports:** the doc says "Avoid default exports" and links to an external article. It gives
  no reason of its own, so the project's reason isn't recorded. Why: not recorded in the repo.

**Weighed:** Not recorded for default exports and for repeated component names. For enums the doc names
the alternative that was kept (string unions, or `as const` objects). API_PATTERN_GUIDELINES.mdx also
describes `as const` objects with keys like `Button.Type.Primary` as acceptable, while the `master`
maintainer guide only says to use string unions, so whether `as const` enum-like objects are still
welcome isn't settled (see [open questions](../open-questions.md)).

**Consequences:** New props, exports and types follow the three conventions even though nothing fails
the build if they don't. Existing enums and the deprecated default export are legacy, and removing one
is a breaking change that needs an upgrade-guide entry. Nothing in the ESLint config enforces these
conventions, so they depend on review.
