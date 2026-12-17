---
name: sana-canvas-kit-builder
description: >-
  Build custom React components with Canvas Kit factories from @workday/canvas-kit-react/common.
  Use when creating createComponent, createContainer, createSubcomponent, createModelHook, or
  createElemPropsHook; designing compound component APIs; or adding shared state/behavior. For styling
  see /sana-canvas-kit-styling; for tokens see /sana-canvas-kit-tokens; for accessibility see
  /sana-canvas-kit-accessibility; for avoiding deprecated exports see /sana-canvas-kit-component-selection.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-styling sana-canvas-kit-tokens sana-canvas-kit-accessibility sana-canvas-kit-design-principles
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Component Builder

Build **custom components in consumer apps** using Canvas Kit's exported factories. This skill covers
the factory pattern — not contributing a component into the canvas-kit repo itself (that workflow uses
`yarn create-component`, Storybook, Cypress, and stricter repo requirements).

Styling → `/sana-canvas-kit-styling`. Tokens → `/sana-canvas-kit-tokens`. Accessibility →
`/sana-canvas-kit-accessibility`. Deprecated exports when composing existing components →
`/sana-canvas-kit-component-selection`. Version detection (which factory APIs are available) →
`/sana-canvas-kit-version` (**with the Canvas Kit MCP:** `get-canvas-project-context`). Deciding whether a Canvas component already covers the use case before
building your own → `/sana-canvas-kit-design-principles`.

## When to apply

- Building a new reusable component with or without shared state
- Designing a compound component API (`<MyThing.Target>`, `<MyThing.Content>`)
- Extracting behavior into reusable elemProps hooks
- Wrapping Canvas Kit primitives into a tighter app-specific API

## Factory selection

| Situation                                         | Use                                              |
| ------------------------------------------------- | ------------------------------------------------ |
| Styled element, no behavior, no shared state      | `createComponent`                                |
| Root that owns/provides a model                   | `createContainer` + `createModelHook`            |
| Child that consumes the model                     | `createSubcomponent`                             |
| Reusable prop/behavior logic on an element        | `createElemPropsHook` (+ `composeHooks`)         |
| State + events (config, guards, callbacks)        | `createModelHook`                                |

**No shared state?** Use `createComponent` — don't add a model.

**Shared state across subcomponents?** `createModelHook` → `createContainer` (root) →
`createSubcomponent` (children).

## Minimal compound component

### Model

`createModelHook` gives you `should<Event>` guards and `on<Event>` callbacks for free.

The example is named `Toggle` on purpose: Canvas Kit already exports a `useDisclosureModel` from
`@workday/canvas-kit-react/disclosure` with a different API (`initialVisibility: 'hidden' | 'visible'`,
`state.visibility`). Don't mix the two.

```tsx
// useToggleModel.ts
import * as React from 'react';
import {createModelHook, useUniqueId} from '@workday/canvas-kit-react/common';

export const useToggleModel = createModelHook({
  defaultConfig: {
    id: undefined as string | undefined,
    initialVisible: false,
  },
})(config => {
  const id = useUniqueId(config.id);
  const [visible, setVisible] = React.useState(config.initialVisible);

  return {
    state: {id, visible},
    events: {
      show() {
        setVisible(true);
      },
      hide() {
        setVisible(false);
      },
    },
  };
});
```

### Container

```tsx
// Toggle.tsx
import {createContainer} from '@workday/canvas-kit-react/common';
import {useToggleModel} from './useToggleModel';
import {ToggleTarget} from './ToggleTarget';
import {ToggleContent} from './ToggleContent';

export interface ToggleProps {}

export const Toggle = createContainer()({
  displayName: 'Toggle',
  modelHook: useToggleModel,
  subComponents: {
    Target: ToggleTarget,
    Content: ToggleContent,
  },
})<ToggleProps>(({children}) => <>{children}</>);
```

`createContainer` adds `children`, `model`, `ref`, and `as` to the prop types automatically. Do not
declare them on your Props interface. Subcomponent JSDoc belongs **inside the `subComponents` object**
on the container.

### Subcomponent with elemProps hook

```tsx
// useToggleTarget.ts
import {composeHooks, createElemPropsHook} from '@workday/canvas-kit-react/common';
import {useToggleModel} from './useToggleModel';

export const useToggleTarget = composeHooks(
  createElemPropsHook(useToggleModel)(model => ({
    type: 'button',
    'aria-expanded': model.state.visible,
    'aria-controls': model.state.id,
    onClick() {
      if (model.state.visible) {
        model.events.hide();
      } else {
        model.events.show();
      }
    },
  }))
);

// ToggleTarget.tsx
import {createSubcomponent} from '@workday/canvas-kit-react/common';
import {useToggleModel} from './useToggleModel';
import {useToggleTarget} from './useToggleTarget';

export interface ToggleTargetProps {}

export const ToggleTarget = createSubcomponent('button')({
  modelHook: useToggleModel,
  elemPropsHook: useToggleTarget,
})<ToggleTargetProps>((elemProps, Element) => <Element {...elemProps} />);

// ToggleContent.tsx
import {createElemPropsHook, createSubcomponent} from '@workday/canvas-kit-react/common';
import {useToggleModel} from './useToggleModel';

export const useToggleContent = createElemPropsHook(useToggleModel)(model => ({
  id: model.state.id,
  hidden: !model.state.visible,
}));

export const ToggleContent = createSubcomponent('div')({
  modelHook: useToggleModel,
  elemPropsHook: useToggleContent,
})((elemProps, Element) => <Element {...elemProps} />);
```

### Static subcomponent (no behavior)

```tsx
import {createComponent} from '@workday/canvas-kit-react/common';
import {CSProps, createStyles, handleCsProp} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const headingStyles = createStyles({
  ...system.type.heading.sm,
  color: system.color.fg.strong,
});

export interface CardHeadingProps extends CSProps {}

export const CardHeading = createComponent('h3')({
  displayName: 'Card.Heading',
  Component: (elemProps: CardHeadingProps, ref, Element) => (
    <Element ref={ref} {...handleCsProp(elemProps, headingStyles)} />
  ),
});
```

## Core rules

1. **Never call `createElemPropsHook` / `composeHooks` inside a render function** — hoist to module
   scope.
2. **Merge props correctly** — primitives override; callbacks/`style`/`className`/`cs` merge. Use
   `mergeProps` for hand-rolled props; `handleCsProp` for `cs` in reusable styled components
   (`/sana-canvas-kit-styling`).
3. **Don't declare `children`, `model`, `ref`, or `as` on Props** — factories add them.
4. **No default exports** in shared component modules (recommended; keeps names greppable).
5. **No TS `enum`** — use disjoint string unions (`size: 'small' | 'medium' | 'large'`).
6. **Prop names never repeat the component name** (`type`, not `buttonType`).
7. **Avoid direction/color-coupled names** (`startIcon`, not `leftIcon` — breaks under RTL).
8. **JSDoc every prop** — include `@default` on booleans and enum props.
9. **Import from public subpaths** — prefer `@workday/canvas-kit-react/<component>` over the root
   package barrel; never import from `/lib/`.
10. **Define styles at module level** — `createStyles`/`createStencil` + `cs`, not style props
    (`/sana-canvas-kit-styling`).

## Model composition

Compose smaller models when behavior is reusable (e.g. an id model for `id` + `aria-controls`).
Canvas Kit does **not** export a `useIDModel` — define it once in your app with `createModelHook`
(which attaches the `defaultConfig` you spread below):

```tsx
// useIDModel.ts
import {createModelHook, useUniqueId} from '@workday/canvas-kit-react/common';

export const useIDModel = createModelHook({
  defaultConfig: {id: undefined as string | undefined},
})(config => ({state: {id: useUniqueId(config.id)}, events: {}}));

// useToggleModel.ts
import * as React from 'react';
import {createModelHook} from '@workday/canvas-kit-react/common';
import {useIDModel} from './useIDModel';

export const useToggleModel = createModelHook({
  defaultConfig: {
    ...useIDModel.defaultConfig,
    initialVisible: false,
  },
})(config => {
  const idModel = useIDModel(config);
  const [visible, setVisible] = React.useState(config.initialVisible);
  return {
    state: {...idModel.state, visible},
    events: {
      ...idModel.events,
      show() { setVisible(true); },
      hide() { setVisible(false); },
    },
  };
});
```

## Lists and grids — use the collection system

If the custom component is a **list, grid, or set of items** with selection, roving focus, or
arrow-key navigation, extend `@workday/canvas-kit-react/collection` instead of hand-rolling
selection/`useState` for the item set:

- Models: `useListModel`, `useGridModel`, `useOverflowListModel`
- Item hooks: `useListItemRegister`, `useListItemSelect`, `useListItemRovingFocus` (compose via
  `composeHooks` with `useListItemRegister` as the **last** argument — `composeHooks` runs the last
  argument first)
- Selection managers: `singleSelectionManager`, `multiSelectionManager`

Keep a plain `createModelHook` (like the toggle example above) for non-collection state
(visibility, ids, form flags).

## Accessibility

Wire a11y in `createElemPropsHook` (e.g. `aria-expanded`, `aria-controls`, `id` from
`useUniqueId` or your own `useIDModel`). Full patterns — naming, keyboard, popups, forms, live regions, MCP lookup →
`/sana-canvas-kit-accessibility`.

## Workflow

```text
- [ ] Pick factory (createComponent vs createContainer + model)
- [ ] List/grid/selection/roving focus? → extend collection models; else createModelHook
- [ ] Extract elemProps into createElemPropsHook (module scope)
- [ ] Style with createStyles/createStencil + cs (/sana-canvas-kit-styling)
- [ ] Use system tokens (/sana-canvas-kit-tokens)
- [ ] Verify composed Canvas Kit imports are not @deprecated — with the Canvas Kit MCP:
      get-canvas-component (check `deprecated`, `deprecatedExports`, and `deprecatedProps`); without it:
      /sana-canvas-kit-component-selection
- [ ] JSDoc every prop; run a11y checklist (/sana-canvas-kit-accessibility)
```

## App-level wrappers

Compound APIs are verbose by design. Apps often wrap them into tighter interfaces:

```tsx
export const ToggleSection = ({targetText, children}: ToggleSectionProps) => (
  <Toggle>
    <Toggle.Target>{targetText}</Toggle.Target>
    <Toggle.Content>{children}</Toggle.Content>
  </Toggle>
);
```

This is encouraged when the app knows its context (translations, test ids, analytics).

## Anti-patterns

- ❌ `createModelHook` for a static styled div
- ❌ Hand-rolled selection / roving tabindex for a list or grid — use collection
- ❌ `createElemPropsHook` inside render
- ❌ Manual `React.Context` when `createContainer`/`createSubcomponent` handle it
- ❌ `forwardRef` + Context by hand — use the factories
- ❌ Style props on `Flex`/`Box` (`padding="s"`)
- ❌ `enum` for prop types
- ❌ `leftIcon` / `blueVariant` prop names
- ❌ Default exports
- ❌ Importing from `/lib/` (and avoid the `@workday/canvas-kit-react` root barrel)

## Decision guide

```
No shared state, just markup/styles?     → createComponent
Root provides state to children?         → createContainer + createModelHook
List/grid with selection or roving focus?→ extend useListModel / collection item hooks
Child reads model from context?          → createSubcomponent
Reusable ARIA/event props for an element?→ createElemPropsHook
Combining multiple elemProps hooks?      → composeHooks (module scope)
Need id refs for a11y?                   → useUniqueId in your model (or your own useIDModel)
How to style?                            → /sana-canvas-kit-styling
Which token?                             → /sana-canvas-kit-tokens
Composing existing Canvas components?    → /sana-canvas-kit-component-selection
Accessibility (labels, keyboard, ARIA)? → /sana-canvas-kit-accessibility
Does a Canvas component already do this?→ /sana-canvas-kit-design-principles (check before building)
```

## Additional resources

Canvas Kit Storybook pages (search by title):

- Full walkthrough: "Guides/Creating Compound Components"
- Factory reference: "Hooks and Utilities/Compound Components"
- API patterns: "Guides/API & Pattern Guidelines"
- Accessibility: `docs://accessibility/overview` with the Canvas Kit MCP; otherwise
  "Guides/Accessibility/Overview"
