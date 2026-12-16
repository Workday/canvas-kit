---
summary: Canvas Kit styles components with createStyles and createStencil instead of Emotion's styled() and runtime styles.
status: proposed
decided-by: not recorded
date: 2023-06-21
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/discussions/2265",
    "https://github.com/Workday/canvas-kit/pull/2273",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
  ]
---

# 0010: Style with createStyles and createStencil instead of Emotion's runtime

**Decision:** Canvas Kit components are styled with `createStyles` (static styles) and `createStencil`
(styles that vary by prop) from `@workday/canvas-kit-styling`, applied through the `cs` prop or
`handleCsProp`. New code does not use Emotion's `styled()`, the `css` prop, or style functions that
change per render. Style definitions live at module scope so the build can compile them statically.
[STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)
says to treat existing `styled()` code as legacy and not to migrate it as a drive-by.

**Why:** The reasons below are recorded in the sources; the decision itself has no recorded decision
date or decider. It was first announced in the
[v10 upgrade guide](../../modules/docs/mdx/10.0-UPGRADE-GUIDE.mdx) (PR
[#2273](https://github.com/Workday/canvas-kit/pull/2273)), and the
[Future of styling discussion](https://github.com/Workday/canvas-kit/discussions/2265) (opened
2023-06-21 by a maintainer) gives the reasoning:

- Emotion's runtime serializes and hashes styles on render. A style with a new hash injects a new
  stylesheet, which invalidates the browser's selector cache. The discussion measured about 1ms
  against 80ms style recalculation on a page with 2,000 elements and 5,000 selector rules.
- Workday had recently dropped IE11 support, which made CSS custom properties available. Dynamic
  values can then be CSS variables set on the element, and variants can be modifier classes, so
  rendering never injects a stylesheet.
- The discussion says that with Emotion's "rocky future" the goal was to move off Emotion
  incrementally, and to keep the parts of Emotion the team liked (object styles, collocated styles,
  SSR, theming through CSS variables). See the
  [Why Canvas Styling](../../modules/styling/stories/mdx/WhyCanvasStyling.mdx) guide.
- Stencils are described as "the reusable primitive of components" with `vars`, `base`, `modifiers`,
  `parts` and `compound` (see [Stencils.mdx](../../modules/styling/stories/mdx/Stencils.mdx)). The
  sources don't record why stencils replaced the earlier `createModifiers` API from the discussion.
  The [v11 upgrade guide](../../modules/docs/mdx/11.0-UPGRADE-GUIDE.mdx) introduces them as the
  "new styling API".

**Date note:** `date:` is the day maintainer discussion
[#2265](https://github.com/Workday/canvas-kit/discussions/2265) was opened, the earliest sourced
trace of this reasoning. PR [#2273](https://github.com/Workday/canvas-kit/pull/2273), which added
the styling package, merged 2023-10-17. It is only the earliest sourced trace, not a recorded
decision date, and it does not mean the owner approved this decision. Attribution is not recorded.

**Weighed:** The discussion says Linaria, Compiled, Panda CSS and Vanilla Extract were evaluated and
"none of those solutions solved all that we wanted". In a comment on that discussion, a maintainer
says Vanilla Extract was rejected because it requires a bundler plugin in every consuming app, "too
much of a lift", and accepts the cost of requiring TypeScript for the static parser and a slower
parse. See the [comment](https://github.com/Workday/canvas-kit/discussions/2265#discussioncomment-7041255).

**Consequences:** `createStyles` and `createStencil` are the styling path for library code. Style
props and `styled()` still work but are legacy; see [0011](0011-deprecate-style-props-and-discourage-box.md).
Mixing `styled()` or the `css` prop with `createStyles` in the same tree still invalidates the
selector cache, per the Why Canvas Styling guide. Static CSS extraction depends on this model; see
[0014](0014-extract-static-css-into-css-packages.md).
