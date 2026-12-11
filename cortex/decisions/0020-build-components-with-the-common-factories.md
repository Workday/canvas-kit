---
summary: Build components with the factories in `@workday/canvas-kit-react/common` instead of hand-rolling `forwardRef` and Context wiring.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/946"]
---

# 0020: Build components with the common factories

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** Build Canvas Kit components with the factory functions exported from
`@workday/canvas-kit-react/common`, and don't hand-roll `React.forwardRef` or model Context wiring:

| Situation | Factory |
| --- | --- |
| A styled element with no behavior and no shared state | `createComponent` |
| The root of a compound component, which owns or provides a model | `createContainer` |
| A child of a compound component, which consumes the model | `createSubcomponent` |
| State plus events, with guards and callbacks | `createModelHook` |
| Reusable prop and behavior logic applied to an element | `createElemPropsHook` (and `composeHooks`) |

**Evidence that this is the rule:**

- The factories are the documented way to build a component in
  [CREATING_COMPOUND_COMPONENTS.mdx](../../modules/docs/mdx/CREATING_COMPOUND_COMPONENTS.mdx), which
  builds a `Disclosure` first by hand and then converts it to each factory.
- On `support`, the source of truth for how they behave is their JSDoc in
  [components.ts](../../modules/react/common/lib/utils/components.ts) and
  [models.ts](../../modules/react/common/lib/utils/models.ts).
- It is the practice in the code. As of `support` at `ae62b8b94`, 93 `modules/react/*/lib` files use
  `createComponent`, 92 use `createContainer` or `createSubcomponent`, and 28 use
  `createModelHook` (counts include the files that define the factories). The only hand-written `forwardRef` in `lib` source across `react`,
  `preview-react` and `labs-react` is [Popper.tsx](../../modules/react/popup/lib/Popper.tsx) (the
  other match is the `createComponent` implementation itself).
- The explicit instruction to avoid hand-rolling, the rule that `createElemPropsHook` and
  `composeHooks` are hoisted to module scope, and the rule not to declare `children`, `model`, `ref`
  or `as` on Props appear in the maintainer guide on `master`, not in any doc on `support`: see the
  ["Component architecture" section of AGENTS.md at `63cf447c4`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L135-L172).
  The hoisting rule is also in CREATING_COMPOUND_COMPONENTS.mdx ("Note: We should never use
  `createElemPropsHook` or `composeHooks` inside a render function as that would be slower").

**Why:** The recorded reason is that the factories remove boilerplate and mistakes. This is what the
sources say, in their own words:

- `createComponent` "enforces React ref forwarding, `as` prop, display name, and sub-components, and
  handles proper typing without much boiler plate" (JSDoc in `components.ts`).
- `createModelHook` exists to "reduce boilerplate and reduce the possibility of making mistakes", and
  gives every event its `should<Event>` guard and `on<Event>` callback (CREATING_COMPOUND_COMPONENTS.mdx).
- Without `createContainer` and `createSubcomponent`, supporting `model`, `ref`, `as` and extra props
  "gets very complicated" (same doc).
- `createElemPropsHook` merges props with `mergeProps` for you, so hooks only describe the props they add
  (same doc).

This is evidence of why the factories are good to use. It is not a recorded reason for why the project
wrote its own factories, or why they became required. The original change,
[#946 "Add compound component utility functions"](https://github.com/Workday/canvas-kit/pull/946)
(2021-01-26), lists what it added and not why. Reason for choosing a house-built factory approach over
alternatives: not recorded.

**Weighed:** Not recorded. The tutorial's hand-written `Disclosure` is a teaching step, not an
alternative the project weighed and rejected.

**Consequences:** New components use the factory that matches the table, and a hand-written
`forwardRef` needs a stated reason. Because the factories add `model`, `ref`, `as` and `children`
typing, a component that bypasses them has to re-implement what they provide. The docs on `support`
don't say what to do when a component needs something a factory can't express, so each such case is a
question for the maintainers (see [open questions](../open-questions.md)).
