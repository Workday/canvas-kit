# Canvas Deprecation Reference

> **Verify in `node_modules` first.** Tables are hints. JSDoc `@deprecated` on the installed
> packages always wins.

## Installed package check

**With the Canvas Kit MCP:** `get-canvas-project-context`. **Without it:**

```bash
node -p "require('@workday/canvas-kit-react/package.json').version"
node -p "require('@workday/canvas-kit-preview-react/package.json').version"
```

Validation script (prints versions at start) — run `scripts/check-deprecated-usage.mjs` from this
skill's directory (or save it locally from the skill's resources):

```bash
node <path-to-this-skill>/scripts/check-deprecated-usage.mjs src/
```

## Component tier migrations (hints)

| Deprecated export          | From    | Replacement       | To                                                |
| -------------------------- | ------- | ----------------- | ------------------------------------------------- |
| `Switch`                   | Main    | `Switch`          | Preview                                           |
| `Radio`, `RadioGroup`      | Main    | `Radio`           | Preview                                           |
| `StatusIndicator`          | Main    | `StatusIndicator` | Preview                                           |
| `LabelText`                | Main    | `FormField.Label` | Main                                              |
| `AccentIcon`, `AppletIcon` | Main    | `ExpressiveIcon`  | Main                                              |
| `SidePanel`                | Preview | `SidePanel`       | **Main** (`@workday/canvas-kit-react/side-panel`) |

> Labs may not be installed. If JSDoc still points at Labs, check Main first.

## Component prop deprecations (examples)

| Component        | Deprecated prop            | Replacement                       |
| ---------------- | -------------------------- | --------------------------------- |
| `MenuItem`       | `isDisabled`               | `aria-disabled`                   |
| `CanvasProvider` | `theme`                    | CSS variables from `@workday/canvas-tokens-web` (global `:root` theming) |

`defaultBranding` replaces the deprecated `defaultCanvasTheme` export, not the `theme` prop.

Always read the component’s `*Props` interface.

## Style props & styling APIs

The entire Box style-prop system is deprecated. Do not migrate it here — use `/sana-canvas-kit-styling`
(`cs` + `createStyles` / `createStencil`, `handleCsProp` instead of `mergeStyles` / `styled` /
`boxStyleFn`).

## Tokens

Never `@workday/canvas-kit-react/tokens`. Individual deprecated paths (`system.space.*`, etc.) →
`/sana-canvas-kit-tokens`.

## How to verify in source

**With the Canvas Kit MCP:** `get-canvas-component` (exports/props) and `validate-canvas-tokens`
(token keys; only a few `system.space.*` keys are currently flagged as deprecated — cross-check with
`docs://tokens/v4/v4.4-token-reference`). **Without it:**

```bash
# Export deprecation
rg -B8 "export.*Switch" node_modules/@workday/canvas-kit-react/switch -n

# Prop deprecation
rg -B5 "@deprecated" node_modules/@workday/canvas-kit-react/menu

# Deprecated style props (confirm, then style via /sana-canvas-kit-styling)
rg "@deprecated" node_modules/@workday/canvas-kit-react/layout/lib/utils/ -B1

# Deprecated token paths
rg "@deprecated" node_modules/@workday/canvas-tokens-web/dist/es6 -A2
```
