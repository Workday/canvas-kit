---
summary: Style props are deprecated since v14.1; Box, Flex and Grid are not formally deprecated but aren't used as the styling primitive in new code.
status: accepted
decided-by: owner
date: 2025-10-29
updated: 2026-12-18
links:
  [
    "https://github.com/Workday/canvas-kit/discussions/2265",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
  ]
---

# 0011: Deprecate style props; don't use Box, Flex and Grid as a styling shortcut

**Decision:** Style props are deprecated as of v14.1 and `styled()` is deprecated as a direction; both keep working, and removal is "not immediate". `Box`, `Flex` and `Grid` are not formally deprecated, but new code renders a semantic element or uses `createComponent` with a stencil instead ([STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md)).

**Why:** The [deprecation overview](../../modules/docs/mdx/style-props/stylePropsMigrationOverview.mdx) gives these goals: less Emotion runtime overhead, static CSS compilation, prescriptive styling, support for CSS variable tokens, and stable style merging. No source gives a separate reason for avoiding `Box`, `Flex` and `Grid`. The date is the [v14.1.0 release](https://github.com/Workday/canvas-kit/releases/tag/v14.1.0).

**Weighed:** Not recorded.

**Consequences:** Existing style-prop code is legacy, and the [14.1 codemod](../../modules/docs/mdx/style-props/stylePropsMigrationCodemod.mdx) migrates it to `cs`. [#4277](https://github.com/Workday/canvas-kit/issues/4277) calls `Box`, `Flex` and `Grid` deprecated, but the code doesn't tag them; see [open questions](../open-questions.md).
