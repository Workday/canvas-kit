---
summary: Style props are deprecated since v14.1; Box, Flex and Grid are not formally deprecated but aren't used as the styling primitive in new code.
status: proposed
decided-by: not recorded
date: 2025-10-29
updated: 2026-12-10
links:
  [
    "https://github.com/Workday/canvas-kit/discussions/2265",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md",
    "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md",
  ]
---

# 0011: Deprecate style props; don't use Box, Flex and Grid as a styling shortcut

**Decision:** Style props (`padding="s"`, `depth={1}`, `backgroundColor="frenchVanilla100"`, and the
rest) are deprecated as of Canvas Kit v14.1, and `styled()` is deprecated as a direction. They keep
working: removal is "not immediate". New code styles with the `cs` prop using `createStyles` or
`createStencil` ([0010](0010-style-with-createstyles-and-createstencil.md)). The `Box`, `Flex` and
`Grid` components themselves are **not formally deprecated**. The maintainer guidance is to not use
them (or `Stack`, `HStack`, `VStack`) in new code, and to render a semantic element or use
`createComponent` with a stencil instead. `Stack`, `HStack` and `VStack` were removed in v9 per
[STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md).

**Why:** The [Style Props Deprecation Overview](../../modules/docs/mdx/style-props/stylePropsMigrationOverview.mdx)
gives these goals: reduce runtime overhead by removing Emotion's runtime from `@emotion/react`;
promote prescriptive, opinionated styling across Workday; enable static CSS compilation; support new
design tokens and CSS variables; ensure proper style merging and stable selector behavior; and
support compound styles, modifiers and `data-part`. It adds that Emotion injects styles at runtime,
"causing costly re-renders and cache invalidations". The
[Why Canvas Styling](../../modules/styling/stories/mdx/WhyCanvasStyling.mdx) guide says style props
"force Emotion's dynamic rendering", so they lose the benefit of `createStyles`. The
[style props docs](../../modules/docs/mdx/style-props/STYLE_PROPS.mdx) point to the `14.1` codemod
for migrating to `cs`. The [v11 upgrade guide](../../modules/docs/mdx/11.0-UPGRADE-GUIDE.mdx) had
already said support for style props "will eventually be removed".

The sources don't give a separate reason for steering new code away from `Box`, `Flex` and `Grid`.
The `Box`, `Flex` and `Grid` Storybook pages carry a banner saying their content "may be outdated"
and to prefer `createStyles` or `createStencil`. [AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md)
lists them under "Don't" for new code without giving a reason. The likely link is that their
primary API is style props, but no source says so.

**Date note:** `date:` is the publish date of
[v14.1.0](https://github.com/Workday/canvas-kit/releases/tag/v14.1.0), the version the style props
overview says introduced the deprecation. It is only the earliest sourced trace, not a recorded
decision date, and it does not mean the owner approved this decision. Attribution is not recorded.

**Weighed:** not recorded.

**Consequences:** Existing style-prop and `Box` code is legacy; don't imitate it and don't migrate it
as a drive-by. The v14.1 codemod migrates style props to `cs`
([codemod docs](../../modules/docs/mdx/style-props/stylePropsMigrationCodemod.mdx)). Issue
[#4277](https://github.com/Workday/canvas-kit/issues/4277) describes `Box`/`Flex`/`Grid` as
deprecated in v14.1. At `master` `63cf447c4` (v16.2.28) and at the `support` v15.1.24 release commit
`ae62b8b94`, `Box`, `Flex` and `Grid` carry no `@deprecated` tag, though `boxStyleFn` and the
style-prop utilities in `modules/react/layout/lib` do
([`Box.tsx` at `63cf447c4`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/react/layout/lib/Box.tsx)).
So the exact status is an open question; see [open-questions.md](../open-questions.md).
