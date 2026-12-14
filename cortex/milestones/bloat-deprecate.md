---
summary: Bloat, deprecate. Why deprecations come before removal and what finishes it.
updated: 2026-12-13
links:
  [
    'https://github.com/Workday/canvas-kit/issues/4270',
    'https://github.com/Workday/canvas-kit/milestone/33',
  ]
---

# Bloat: deprecate

**Epic:** [#4270](https://github.com/Workday/canvas-kit/issues/4270) · **Milestone:**
[33](https://github.com/Workday/canvas-kit/milestone/33) · **Base branch:** `prerelease/minor`

First drafted from the epic text on 2026-12-11. Issue lists and statuses stay in the tracker.

## Why

Deprecated surfaces cost maintenance and confuse consumers who can't tell what to use. This
milestone marks them deprecated in v16, with upgrade-guide entries, and ships v17 codemods, so
consumers have time to migrate before anything is removed. API and behavior are preserved: nothing
breaks here, which is why it fits on `prerelease/minor` (see
[0004](../decisions/0004-breaking-api-changes-only-on-prerelease-major.md) and
[Deprecations](../../modules/docs/mdx/MAINTAINING.mdx)).

## Why now

- **Recorded dependency:** [bloat-remove](bloat-remove.md) removes what this milestone deprecates,
  and the epic frames the deprecation period as the migration window before breaking removals.
  Deprecate before remove is documented.
- **Not recorded:** why this runs now rather than later, or its order against the other milestones.
  No owner-confirmed full ordering exists; see [now.md](../now.md).

## Done when

- The agreed surfaces are deprecated in v16, following the Deprecations process in
  `MAINTAINING.mdx`.
- Upgrade guidance and v17 codemods exist so consumers can migrate before removal.
- Public API and runtime behavior are unchanged.

## Log

- 2026-12-11: page first drafted from the epic and milestone.
