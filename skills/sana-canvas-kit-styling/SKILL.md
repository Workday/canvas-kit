---
name: sana-canvas-kit-styling
description: >-
  Style React components with Canvas Kit. Use when writing createStyles or createStencil, applying
  the cs prop, building reusable components with handleCsProp, migrating away from deprecated style
  props (padding="s", gap="m"), avoiding Box/Flex/Grid layout primitives in new code, handling
  dynamic/variant styles, RTL logical properties, or deciding between gap, margin, and padding.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-version sana-canvas-kit-tokens
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Styling

**How** to apply styles. For **which token** to use (color, spacing, size, shape, type), see
`/sana-canvas-kit-tokens` — this skill deliberately does not duplicate the token tables. Advanced
stencil features, logical properties, layout gotchas, and utilities live in
[references.md](references.md).

**Check the installed version first** — `createStyles`/`createStencil` and the `cs` prop assume
current-generation Canvas Kit (16.x). **With the Canvas Kit MCP:** `get-canvas-project-context`.
**Without it:** `/sana-canvas-kit-version` (REQUIRED SUB-SKILL). On an older install, style props or
early `createStyles` patterns may still be load-bearing; see `/sana-canvas-kit-migration` before
applying this skill's rules wholesale.

## When to apply

- Creating or editing any component that uses Canvas Kit
- Writing `createStyles`, `createStencil`, or the `cs` prop
- Migrating deprecated style props (`padding="s"`, `gap="m"`, `backgroundColor="..."`)
- Replacing `Box`/`Flex`/`Grid` layout wrappers in new or touched code
- Building a reusable component that accepts styles from consumers

Per-component styling examples: **With the Canvas Kit MCP:** call `get-canvas-component`; if it
returns a `storySlug`, read `docs://examples/{storySlug}`. If the MCP is unavailable or returns no
`storySlug`, use the component's Storybook docs page.

## Core rules

1. **Never use style props.** `padding`, `margin`, `gap`, `background`, `backgroundColor`, `width`,
   `height`, `depth`, `display`, `flexDirection`, `alignItems`, `justifyContent` and friends are
   deprecated on `Flex`, `Box`, `Grid`, `Text`, and everything extending `BoxProps`. They bypass
   static compilation. Use `createStyles`/`createStencil` instead.
2. **Don't use `Box`, `Flex`, `Grid`, `Stack`, `HStack`, or `VStack` in new code.** `Stack`/`HStack`/
   `VStack` were removed in v9. The `Box`/`Flex`/`Grid` components carry no `@deprecated` JSDoc, but
   don't reach for them as layout primitives — see [Layout](#layout). The Canvas Kit MCP doesn't
   flag `@workday/canvas-kit-react/layout` imports (the components aren't `@deprecated`), so this
   rule is on you.
3. **Define styles at module level.** Never call `createStyles`/`createStencil` inside a render
   function.
4. **Apply styles on the right surface:**
   - **Canvas Kit components** (`Card`, `PrimaryButton`, `FormField`, …) → `cs={styles}`
   - **Native HTML elements** (`form`, `div`, `section`, …) → `className={styles}` (`cs` is a Canvas
     Kit prop; native elements don't understand it)
5. **Use `createStencil` for anything dynamic** — props, variants, compound states, sub-element
   parts, CSS variables. Not conditional `createStyles` or inline objects.
6. **Merge with `handleCsProp`** in reusable components. Never `mergeStyles` (deprecated).
7. **Use logical properties** so layouts flip correctly in RTL
   ([table](references.md#css-logical-properties-rtl)).
8. **No deprecated tokens** — see `/sana-canvas-kit-tokens`. `bg.default` / `bg.alt.default` are
   not deprecated; keep them when Figma binds them.

## `createStyles` — static styles

```tsx
import {createStyles} from '@workday/canvas-kit-styling'
import {system} from '@workday/canvas-tokens-web'

const cardStyles = createStyles({
  padding: system.padding.md,
  gap: system.gap.sm,
  backgroundColor: system.color.surface.default,
  borderRadius: system.shape.md,
})

<Card cs={cardStyles}>...</Card>
```

Module level, always. For one-off overrides, define a named module-level style near the top of the
file.

## `createStencil` — dynamic styles

Use when styles depend on props, variants, component parts, or CSS variables.

`createStencil` already injects `box-sizing: border-box` on every stencil. Do **not** set
`boxSizing: 'border-box'` in `base` (or modifiers). `createStyles` does **not** get that
automatically — set `boxSizing` there only if you need it.

```tsx
import {createStencil, cssVar} from '@workday/canvas-kit-styling'
import {system} from '@workday/canvas-tokens-web'

const cardStencil = createStencil({
  vars: {
    headerColor: '',        // empty string = uninitialized, allows cascade from parent
  },
  parts: {
    header: 'card-header',
    body: 'card-body',
  },
  base: ({headerPart, headerColor}) => ({
    padding: system.padding.md,
    gap: system.gap.sm,
    backgroundColor: system.color.surface.default,
    [headerPart]: {
      color: cssVar(headerColor, system.color.fg.default),
    },
  }),
  modifiers: {
    // Boolean modifier: only a `true` branch. Omitting it or passing `false` applies nothing,
    // so no defaultModifiers entry is needed.
    isDarkTheme: {
      true: ({headerPart, bodyPart}) => ({
        backgroundColor: system.color.surface.contrast.default,
        color: system.color.fg.inverse,
        [`${headerPart}, ${bodyPart}`]: {color: system.color.fg.inverse},
      }),
    },
  },
})

<Card cs={cardStencil({isDarkTheme, headerColor})}>
  <Card.Heading {...cardStencil.parts.header}>Title</Card.Heading>
  <Card.Body {...cardStencil.parts.body}>Body</Card.Body>
</Card>
```

| Feature            | Purpose                                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `vars`             | CSS variables for dynamic values. `cssVar(name, fallback)` in `base`/`modifiers`. See [references.md](references.md#stencil-variables--when). |
| `modifiers`        | Variant branches (`size`, `variant`, `isActive`). Prefer over conditionals in render.                                         |
| `defaultModifiers` | Default value per modifier. Values must be keys of that modifier (e.g. `size: 'medium'`).                                      |
| `compound`         | Styles when several modifiers combine.                                                                                        |
| `parts`            | Target sub-elements via `data-part`. Spread `stencil.parts.name` onto children.                                               |
| `extends`          | Inherit from an existing stencil (e.g. `systemIconStencil`). See [references.md](references.md#extending-a-canvas-kit-stencil). |

## The `cs` prop

Pass a **single value**:

```tsx
<PrimaryButton cs={buttonStyles} />
<Card cs={cardStencil({isDarkTheme: true})} />
```

**Do not use `cs` arrays** (`cs={[baseStyles, activeStyles]}`). Arrays make you reason about
specificity and merge order. Combine into one `createStyles`, or express the variance as stencil
`modifiers`/`compound`.

### `createStyles` vs inline `cs={{ }}`

Default to `createStyles` + `cs={styles}` for anything that ships.

| Use `createStyles` (module level)         | Use inline `cs={{ }}`                          |
| ----------------------------------------- | ---------------------------------------------- |
| 2+ style properties                       | Single-property tweak (`margin: 0`, one `gap`) |
| Reused across elements or files           | One-off override on a Canvas Kit component     |
| Layout on `form`/`div` or CK components   | Setting a stencil CSS variable                 |
| Anything that might grow                  | Truly throwaway local adjustment               |

```tsx
// ✅ OK — single-property override on a CK component, or setting a stencil var
<Heading cs={{margin: 0}}>Title</Heading>
<TertiaryButton cs={{[buttonStencil.vars.background]: system.color.brand.accent.primary}} />

// ❌ cs arrays — merge order is non-obvious
<PrimaryButton cs={[baseStyles, activeStyles]} />

// ❌ inline object with several properties — works, but skips static compilation
<Card cs={{gap: system.gap.md, padding: system.padding.lg}}>
```

Inline `cs` objects are **not** the same thing as deprecated style props. For prop-driven variance
use stencil modifiers, not arrays or ternaries.

## `handleCsProp` — reusable components

When your component accepts `cs`, `className`, or `style` from consumers:

```tsx
import {createStencil, handleCsProp, CSProps} from '@workday/canvas-kit-styling'
import {system} from '@workday/canvas-tokens-web'

const myStencil = createStencil({
  base: {padding: system.padding.md, gap: system.gap.sm},
  modifiers: {
    isActive: {true: {backgroundColor: system.color.brand.surface.primary.default}},
  },
})

type MyComponentProps = {isActive?: boolean} & CSProps & React.HTMLAttributes<HTMLDivElement>

const MyComponent = ({isActive, ...elemProps}: MyComponentProps) => (
  <div {...handleCsProp(elemProps, myStencil({isActive}))} />
)

<MyComponent cs={consumerStyles} className="extra" />
```

### Merge order

`handleCsProp(elemProps, localCs)` combines class names in this order:

1. `localCs` (your stencil/styles)
2. `className` from `elemProps`
3. `cs` from `elemProps` (consumer override, last)

`style` from `elemProps` is merged over any stencil variable styles. For pure
`createStyles`/`createStencil` classes, precedence at equal specificity comes from style
**injection order**; consumer `cs` normally wins because it is defined after the component's
module-level styles. Class order matters directly only when Emotion runtime styles are involved.

Inside a stencil, injection order is `base` → `modifiers` (definition order) → `compound`
(definition order). Encoding variants in `modifiers`/`compound` rather than passing multiple `cs`
values keeps merge order predictable and static.

## Layout

Use **CSS flex/grid in `createStyles`** on a semantic element (`form` for forms, `section` for
regions, `div` when nothing fits) — not `Flex`/`Box`.

| Need | Greenfield approach | Avoid in new code |
| ---- | ------------------- | ----------------- |
| Column/row layout | `createStyles({display: 'flex', ...})` on `form`/`div`/`section` | `<Flex cs={...}>` |
| Page section wrapper | `createComponent('section')` + stencil, or `div` + `className` | `<Box cs={...}>` |
| Custom reusable layout | `createComponent('div')` + `handleCsProp` (see `/sana-canvas-kit-builder`) | `Flex`/`Box` as a styling shortcut |
| Migrating legacy file | `Flex cs={styles}` is an interim step only — replace with plain elements when you touch the file | Leaving `Flex` in new features |

```tsx
import {createStyles, px2rem} from '@workday/canvas-kit-styling'
import {system} from '@workday/canvas-tokens-web'

const columnStyles = createStyles({
  display: 'flex',
  flexDirection: 'column',
  gap: system.gap.md,
  padding: system.padding.xl,
})

const rowStyles = createStyles({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: system.gap.sm,
})

const sidebarStyles = createStyles({
  width: px2rem(236),
  flexShrink: 0,
  paddingInline: system.padding.md,
})

<div className={rowStyles}>
  <aside className={sidebarStyles}>Sidebar</aside>
  <main className={columnStyles}>Content</main>
</div>

// ⚠️ Legacy migration only — replace with plain elements when editing
<Flex cs={columnStyles}>...</Flex>

// ❌ Never — deprecated style props (different API, Emotion runtime)
<Flex gap="m" padding="lg" flexDirection="column">
```

Layout on `Text`/`Heading` or compound subcomponents, logical properties, shadow/overflow clipping,
and flex-shrink gotchas: see [references.md](references.md).

### `gap` vs `margin` vs `padding`

Token intent matters: `system.gap.*` is exterior space, `system.padding.*` is interior.

| Situation                               | Use                 | Token              |
| --------------------------------------- | ------------------- | ------------------ |
| Space **between siblings** in flex/grid | `gap` on the parent | `system.gap.*`     |
| Space **inside** a container's edges    | `padding`           | `system.padding.*` |
| Offset from outer layout                | `margin`            | `system.gap.*`     |

If you're adding the same margin to several children to separate them, use `gap` on the parent
instead. Reserve `margin` for pushing an element away from its container or one specific neighbor.

Building from Figma MCP (design-to-code) output? Run the fidelity pass in
[references.md](references.md#after-adapting-figma-mcp--design-to-code-output).

## Verify

**With the Canvas Kit MCP:** run `validate-canvas-code` with `filePath` on changed files. Pass the
consumer project root as `projectPath` if the MCP client cannot detect it. The tool flags raw hex
colors, deprecated and non-existent tokens, and unresolvable or deprecated Canvas imports. It can
miss aliased token imports, so run the project's type-check or verify those paths manually. It does
**not** flag style props or `Box`/`Flex`/`Grid` usage, so still review the anti-patterns below.
**Without it:** review the anti-patterns and run the tokens skill's `rg` checks.

## Troubleshooting: styles not applying

If `createStyles`/`createStencil` output renders with missing colors, `undefined` values, or no
visible effect, the usual cause is missing CSS variable imports at the app root, not a styling API
mistake. Full checklist (four `_variables.css` imports, Sana theme order) lives in
`/sana-canvas-kit-tokens` — check that before re-writing the style definition.

## External documentation

- [Styling overview](https://workday.github.io/canvas-kit/?path=/docs/styling-getting-started-overview--docs)
- [createStyles](https://workday.github.io/canvas-kit/?path=/docs/styling-getting-started-create-styles--docs)
  ·
  [createStencil](https://workday.github.io/canvas-kit/?path=/docs/styling-getting-started-create-stencil--docs)
- [Merging styles / handleCsProp](https://workday.github.io/canvas-kit/?path=/docs/styling-guides-merging-styles--docs)
- [Customizing styles](https://workday.github.io/canvas-kit/?path=/docs/styling-guides-customizing-styles--docs)
- MCP resource `docs://llm-style-props-migration` — style props → `cs`

## Anti-patterns

- ❌ `Box`, `Flex`, `Grid`, `Stack`, `HStack`, `VStack` in **new** code
- ❌ Style props: `<Flex gap="m" padding="xl" backgroundColor="...">`
- ❌ `cs` on native HTML elements — use `className`
- ❌ `createStyles` / `createStencil` inside render
- ❌ `boxSizing: 'border-box'` inside a `createStencil` `base` — stencils already include it
- ❌ Inline `cs={{...}}` with 2+ properties in component code — extract to `createStyles`
- ❌ `cs` arrays — use one `createStyles`/`createStencil`, or stencil modifiers
- ❌ `mergeStyles` or manual `className` concatenation — use `handleCsProp`
- ❌ Conditional class names in render — use stencil `modifiers`/`compound`
- ❌ Emotion `styled()` / `css` prop, Tailwind, or CSS modules on Canvas components
- ❌ Physical directional properties — use logical ones
- ❌ Margin on children to fake `gap` between siblings
- ❌ Raw hex values, including as `cssVar` fallbacks — use tokens
- ❌ Deprecated tokens (see `/sana-canvas-kit-tokens`)
- ❌ `boxShadow` + `overflow: 'hidden'` on the same node
- ❌ `flex: 1` without `minHeight: 0` / `minWidth: 0` on the shrink path
- ❌ Copying Figma MCP absolute offsets when flex/grid matches the visual

## Decision guide

```
Layout wrapper in new code?                → form/div/section + className={createStyles(...)}
Canvas Kit component styling?              → cs={createStyles(...)} or cs={stencil()}
Static styles, 2+ properties or reused?    → createStyles at module scope
Single-property quick override on CK comp? → cs={{ oneProperty: token }}
Setting a stencil CSS variable?            → cs={{ [stencil.vars.x]: value }}
Props / variants / state?                  → createStencil modifiers (not cs arrays)
Multiple modifier combos?                  → compound modifiers
Sub-element targeting?                     → stencil parts
Customizing a Canvas Kit component?        → extend its stencil (references.md)
Building a reusable component?             → createComponent + handleCsProp (/sana-canvas-kit-builder)
Spacing between flex/grid children?        → gap on the parent (in createStyles)
RTL-safe directional spacing?              → logical properties in createStyles
Need shadow + clip?                        → separate wrapper vs overflow layer
Which token?                               → /sana-canvas-kit-tokens
Migrating legacy Flex/Box + style props?   → createStyles first; replace Flex/Box when you touch the file
Done writing styles?                       → MCP validate-canvas-code + anti-pattern review
```
