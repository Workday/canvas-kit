---
summary: Bloat, remove. Why deprecated surfaces leave in v17 and what finishes the milestone.
updated: 2026-12-22
links:
  [
    'https://github.com/Workday/canvas-kit/issues/4271',
    'https://github.com/Workday/canvas-kit/milestone/34',
  ]
---

# Bloat: remove

**Epic:** [#4271](https://github.com/Workday/canvas-kit/issues/4271) · **Milestone:**
[34](https://github.com/Workday/canvas-kit/milestone/34) · **Base branch:** `prerelease/major`

First drafted from the epic text on 2026-12-11. Issue lists and statuses stay in the tracker.

## Why

Removing the deprecated surfaces simplifies the library, its docs and its catalogs. The removals are
breaking, so they land only on `prerelease/major` (see
[0004](../decisions/0004-breaking-changes-target-prerelease-major.md)).

## Why now

- **Recorded dependency:** surfaces are removed only after [bloat-deprecate](bloat-deprecate.md) has
  deprecated them and given consumers time to migrate. Deprecate before remove is documented.
- **Not recorded:** why removal is scheduled when it is, or an owner-confirmed order against the
  other milestones; see [now.md](../now.md).
- **Deferred, not scheduled here:** the timing of font removal. The v16 upgrade guide sets `ExpressiveIcon` removal for v17. Style props
  ([0011](../decisions/0011-deprecate-style-props-and-discourage-box.md)) and layout components are
  separate decisions, not part of this milestone.

## Done when

- A v17 upgrade guide documents each removal.
- Migrations and codemods exist where the change is mechanical.
- Tests, stories and catalogs no longer reference the removed surfaces.

## Log

- 2026-12-11: page first drafted from the epic and milestone.
