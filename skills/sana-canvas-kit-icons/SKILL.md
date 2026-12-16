---
name: sana-canvas-kit-icons
description: >-
  Use Canvas Kit icons correctly. Covers SystemIcon, ExpressiveIcon, accent/applet icon migrations,
  sizing via the size prop, importing from @workday/canvas-system-icons-web, and running the
  icon-migration codemod. Use when adding icons, replacing deprecated AccentIcon/AppletIcon, or
  migrating @workday/canvas-system-icons-web to v5. For package tiers and deprecated exports see
  /sana-canvas-kit-component-selection; for codemod sequencing see /sana-canvas-kit-migration.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-version sana-canvas-kit-component-selection
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Icons

**REQUIRED SUB-SKILL:** `/sana-canvas-kit-version`. Icon package versions and deprecation metadata are
release-specific.

Deprecated exports (`AccentIcon`, `AppletIcon`, old system icon names) →
`/sana-canvas-kit-component-selection`. Running `icon-migration` or crossing major icon API boundaries →
`/sana-canvas-kit-migration`.

## When to apply

- Adding an icon to a Button (e.g. `TertiaryButton` with `icon`), Menu, Pill, or other Canvas component
- Replacing `AccentIcon`, `AppletIcon`, or deprecated `@workday/canvas-system-icons-web` exports
- Migrating to `@workday/canvas-system-icons-web` v5 (Sana Canvas Assets)
- Choosing between `SystemIcon`, `ExpressiveIcon`, and component `icon` props

## Packages and components

| Need | Import from | Render with |
| ---- | ----------- | ----------- |
| Standard UI icons | `@workday/canvas-system-icons-web` | `SystemIcon` from `@workday/canvas-kit-react/icon` |
| Expressive / marketing icons | `@workday/canvas-expressive-icons-web` | `ExpressiveIcon` from `@workday/canvas-kit-react/icon` |
| Deprecated accent/applet APIs | — | `ExpressiveIcon` (not `AccentIcon` / `AppletIcon`) |

Always import icon **assets** from the icon package and pass them to the Canvas Kit icon component.
Do not import icons from `@workday/canvas-kit-react` itself.

## Core rules

1. **Use the `size` prop on `SystemIcon` / `ExpressiveIcon`**, not CSS width/height. `Svg` has no
   size props; if you style a raw `Svg`, set `svgStencil`'s `size` var (its `width`/`height` vars
   are deprecated).
2. **Pair icon-only controls with an accessible name.** Icon-only buttons need `aria-label`
   or `aria-labelledby`. Add a `Tooltip` only as supplementary help — see
   `/sana-canvas-kit-accessibility`.
3. **Verify deprecations in `node_modules`.** `@deprecated` JSDoc on the installed export wins over
   static tables.
4. **Run codemods before hand-editing icon imports.** `icon-migration` reads
   `system.deprecated.metadata.json` from the installed icons package.
5. **Upgrade the icons package first.** Install `@workday/canvas-system-icons-web@^5.0.3` before
   running `icon-migration`.

**With the Canvas Kit MCP:** `search-canvas-icons` confirms an icon export exists in the installed
`@workday/canvas-system-icons-web` and resolves old/migration names; `get-canvas-kit-icon-migration`
returns `docs://icons/icon-migration` (full deprecated → replacement table) and
`docs://icons/icon-migration-codemod`. Use these before hand-searching `node_modules`. **Without
it:** read `dist/metadata/system.deprecated.metadata.json` in the installed icons package.

## Sizing

```tsx
import {SystemIcon} from '@workday/canvas-kit-react/icon';
import {plusIcon} from '@workday/canvas-system-icons-web';

<SystemIcon icon={plusIcon} size="md" />
```

Prefer the named sizes over raw pixel values — `SystemIcon`: `xxs` 14px, `xs` 16px, `sm` 18px,
`md` 20px, `lg` 24px (default), `xl` 32px; `ExpressiveIcon`: `xs`–`xl`. Any other string is passed
through as raw CSS (`size="m"` produces invalid CSS).

## Migration

### System icons (v5)

```sh
yarn add @workday/canvas-system-icons-web@^5.0.3
npx @workday/canvas-kit-codemod@16 icon-migration src/
```

`icon-migration` only touches `@workday/canvas-system-icons-web`. It does not handle dynamic icon
selection built from runtime strings.

### Accent, applet, expressive (v15)

```sh
npx @workday/canvas-kit-codemod@16 v15-icons src/
```

Use this for `AccentIcon` / `AppletIcon` → `ExpressiveIcon` and related v15 icon API changes.

## Workflow

```text
- [ ] /sana-canvas-kit-version — confirm icons package generation
- [ ] Pick SystemIcon vs ExpressiveIcon
- [ ] Import the asset from the icon package; pass via icon={...}
- [ ] Confirm the icon export exists (MCP `search-canvas-icons`, or the installed package)
- [ ] Use the size prop on SystemIcon/ExpressiveIcon; no CSS width/height overrides
- [ ] Verify export is not @deprecated (/sana-canvas-kit-component-selection)
- [ ] Icon-only control has an accessible name (/sana-canvas-kit-accessibility)
- [ ] For bulk renames, run icon-migration or v15-icons before manual edits
```

## Anti-patterns

- ❌ `AccentIcon` / `AppletIcon` in new code
- ❌ CSS `width` / `height` on icons instead of the `size` prop; `size="m"` / `size="s"` (not valid sizes)
- ❌ Icon-only button with no accessible name
- ❌ Hand-renaming dozens of icon imports before running `icon-migration`
- ❌ `icon-migration` before upgrading `@workday/canvas-system-icons-web` to v5
- ❌ Expecting codemods to fix dynamic/runtime icon selection

## Additional resources

- Icon migration codemod: **With the Canvas Kit MCP:** `docs://icons/icon-migration-codemod`.
  **Without it:**
  `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/icon-migration-codemod.mdx`
- Icon component exports/deprecations: **With the Canvas Kit MCP:** `get-canvas-component` with
  `Icon`. Component examples:
  `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/react/icon/stories/Assets.mdx`
- v15 icon transforms: **With the Canvas Kit MCP:** `docs://upgrade-guides/15.0-UPGRADE-GUIDE`
  ("Codemod Transformations for Icons"). **Without it:**
  `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/15.0-UPGRADE-GUIDE.mdx`
- v16 icon package bump: `/sana-canvas-kit-migration`
