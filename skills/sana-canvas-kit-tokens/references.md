# Canvas Token Reference

> **Current generation only (`@workday/canvas-tokens-web` 4.4+).** Every table below assumes the
> installed version is "current." **With the Canvas Kit MCP:** confirm with
> `get-canvas-project-context`. **Without it:** run `/sana-canvas-kit-version`. On an older install,
> these inventories and mapping tables are not authoritative — use MCP `get-canvas-upgrade-path` and
> `get-canvas-kit-tokens` (or the matching upgrade guide) instead. Even on current generation, JSDoc
> `@deprecated` on the installed package always wins over these tables.

Version check and deprecation-verification commands live in [SKILL.md](SKILL.md#verify-deprecated-paths).

## Deprecated color families (v4.4)

There is **no single family-to-family rename**. Replacements depend on the token's role, and each
deprecated path's `@deprecated` JSDoc names its exact replacement — read it for the path you are
migrating. Some replacements pair a base token with an overlay for hover/pressed states
(`… with sys.color.accent.overlay.hover`); apply the overlay as a separate layer, don't invent a
combined path.

### `system.color.bg.*` (49 of 51 deprecated)

| Deprecated                                                      | Replacement                                                                                  |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `bg.alt.soft`, `bg.alt.stronger`                                 | `surface.alt.default` (`stronger` + `surface.overlay.pressed.default`)                         |
| `bg.alt.softer`                                                  | `surface.raised`                                                                              |
| `bg.alt.strong`                                                  | `surface.default` + `surface.overlay.hover.default`                                            |
| `bg.transparent.default` / `.strong` / `.stronger`               | `surface.transparent` / `surface.overlay.hover.default` / `surface.overlay.pressed.default`     |
| `bg.overlay`                                                     | `surface.overlay.scrim`                                                                       |
| `bg.translucent`, `bg.contrast.default`                          | `surface.contrast.default`                                                                    |
| `bg.contrast.strong`                                             | `surface.contrast.strong` + `accent.overlay.hover`                                             |
| `bg.muted.softer` / `.soft`                                      | `accent.muted.soft`                                                                           |
| `bg.muted.default` / `.strong`                                   | `accent.muted.default` (`strong` + `accent.overlay.hover`)                                     |
| `bg.primary.softest` / `.soft`                                   | `brand.surface.primary.default`                                                               |
| `bg.primary.softer`                                              | `brand.surface.primary.strong`                                                                |
| `bg.primary.default` / `.strong` / `.stronger`                   | `brand.accent.primary` (+ `accent.overlay.hover` / `.pressed`)                                 |
| `bg.critical.softest` / `.softer`                                | `brand.surface.critical.default` / `.strong`                                                  |
| `bg.critical.soft`                                               | `surface.danger.default`                                                                      |
| `bg.critical.default` / `.strong` / `.stronger`                  | `brand.accent.critical` (+ `accent.overlay.hover` / `.pressed`)                                |
| `bg.caution.softest` / `.softer`                                 | `brand.surface.caution.default` / `.strong`                                                   |
| `bg.caution.soft`                                                | `surface.warning.default`                                                                     |
| `bg.caution.default` / `.strong` / `.stronger`                   | `brand.accent.caution` (+ `accent.overlay.hover` / `.pressed`)                                 |
| `bg.positive.softest`                                            | `surface.success.default`                                                                     |
| `bg.positive.softer` / `.soft`                                   | `brand.surface.positive.strong` / `.default`                                                  |
| `bg.positive.default`                                            | `accent.success`                                                                              |
| `bg.positive.strong` / `.stronger`                               | `brand.accent.positive` + `accent.overlay.hover` / `.pressed`                                  |
| `bg.info.softest` / `.soft`                                      | `surface.info.default`                                                                        |
| `bg.info.softer`                                                 | `surface.info.strong`                                                                         |
| `bg.info.default` / `.strong` / `.stronger`                      | `accent.info` (+ `accent.overlay.hover` / `.pressed`)                                          |
| `bg.ai.default` / `.strong` / `.stronger`                        | `surface.ai.default` / `.hover` / `.pressed`                                                  |
| `bg.ai.strongest`                                                | `accent.ai`                                                                                   |

Only `bg.default` and `bg.alt.default` survive; prefer `surface.default` / `surface.alt.default`.

### `system.color.text.*` / `icon.*` / deprecated `fg.*` roles

| Deprecated                                                                   | Replacement                                                       |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `text.default`, `icon.default`                                               | `fg.default`                                                      |
| `text.strong`, `text.stronger`                                               | `fg.strong`                                                       |
| `text.hint`, `icon.soft`                                                     | `fg.muted.default`                                                |
| `icon.strong`                                                                | `fg.muted.strong`                                                 |
| `text.inverse`, `icon.inverse`                                               | `fg.inverse`                                                      |
| `text.disabled`                                                              | `system.opacity.disabled` (no `fg` equivalent)                    |
| `icon.disabled`                                                              | `fg.disabled`                                                     |
| `text.ai`                                                                    | `fg.ai`                                                           |
| `{text,icon,fg}.primary.default` / `.strong` / `.stronger`                    | `brand.fg.primary.default` / `.strong` / `.strong`                |
| `{text,icon,fg}.primary.soft` / `.softer`                                     | `fg.info.default`                                                 |
| `{text,icon,fg}.positive.default` / `.strong` / `.stronger`                   | `brand.fg.positive.default` / `.strong` / `.strong`               |
| `{text,icon,fg}.positive.soft` / `.softer`                                    | `fg.success.default`                                              |
| `{text,fg}.critical.default` / `.strong`, `text.critical.stronger`, `icon.critical.default` | `brand.fg.critical.default` / `.strong` / `.strong` / `.default` |
| `{text,icon,fg}.critical.soft` / `.softer`, `fg.critical.stronger`            | `fg.danger.default`                                               |
| `icon.critical.strong` / `.stronger`                                         | `fg.danger.strong`                                                |
| `{text,icon,fg}.caution.soft` / `.softer`, `text.caution.default`             | `fg.warning.default`                                              |
| `fg.caution.default` / `.strong`, `icon.caution.strong` / `.stronger`        | `brand.fg.caution.default` / `.strong`                            |
| `text.caution.strong` / `.stronger`                                          | `fg.contrast.strong`                                              |
| `icon.caution.default`                                                       | `fg.contrast.default`                                             |
| `fg.caution.stronger`                                                        | `fg.warning.strong`                                               |
| `text.info.*`, `icon.info.*`                                                 | `fg.info.default` (`strong`/`stronger` → `fg.info.strong`)        |

### Other deprecated color paths

| Deprecated                                    | Replacement                                         |
| --------------------------------------------- | --------------------------------------------------- |
| `border.divider`                              | `border.default`                                    |
| `border.container`                            | `border.strong`                                     |
| `border.primary.default`                      | `brand.border.primary`                              |
| `border.critical.default`                     | `brand.border.critical`                             |
| `border.caution.default` / `.strong`          | `brand.focus.caution.inner` / `.outer`              |
| `border.input.strong`                         | `border.input.hover`                                |
| `border.input.inverse`                        | `border.inverse.default`                            |
| `border.input.disabled`                       | `fg.disabled`                                       |
| `border.contrast.strong`                      | `border.contrast.default`                           |
| `border.ai`                                   | `accent.ai`                                         |
| `shadow.1`, `shadow.default` / `shadow.2`     | `shadow.base` / `shadow.ambient`                    |
| `static.*`                                    | A `base` palette token (e.g. `base.neutral0`)       |

All paths above are relative to `system.color.` unless they start with `system.` or `base.`.

## Space migration (old → v4)

| Old Token    | v4 Gap            | v4 Padding        | v4 Size (width/height) |
| ------------ | ----------------- | ----------------- | ---------------------- |
| `space.zero` | `system.gap.none` | `system.padding.none` | `base.size0`       |
| `space.xxxs` | `system.gap.xs`   | `system.padding.xxs`  | `base.size50`      |
| `space.xxs`  | `system.gap.sm`   | `system.padding.xs`   | `base.size100`     |
| `space.xs`   | —                 | `system.padding.sm`   | `base.size150`     |
| `space.s`    | `system.gap.md`   | `system.padding.md`   | `system.size.xxxs` |
| `space.m`    | `system.gap.lg`   | `system.padding.xl`   | `system.size.xs`   |
| `space.l`    | `system.gap.xl`   | `system.padding.xxl`  | `system.size.sm`   |
| `space.xl`   | —                 | —                     | `system.size.md`   |
| `space.xxl`  | `system.gap.xxl`  | —                     | `system.size.xxl`  |
| `space.xxxl` | —                 | —                     | `base.size1000`    |

## Shape migration (old → v4)

| Old Token             | v4 Token            |
| --------------------- | ------------------- |
| `borderRadius.zero`   | `system.shape.none` |
| `borderRadius.s`      | `px2rem(2)`         |
| `borderRadius.m`      | `system.shape.sm`   |
| `borderRadius.l`      | `system.shape.md`   |
| `borderRadius.circle` | `system.shape.full` |

## Typography migration (old → v4)

Use complete type levels instead of mixing individual properties:

```javascript
// Old
import {type} from '@workday/canvas-kit-react/tokens';
...type.levels.body.medium

// New
import {system} from '@workday/canvas-tokens-web';
...system.type.body.md
```

| Old type variant       | v4 Token                           |
| ---------------------- | ---------------------------------- |
| `type.variant.error`   | `system.color.fg.danger.default` |
| `type.variant.hint`    | `system.color.fg.muted.default`    |
| `type.variant.inverse` | `system.color.fg.inverse`          |

## `system.color.*` inventory (v4.4)

### `system.color.surface` (29)

- `surface.default`, `surface.navigation`, `surface.popover`, `surface.modal`, `surface.raised`
- `surface.alt.default`, `surface.alt.strong`, `surface.loading`
- `surface.info.default`, `surface.info.strong`
- `surface.danger.default`, `surface.danger.strong`
- `surface.warning.default`, `surface.warning.strong`
- `surface.success.default`, `surface.success.strong`
- `surface.ai.default`, `surface.ai.hover`, `surface.ai.pressed`
- `surface.transparent`, `surface.inverse`
- `surface.contrast.default`, `surface.contrast.strong`
- `surface.overlay.hover.default`, `surface.overlay.hover.inverse`
- `surface.overlay.mixin`, `surface.overlay.pressed.default`, `surface.overlay.pressed.inverse`
- `surface.overlay.scrim`

### `system.color.fg` (20)

- `fg.muted.default`, `fg.muted.strong`
- `fg.info.default`, `fg.info.strong`
- `fg.default`, `fg.strong`, `fg.stronger`, `fg.disabled`, `fg.inverse`
- `fg.danger.default`, `fg.danger.strong`
- `fg.warning.default`, `fg.warning.strong`
- `fg.success.default`, `fg.success.strong`
- `fg.link.default`, `fg.link.hover`, `fg.ai`
- `fg.contrast.default`, `fg.contrast.strong`

### `system.color.border` (11)

- `border.input.default`, `border.input.hover`
- `border.contrast.default`, `border.default`, `border.strong`
- `border.info.default`, `border.danger`, `border.warning`
- `border.inverse.default`, `border.inverse.strong`, `border.transparent`

### `system.color.accent` (11)

- `accent.ai`, `accent.info`, `accent.danger`, `accent.warning`, `accent.success`, `accent.contrast`
- `accent.muted.default`, `accent.muted.soft`
- `accent.overlay.hover`, `accent.overlay.pressed`, `accent.overlay.mixin`

### `system.color.brand` (30)

- `brand.focus.primary`, `brand.focus.critical`, `brand.focus.caution.outer`, `brand.focus.caution.inner`
- `brand.surface.primary.default`, `brand.surface.primary.strong`
- `brand.surface.critical.default`, `brand.surface.critical.strong`
- `brand.surface.caution.default`, `brand.surface.caution.strong`
- `brand.surface.positive.default`, `brand.surface.positive.strong`, `brand.surface.selected`
- `brand.accent.primary`, `brand.accent.critical`, `brand.accent.caution`, `brand.accent.positive`, `brand.accent.action`
- `brand.fg.primary.default`, `brand.fg.primary.strong`
- `brand.fg.critical.default`, `brand.fg.critical.strong`
- `brand.fg.caution.default`, `brand.fg.caution.strong`
- `brand.fg.positive.default`, `brand.fg.positive.strong`, `brand.fg.selected`
- `brand.border.primary`, `brand.border.critical`, `brand.border.caution`

### `system.color.shadow` (2)

- `shadow.base`, `shadow.ambient`

### `system.color.focus` (2)

- `focus.inverse`, `focus.contrast`

### `system.color.bg` (2, legacy — prefer `surface.*`)

- `bg.default`, `bg.alt.default`

## `base.size*` px scale

`size0`=0 · `size25`=2 · `size50`=4 · `size75`=6 · `size100`=8 · `size125`=10 · `size150`=12 ·
`size175`=14 · `size200`=16 · `size225`=18 · `size250`=20 · `size300`=24 · `size350`=28 ·
`size400`=32 · `size450`=36 · `size500`=40 · `size600`=48 · `size700`=56 · `size800`=64 ·
`size900`=72 · `size1000`=80 · `size1100`=88 · `size1200`=96 · `size1300`=104 · `size1400`=112
