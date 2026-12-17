# Canvas Kit Styling Reference

Deeper detail for [SKILL.md](SKILL.md). Read the core rules there first; these sections cover
advanced stencil features, layout details, design-to-code cleanup, and utilities.

## Stencil variables — when

Use **sparingly**; most overrides don't need them. They earn their place when a property must change
across pseudo-states (`:hover`, `:focus`, `:disabled`) without deep selector overrides. Variables
and modifiers share a namespace — never give a modifier the same name as a variable.

`''` = uninitialized (allows the value to cascade from a parent); a default value = cascade barrier.
If you use an uninitialized variable, give `cssVar` a fallback.

Nested variables (one level) work well for per-state colors:

```tsx
vars: {
  resting: {color: system.color.fg.default},
  hover: {color: system.color.brand.fg.primary.default},
},
base: ({resting, hover}) => ({
  color: resting.color,
  '&:hover': {color: hover.color},
}),
```

Destructure with the declared variable names so the static extractor can resolve each reference.

## Extending a Canvas Kit stencil

When customizing a Canvas Kit component, extend its stencil rather than starting over:

```tsx
import {createStencil} from '@workday/canvas-kit-styling';
import {systemIconStencil} from '@workday/canvas-kit-react/icon';
import {system} from '@workday/canvas-tokens-web';

const customIconStencil = createStencil({
  extends: systemIconStencil,
  base: {
    marginInlineEnd: system.gap.sm,
    [systemIconStencil.vars.color]: system.color.brand.fg.primary.default,
  },
});
```

Confirm the stencil export and its import path before extending. **With the Canvas Kit MCP:**
`get-canvas-component` — its `exports` list includes stencils (e.g. `systemIconStencil`,
`buttonStencil`, `cardStencil`). **Without it:** check the component's `index.d.ts` under
`node_modules/@workday/canvas-kit-react/<component>/`.

## What goes in props vs styles

| Component props                                     | `createStyles` / `createStencil`                                           |
| --------------------------------------------------- | -------------------------------------------------------------------------- |
| Semantic structure, `as`, `ref`, event handlers     | All visual styling: spacing, color, size, flex, position                    |
| Canvas behavior props (`size` on Button, `variant`) | CSS logical properties                                                     |
| Compound subcomponent composition                   | Layout on `Text`/`Heading`/`BodyText` (wrap in a styled `div`/`section`)   |
|                                                     | Layout on compound subcomponents (`Tabs.List`, `Card.Body`, `Menu.Card`)   |

## CSS logical properties (RTL)

| Physical (avoid)                    | Logical (use)                                                               |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `marginLeft` / `marginRight`        | `marginInlineStart` / `marginInlineEnd`                                     |
| `paddingLeft` / `paddingRight`      | `paddingInlineStart` / `paddingInlineEnd`                                   |
| `marginTop` / `marginBottom`        | `marginBlockStart` / `marginBlockEnd`                                       |
| `paddingTop` / `paddingBottom`      | `paddingBlockStart` / `paddingBlockEnd`                                     |
| `left` / `right` / `top` / `bottom` | `insetInlineStart` / `insetInlineEnd` / `insetBlockStart` / `insetBlockEnd` |
| `borderLeft` / `borderRight`        | `borderInlineStart` / `borderInlineEnd`                                     |

Logical properties are **not** deprecated style props — they belong in `createStyles`, not as JSX
props on layout components.

## Shadow + overflow clipping

**Never put `boxShadow` and `overflow: 'hidden'` on the same element.** Soft depth blur gets clipped
into a hard dark stripe — especially on elevated cards at panel seams. Put shadow on an outer
wrapper and clip/overflow on an inner node. Elevated surfaces near column seams may also need
stacking (`zIndex`) and/or parent `overflow: 'visible'` so the blur isn't sliced into a hard edge.

## Flex fill / shrink gotchas

`flex: 1` only fills remaining space when ancestors are flex with a bounded size and the shrinking
child has `minHeight: 0` (or `minWidth: 0` in a row). If a panel blows out or collapses, fix that
chain before tweaking the leaf.

## After adapting Figma MCP / design-to-code output

Figma MCP (design-to-code) output often uses absolute positioning and negative offsets. Prefer
flex / grid when it matches the Figma visual — keep tokens and content from Figma, not the absolute
layout mechanics.

Strip layout hacks before calling the build done (fidelity pass, not a recipe):

- [ ] No `position: 'absolute'` for siblings that should share one flex/grid row
- [ ] No nested interactive controls (`<button>` wrapping `TertiaryButton`, etc.) — use a non-button
      container + inner control
- [ ] `boxShadow` and `overflow: 'hidden'` on separate nodes
- [ ] No leftover negative `top` / `inset` offsets that only exist to fake alignment

## Utilities

```tsx
import {calc, cssVar, px2rem} from '@workday/canvas-kit-styling';

cssVar(myStencil.vars.color, system.color.fg.default); // var() with a token fallback
px2rem(48); // off-scale sizes (base defaults to 16)
calc.add(system.padding.xxs, '0.125rem'); // math with tokens; also subtract/multiply/divide
calc.negate(system.gap.md); // negative margins
```

Tokens and bare `--vars` are wrapped in `var()` automatically inside `createStyles`/`createStencil`,
so `cssVar` is only needed for a fallback. Don't use raw hex fallbacks — use a token.
