---
summary: The project's own jargon, as used in plans, issues and the cortex.
updated: 2026-12-09
---

# Glossary

Words the project uses for its own work: process names, nicknames for parts of the code, terms that
mean something narrower here than elsewhere. Keep each entry to a line or two and link to where it's
decided or defined. Terms that belong to the product's users go in the user docs, not here.

Entries are alphabetical. Each links to the one place that defines the term. Links to files in this
repository are relative, so `yarn cortex:check` can verify them. A link to an issue is a full GitHub
URL.

- **Base styles:** the styles a stencil always applies, before any modifier.
  [Stencils: Base styles](../modules/styling/stories/mdx/Stencils.mdx#base-styles)
- **Class twin:** a plain class selector written next to a pseudo-class selector, such as
  `'&:hover, &.hover'`, so visual and static-state testing can force the state on with a class.
  [STYLE.md, Stencil rules](../STYLE.md#stencil-rules)
- **Codemod:** a script that makes programmatic changes to a consumer's code by rewriting its AST,
  used to migrate between Canvas Kit versions. [Codemods guide](../modules/docs/mdx/CODEMODS.mdx)
- **Collection:** the system of models and behaviors for building lists and grids. `Tabs` and `Menu`
  share it. [Collection API](../modules/react/collection/stories/mdx/Collection.mdx)
- **Compound modifiers:** a stencil's styles for the intersection of two or more modifiers, which
  get their own CSS class.
  [Stencils: Compound Modifiers](../modules/styling/stories/mdx/Stencils.mdx#compound-modifiers)
- **Container:** the entry point to a compound component. It may or may not be a real DOM element,
  and it provides the shared model to its subcomponents.
  [Compound Components: Container Components](../modules/docs/mdx/COMPOUND_COMPONENTS.mdx#container-components)
- **Cortex:** the `cortex/` folder of plain Markdown that records why Canvas Kit works the way it
  does. Issue and pull request status stays in GitHub. [cortex README](README.md)
- **`cs` prop:** the prop most Canvas Kit components accept for applying static styles, either one
  value or an array. It merges them into the element's `className` and `style`.
  [Styling Overview: cs Prop](../modules/styling/stories/mdx/Overview.mdx#cs-prop)
- **Elem props hook:** a hook made with `createElemPropsHook` that takes a model and an element's
  props and returns props for the element, merging in the props passed to it. It is attached to a
  container or subcomponent through its `elemPropsHook` option.
  [Compound Component Utilities: createElemPropsHook](../modules/react/common/stories/mdx/CompoundComponentUtilities.mdx#createelempropshook)
- **Epic:** an issue for a big chunk of work with one common objective, with its child issues listed
  in its Breakdown. [Epic issue template](../.github/ISSUE_TEMPLATE/epic.md)
- **Forward merge:** merging a lower-versioned branch into the next one so a fix reaches every later
  branch: `support` into `master` into `prerelease/minor` into `prerelease/major`. A GitHub Actions
  workflow does it.
  [Maintaining: Forward Merge Workflow](../modules/docs/mdx/MAINTAINING.mdx#forward-merge-workflow)
- **`handleCsProp`:** the function a component calls to merge its own stencil or styles with the
  `cs`, `className` and `style` props it was passed.
  [Merging Styles: handleCsProp](../modules/styling/stories/mdx/MergingStyles.mdx#handlecsprop)
- **Labs:** the `@workday/canvas-kit-labs-react` package, an incubator for new and experimental code
  that has not had a full design and accessibility review. Breaking changes can ship in it at any
  time. [Packages: Labs](../modules/docs/mdx/PACKAGES.mdx#labs)
- **Legacy tokens (`system.legacy.*`):** the `legacy` namespace of `@workday/canvas-tokens-web`,
  which carries `var()` fallbacks to deprecated CSS variables so components keep working for
  consumers on older token versions. Canvas Kit library source uses it where a legacy token exists.
  [STYLE.md, Design tokens](../STYLE.md#design-tokens)
- **Main:** the `@workday/canvas-kit-react` package, approved for use in product after a full design
  and accessibility review. Breaking changes only happen in major versions.
  [Packages: Main](../modules/docs/mdx/PACKAGES.mdx#main)
- **MCP catalog:** the component, token and icon indexes that `modules/mcp` generates into committed
  JSON files in `modules/mcp/lib`, which the Canvas Kit MCP server reads.
  [generate-indexes.ts](../modules/mcp/build/generate-indexes.ts)
- **Milestone branch:** the `milestone/<slug>` branch for one milestone. Each of its issues is
  worked on an `issue-<number>-<slug>` branch cut from it, and that work is aimed at the milestone
  branch rather than `support`. See [issue #4281](https://github.com/Workday/canvas-kit/issues/4281)
  for the milestone workflow, and [milestones](milestones/README.md).
- **Model:** a compound component's state and the events that change it, with all markup, attributes
  and styling stripped away. A model hook returns it, and it can take `should<Event>` guards and
  `on<Event>` callbacks.
  [Compound Components: Models](../modules/docs/mdx/COMPOUND_COMPONENTS.mdx#models)
- **Modifiers:** a stencil's variations on its base styles, such as a `size` or `variant`. Each
  modifier value gets its own CSS class.
  [Stencils: Modifiers](../modules/styling/stories/mdx/Stencils.mdx#modifiers)
- **Preview:** the `@workday/canvas-kit-preview-react` package. It has had a full design and
  accessibility review but may not meet Main's code standards, and breaking changes are possible
  without a major version. [Packages: Preview](../modules/docs/mdx/PACKAGES.mdx#preview)
- **Sana Canvas:** in v16, Canvas Kit components are Sana-aligned out of the box, and the Sana
  Canvas theme is a separate opt-in step: import the Sana CSS variables and set
  `data-theme="sana-canvas"` on `<html>`. See the
  [Theming guide](../modules/docs/llm/theming.md#sana-canvas-theme) and the
  [v16 Upgrade Guide](../modules/docs/mdx/16.0-UPGRADE-GUIDE.mdx).
- **Spike:** an issue for a technical exploration. Its template asks which questions the work should
  answer and what else counts as success. [Spike issue template](../.github/ISSUE_TEMPLATE/spike.md)
- **`StaticStates`:** a visual-testing wrapper that turns pseudo-selectors such as `:focus` into
  class names such as `.focus`, so a state can be shown by adding the class.
  [Testing: Visual Tests](../modules/docs/mdx/TESTING.mdx#visual-tests)
- **Stencil:** a function made with `createStencil` that returns the `className` and `style` props
  for one element. It holds base styles, modifiers, compound modifiers, vars and parts.
  [Create Stencil](../modules/styling/stories/mdx/Stencils.mdx)
- **Style props:** props such as `padding="s"` that style a component directly.
  [Style Props](../modules/docs/mdx/style-props/STYLE_PROPS.mdx) is marked deprecated in favor of
  the styling utilities and the `cs` prop.
  [Style Props Deprecation Overview](../modules/docs/mdx/style-props/stylePropsMigrationOverview.mdx)
- **Subcomponent:** a part of a compound component that gives direct access to a semantic or key
  element, such as `Tabs.List`. It reads the container's model.
  [Compound Components: Subcomponents](../modules/docs/mdx/COMPOUND_COMPONENTS.mdx#subcomponents)
