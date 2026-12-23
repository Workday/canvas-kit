---
summary: Canvas Kit styles components with createStyles and createStencil instead of Emotion's styled() and runtime styles.
status: accepted
decided-by: owner
date: 2023-06-21
updated: 2026-12-18
links:
  [
    "https://github.com/Workday/canvas-kit/discussions/2265",
    "https://github.com/Workday/canvas-kit/pull/2273",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
  ]
---

# 0010: Style with createStyles and createStencil instead of Emotion's runtime

**Decision:** Components are styled with `createStyles` (static) and `createStencil` (varies by prop) from `@workday/canvas-kit-styling`, applied through the `cs` prop or `handleCsProp`. New code doesn't use `styled()`, the `css` prop or per-render style functions. Existing `styled()` code is legacy and isn't migrated as a drive-by ([STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)).

**Why:** Emotion's runtime hashes styles on render, and each new stylesheet invalidates the browser's selector cache (about 1ms against 80ms of style recalculation in the measured case). CSS variables and modifier classes avoid that, and moving off Emotion incrementally was also a goal ([Future of styling](https://github.com/Workday/canvas-kit/discussions/2265), [Why Canvas Styling](../../modules/styling/stories/mdx/WhyCanvasStyling.mdx)). Why stencils replaced the proposed `createModifiers` isn't recorded. The date is when that discussion opened.

**Weighed:** Linaria, Compiled, Panda CSS and Vanilla Extract didn't solve everything needed. Vanilla Extract would have required a bundler plugin in every consuming app ([maintainer comment](https://github.com/Workday/canvas-kit/discussions/2265#discussioncomment-7041255)).

**Consequences:** Mixing `styled()` or `css` with `createStyles` in one tree still invalidates the selector cache. Static CSS extraction depends on this model ([0014](0014-extract-static-css-into-css-packages.md)).
