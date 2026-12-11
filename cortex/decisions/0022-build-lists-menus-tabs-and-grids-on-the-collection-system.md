---
summary: Build lists, menus, tabs, segmented controls and grids on the collection system instead of hand-rolling selection, roving tabindex or list keyboard handling.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/1547"]
---

# 0022: Build lists, menus, tabs and grids on the collection system

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** A component that is a list, menu, tabs, segmented control or grid extends the collection
system in `@workday/canvas-kit-react/collection` (`useListModel`, `useGridModel`,
`useOverflowListModel`, and the item hooks such as `useListItemRegister`, `useListItemRovingFocus` and
`useListItemSelect`). Don't hand-roll selection, roving tabindex or list keyboard handling.

**Evidence that this is the rule:** The strength differs by source.

- **The prohibition is only on `master`.** "Lists, menus, tabs, segmented controls, and grids extend
  the collection system ... Do not hand-roll selection, roving tabindex, or list keyboard handling" is
  in the [maintainer guide at `63cf447c4`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L164-L168).
  No doc on `support` says this.
- **`support` docs only describe and recommend.**
  [Collection.mdx](../../modules/react/collection/stories/mdx/Collection.mdx) says the collection
  system is "a system of models and behaviors for creating lists and grids", that `Tabs` and `Menu`
  use it, and that it "should be used if a component doesn't already exist to satisfy your needs".
- **The code agrees for lists, menus, tabs and segmented controls.** `Tabs`, `Menu` and
  `SegmentedControl` import from `@workday/canvas-kit-react/collection` in
  `modules/react/{tabs,menu,segmented-control}/lib`.
- **Grids are not yet used.** On `support` at `ae62b8b94`, `useGridModel` is defined in
  [useGridModel.ts](../../modules/react/collection/lib/useGridModel.ts) and documented in
  Collection.mdx, but no component in `lib` source uses it. For grids this is a rule for future
  components, not a description of existing ones.

**Why:** Partly recorded; the strongest part is about reuse, not about why the rule is mandatory.

- Shared behavior: Collection.mdx says that `Tabs` and `Menu` look very different but "much of the
  behavior is shared". [COMPOUND_COMPONENTS.mdx](../../modules/docs/mdx/COMPOUND_COMPONENTS.mdx) says the same of
  tabs and a dropdown menu, which both use a cursor model for keyboard navigation "even though the
  UI looks very different".
- Roving tabindex: Collection.mdx calls it "a well-supported way to accomplish accessibility
  requirements for focusing items within a list". This supports using the shared implementation, but the
  doc doesn't connect it to a ban on hand-rolling.
- The change that added the system,
  [#1547 "Add collection system"](https://github.com/Workday/canvas-kit/pull/1547) (2022-05-13), says it
  "adds models and elemProps hooks to help create components like tables, menus, selects, etc." That
  describes what it is for. It doesn't say why the project built its own rather than adopting another
  approach.

Not recorded: why the project built its own collection system, who made hand-rolling off limits, and
when it became a rule rather than a recommendation.

**Weighed:** Not recorded.

**Consequences:** A new list-like or grid-like component starts from the collection system and its item
hooks, and pairs with [0020](0020-build-components-with-the-common-factories.md) for the component
itself. Old names in COMPOUND_COMPONENTS.mdx (`CursorModel`, `useKeyboardCursor`, `useRovingFocus`)
are illustrative and don't match the current hook names (`useCursorListModel`,
`useListItemRovingFocus`), so read the collection source for the real API. What counts as "a list"
for this rule, and what to do when the collection system can't express a need, aren't recorded (see
[open questions](../open-questions.md)).
