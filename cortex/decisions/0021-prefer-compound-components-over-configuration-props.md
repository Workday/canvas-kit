---
summary: Prefer compound components, where consumers compose subcomponents, over configuration components that take a single config object or many props.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0021: Prefer compound components over configuration props

**Decision:** Prefer compound components (`Tabs`, `Tabs.List`, `Tabs.Item`) that consumers arrange themselves over a single configuration interface such as `items={[...]}` with `*Props` escape hatches. Apps that want a terse API wrap the compound component.

**Why:** Configuration components control the markup, so changing attributes, styles or structure needs more props or a library change, and the API bloats. Compound components cost more code but give consumers the elements directly ([Compound Components](../../modules/docs/mdx/COMPOUND_COMPONENTS.mdx)). The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** Configuration components: terser and popular, but rigid.

**Consequences:** This is a stated preference, not a ban. Where a configuration API is acceptable is in [open questions](../open-questions.md).
