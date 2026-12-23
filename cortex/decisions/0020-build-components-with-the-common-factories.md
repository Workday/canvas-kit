---
summary: Build components with the factories in `@workday/canvas-kit-react/common` instead of hand-rolling `forwardRef` and Context wiring.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/946"]
---

# 0020: Build components with the common factories

**Decision:** Build components with the factories in `@workday/canvas-kit-react/common` instead of hand-rolling `forwardRef` or model Context:

| Situation | Factory |
| --- | --- |
| Styled element with no shared state | `createComponent` |
| Root of a compound component | `createContainer` |
| Child that consumes the model | `createSubcomponent` |
| State plus events, guards and callbacks | `createModelHook` |
| Reusable element props and behavior | `createElemPropsHook`, `composeHooks` (module scope only) |

**Why:** The factories handle ref forwarding, `as`, display names, subcomponents and typing, and reduce boilerplate and mistakes ([guide](../../modules/docs/mdx/CREATING_COMPOUND_COMPONENTS.mdx), [components.ts](../../modules/react/common/lib/utils/components.ts)). Why Canvas Kit wrote its own factories, or made them required, isn't recorded ([#946](https://github.com/Workday/canvas-kit/pull/946) doesn't say). The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** Not recorded.

**Consequences:** A hand-written `forwardRef` needs a stated reason. What to do when a factory can't express something is in [open questions](../open-questions.md).
