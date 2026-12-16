# Canvas Kit Version / Upgrade Guide Matrix

Reference for `/sana-canvas-kit-version`. Verify against installed `node_modules`, not this table
alone — releases can ship out of band with this list.

## Package version pairing (approximate)

| `@workday/canvas-kit-react` | `@workday/canvas-tokens-web` | Styling model                          | Theme                     |
| ---------------------------- | ------------------------------ | --------------------------------------- | -------------------------- |
| `16.x`                        | `^4.4.0`                        | `createStyles`/`createStencil` + `cs`   | Sana Canvas (opt-in)        |
| `15.x`                        | `4.3.x`                         | `createStyles`/`createStencil` + `cs`   | Classic Canvas              |
| `14.x`                        | `3.x`                           | `cs` (style props deprecated in 14.1)   | Classic Canvas              |
| `13.x`                        | `2.x`                           | `createStyles` + style props            | Classic Canvas              |
| `10.x`–`12.x`                 | `0.1.x`–`2.x` (alongside legacy `@workday/canvas-kit-react/tokens`) | `createStyles` (introduced v10) + style props | Classic Canvas |
| `9.x` and below               | `@workday/canvas-kit-react/tokens` only | Emotion `styled()`, style props  | Classic Canvas              |

## Upgrade guides

| Version  | MCP resource (via `get-canvas-kit-upgrade-guides` / `get-canvas-upgrade-path`) | Raw GitHub fallback |
| -------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| v9–v16   | `docs://upgrade-guides/{N}.0-UPGRADE-GUIDE`    | `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/{N}.0-UPGRADE-GUIDE.mdx` |
| v4–v8    | —                                              | `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/{N}.0-UPGRADE-GUIDE.mdx` |

## Verify installed versions

**With the Canvas Kit MCP:** `get-canvas-project-context` (does not cover expressive icons).
**Without it:**

```bash
node -p "require('@workday/canvas-kit-react/package.json').version"
node -p "require('@workday/canvas-tokens-web/package.json').version"
node -p "require('@workday/canvas-kit-preview-react/package.json').version" 2>/dev/null
node -p "require('@workday/canvas-kit-labs-react/package.json').version" 2>/dev/null
node -p "require('@workday/canvas-kit-styling/package.json').version" 2>/dev/null
node -p "require('@workday/canvas-system-icons-web/package.json').version" 2>/dev/null
node -p "require('@workday/canvas-expressive-icons-web/package.json').version" 2>/dev/null
```

## MCP tools

- `get-canvas-upgrade-path` — guide URIs and per-major codemod commands scoped to installed → target
  major. One-time codemods (`v14-tokens`, `v14.1`, …) are in `/sana-canvas-kit-migration`.
- `get-canvas-kit-upgrade-guides` — resource links (`docs://upgrade-guides/{N}.0-UPGRADE-GUIDE`) for
  v9 through v16, plus `docs://llm-style-props-migration` and `docs://theming`.
