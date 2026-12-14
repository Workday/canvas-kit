---
summary: Unstyled. Why an opt-in unstyled mode is wanted and what finishes the milestone.
updated: 2026-12-13
links:
  [
    'https://github.com/Workday/canvas-kit/issues/4272',
    'https://github.com/Workday/canvas-kit/milestone/35',
  ]
---

# Unstyled

**Epic:** [#4272](https://github.com/Workday/canvas-kit/issues/4272) · **Milestone:**
[35](https://github.com/Workday/canvas-kit/milestone/35) · **Base branch:** `prerelease/minor` if
spike [#4301](https://github.com/Workday/canvas-kit/issues/4301) finds the approach additive,
otherwise `prerelease/major`

First drafted from the epic text on 2026-12-11. Issue lists and statuses stay in the tracker.

## Why

Shared stencil specificity forces consumers to write overrides to win against Canvas Kit's styles.
This milestone adds an opt-in way to remove the visual styles, so consumers can style components
with Tailwind or CSS Modules. Styled stays the default, and behavior and accessibility are
unchanged. See [0010](../decisions/0010-style-with-createstyles-and-createstencil.md) and
[0014](../decisions/0014-extract-static-css-into-css-packages.md) for the styling model it builds
on.

## Why now

- **Recorded dependency:** the architecture spike
  [#4301](https://github.com/Workday/canvas-kit/issues/4301) comes first. It settles the state and
  SSR contract and whether the approach is additive, which decides the target branch.
- **Sequencing, from the owner:** this is the most pressing need, and the owner wants
  [repo-intelligence](repo-intelligence.md) to land first to make this work smoother. That is a
  sequencing choice, not a technical prerequisite. See [now.md](../now.md).
- **Not recorded:** any other schedule motivation, or an order against the remaining milestones.

## Done when

- The spike has produced a state/SSR contract and determined whether the approach is additive,
  which sets the target branch.
- Components can opt into unstyled mode, with styled still the default.
- Behavior and accessibility match the styled components.
- Tailwind and CSS Modules usage is supported and documented.

## Log

- 2026-12-11: page first drafted from the epic and milestone.
