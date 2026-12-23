---
summary: Build lists, menus, tabs, segmented controls and grids on the collection system instead of hand-rolling selection, roving tabindex or list keyboard handling.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/1547"]
---

# 0022: Build lists, menus, tabs and grids on the collection system

**Decision:** Lists, menus, tabs, segmented controls and grids build on `@workday/canvas-kit-react/collection`, without hand-rolled selection, roving tabindex or list keyboard handling ([maintainer guide](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L164-L168)).

**Why:** Partly recorded. These components share behavior, and roving tabindex is a well-supported way to meet accessibility requirements ([Collection](../../modules/react/collection/stories/mdx/Collection.mdx)). Why Canvas Kit built its own system ([#1547](https://github.com/Workday/canvas-kit/pull/1547)), or made it mandatory, isn't recorded. The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** Not recorded.

**Consequences:** `Tabs`, `Menu` and `SegmentedControl` already use it; no component used `useGridModel` at v15.1.24. What counts as a list, and what to do when the system can't express a need, is in [open questions](../open-questions.md).
