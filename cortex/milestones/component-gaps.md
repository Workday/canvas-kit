---
summary: Component gaps. Why additive fixes are wanted and what finishes the milestone.
updated: 2026-12-13
links:
  [
    'https://github.com/Workday/canvas-kit/issues/4273',
    'https://github.com/Workday/canvas-kit/milestone/36',
  ]
---

# Component gaps

**Epic:** [#4273](https://github.com/Workday/canvas-kit/issues/4273) · **Milestone:**
[36](https://github.com/Workday/canvas-kit/milestone/36) · **Base branch:** `prerelease/minor`

First drafted from the epic text on 2026-12-11. Issue lists and statuses stay in the tracker.

## Why

Functionality gaps in the components get in the way of common patterns, so consumers resort to forks
or wrappers. This milestone closes them with additive fixes only.

## Why now

- **Recorded dependency:** the audit [#4313](https://github.com/Workday/canvas-kit/issues/4313)
  comes first and decides what the fixes are.
- **Not recorded:** why this is scheduled when it is, or an owner-confirmed order against the other
  milestones; see [now.md](../now.md).

## Done when

- The audit has confirmed each gap.
- Each fix is additive, with no breaking API change (see
  [0004](../decisions/0004-breaking-api-changes-only-on-prerelease-major.md)).
- Each fix has had a design check and a WAI-ARIA check.

## Log

- 2026-12-11: page first drafted from the epic and milestone.
