---
summary: Prefer compound components, where consumers compose subcomponents, over configuration components that take a single config object or many props.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0021: Prefer compound components over configuration props

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** Design components as compound components: a container (for example `Tabs`) with
subcomponents (`Tabs.List`, `Tabs.Item`, `Tabs.Panel`) that consumers arrange themselves, sharing
state through a model when there is state or behavior. Don't design a component around a single
configuration interface such as `items={[{title, content}]}` plus `*Props` escape hatches.
Applications that want a terse, configuration-style API build it themselves as a wrapper around the
compound component.

**Evidence that this is the rule:**

- [COMPOUND_COMPONENTS.mdx](../../modules/docs/mdx/COMPOUND_COMPONENTS.mdx), section "Why Compound
  Components?", states: "For these reasons, we much prefer the compound component pattern." This is a
  stated preference, not a prohibition, and the doc doesn't say where a configuration API is
  acceptable.
- [CREATING_COMPOUND_COMPONENTS.mdx](../../modules/docs/mdx/CREATING_COMPOUND_COMPONENTS.mdx) ("Wrap
  it up") says applications are expected to wrap compound components in tighter configuration APIs,
  and that the library's own API stays flexible.
- Compound components can be stateless. COMPOUND_COMPONENTS.mdx gives `IconButton.Icon` and
  `IconButton.Text` as a styling-only example, so "compound" doesn't require a model.

**Why:** Recorded, in COMPOUND_COMPONENTS.mdx ("Why Compound Components?"). Configuration components
are terse but "tightly control component structure", so consumers lose direct access to the markup.
That hurts adding attributes to underlying elements, customizing styles and changing the markup
structure. Adding props to work around it "often leads to a bloated component API", and because those
props are component-specific the API is "less intuitive". Compound components cost more code and
give up control over structure, and in exchange consumers reach the underlying elements directly. The
doc also gives a maintainability reason: markup and styling change most often in an application, and
with a configuration component those changes require library changes, whereas compound components
"adapt to your application's needs and evolve with it over time, often without changes to our code".

**Weighed:** Configuration components, named in COMPOUND_COMPONENTS.mdx with their trade-off: terser
and a popular pattern, but rigid. No other alternatives are recorded.

**Consequences:** New components that coordinate subparts are built as a container plus
subcomponents (see [0020](0020-build-components-with-the-common-factories.md)). Who made this
choice, and when, is not recorded: the docs state it without attribution. Where a configuration API
is still acceptable isn't recorded either (see [open questions](../open-questions.md)). No audit of
existing components against this preference was done for this decision.
