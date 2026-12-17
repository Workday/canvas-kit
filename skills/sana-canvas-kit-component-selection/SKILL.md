---
name: sana-canvas-kit-component-selection
description: >-
  Avoid deprecated Canvas Kit exports and props. Prefers Preview when Main is @deprecated, and Labs
  when Preview is @deprecated. Use when checking Main vs Preview vs Labs, verifying JSDoc
  @deprecated tags, or when the user mentions deprecated, preview, or labs. For which token to use
  see /sana-canvas-kit-tokens; for createStyles/cs see /sana-canvas-kit-styling; for building new components
  see /sana-canvas-kit-builder.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-version
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit deprecation & package tiers

**Never introduce or recommend anything carrying `@deprecated`.** Verify in installed `node_modules`
before choosing an export or prop.

**REQUIRED SUB-SKILL:** `/sana-canvas-kit-version`. Deprecation status is version-specific — run it
first so you know which generation's rules apply before checking JSDoc.

Which token → `/sana-canvas-kit-tokens`. How to style (`cs`, stencils) → `/sana-canvas-kit-styling`.
Building a new component → `/sana-canvas-kit-builder`. Choosing between components for a use case →
`/sana-canvas-kit-design-principles`.

## Package tiers

| Tier        | Package                             | When to use                                           |
| ----------- | ----------------------------------- | ----------------------------------------------------- |
| **Main**    | `@workday/canvas-kit-react`         | Default for stable, non-deprecated components         |
| **Preview** | `@workday/canvas-kit-preview-react` | When Main is `@deprecated` and JSDoc says use Preview |
| **Labs**    | `@workday/canvas-kit-labs-react`    | When Preview is `@deprecated` and JSDoc says use Labs |

Preview and Labs are not “always better.” Use them only when the export you need is `@deprecated`
and the JSDoc points there.

**Figma pills / badges:** Preview `StatusIndicator` (`emphasis="low"`) is the usual Canvas Kit
stand-in, but many Figma frames use a **custom** pill treatment. Confirm the node is a library
`StatusIndicator` (or Code Connect) before reaching for it — otherwise rebuild the custom chrome
with `createStyles`/`createStencil` and tokens on a plain element.

> **Labs may not be installed.** If JSDoc points to Labs, first check whether the component has
> since landed in Main (as `SidePanel` did). If it only exists in Labs and
> `@workday/canvas-kit-labs-react` isn't installed (`get-canvas-project-context` or `node_modules`),
> say so rather than adding the package.

## Core rules

1. **Check installed versions** — deprecations vary by release; always read the installed source,
   not static tables alone.
2. **JSDoc is the source of truth** — `@deprecated` tag + replacement message on the export or prop.
3. **Follow the chain** — Main → Preview → Labs → removal.
4. **Match nearby imports** — prefer the tier the file already uses when both are valid.
5. **Style props on `Box`/`Flex` are deprecated** — use `cs` + `createStyles`/`createStencil`
   (`/sana-canvas-kit-styling`). Do not teach the migration here.
6. **Legacy kit tokens are deprecated** — never `@workday/canvas-kit-react/tokens`; use
   `@workday/canvas-tokens-web` (`/sana-canvas-kit-tokens`).

## What can be deprecated

| Category            | Where to check                   | Example                                  |
| ------------------- | -------------------------------- | ---------------------------------------- |
| **Exports**         | JSDoc above `export`             | Main `Switch` → Preview                  |
| **Component props** | JSDoc on `*Props`                | `disabled` → `aria-disabled`             |
| **Style props**     | `*StyleProps` / Box style system | `padding="s"` → `cs` (see styling skill) |
| **Tokens**          | JSDoc on token paths             | `system.space.*` (see tokens skill)      |

## Workflow

```
- [ ] Inventory imports in the target file(s)
- [ ] Candidate export/prop
- [ ] Confirm export is NOT @deprecated in node_modules
- [ ] Confirm each prop is NOT @deprecated
- [ ] If deprecated, follow JSDoc replacement (tier or prop)
- [ ] Run validate-canvas-code (MCP) and the pattern check on changed files
```

### Verify exports

**With the Canvas Kit MCP:** `get-canvas-component` (or `search-canvas-components`) with the
component name → check `deprecated`, `recommended`, `deprecatedExports`, `deprecatedProps` and
`availability` against the installed project. If the installed version differs from the catalog's,
confirm the replacement message in the installed JSDoc. For token keys use `validate-canvas-tokens`.
**Without it:**

```bash
rg -n "export (const|function|class|interface|type) SymbolName" \
  node_modules/@workday/canvas-kit-react \
  node_modules/@workday/canvas-kit-preview-react \
  node_modules/@workday/canvas-kit-labs-react
```

Read the JSDoc above the export. If `@deprecated`, do not use it.

### Verify props

```bash
rg -n "interface \w+Props" node_modules/@workday/canvas-kit-react/<component> -A30
rg -B5 "@deprecated" node_modules/@workday/canvas-kit-react/<component>
```

### Follow the replacement

| Pattern in JSDoc                                 | Action                                           |
| ------------------------------------------------ | ------------------------------------------------ |
| `Please use [X] in Preview`                      | Import from `@workday/canvas-kit-preview-react`  |
| `Please use [X] in Labs`                         | Check Main first; else Labs (only if installed)  |
| `Use cs prop with createStencil or createStyles` | `/sana-canvas-kit-styling`                           |
| `Use @workday/canvas-tokens-web`                 | `/sana-canvas-kit-tokens`                            |
| `Use aria-disabled`                              | Replace `disabled` prop; see `/sana-canvas-kit-accessibility` |
| `Use handleCsProp`                               | Replace `mergeStyles` when merging `cs`          |

### Validate

**With the Canvas Kit MCP:** call `validate-canvas-code` with `filePath` for each changed file. It
reports unresolvable `@workday/canvas-*` imports, deprecated component entry points (e.g. Main
`Radio`/`Switch`/`StatusIndicator`, Preview `SidePanel`), deprecated named exports
(`AccentIcon`/`AppletIcon`), deprecated tokens (`system.space.*`), raw hex colors, and tokens
missing from the catalog. It does **not** detect style props, `Box`/`Flex`/`Grid` usage, barrel or
legacy-token imports, or `mergeStyles`, and it takes one file per call — so always run the pattern
check below as well.

**Pattern check (with or without the MCP):** from the project root, run
`scripts/check-deprecated-usage.mjs` from this skill's directory (or save it locally from the
skill's resources) — absolute or relative paths both work:

```bash
node <path-to-this-skill>/scripts/check-deprecated-usage.mjs <file-or-dir> [more paths...]
```

If you can't run the script:

```bash
rg -n "@workday/canvas-kit-react/tokens|from ['\"]@workday/canvas-kit-(react|preview-react|labs-react)['\"]|\b(AccentIcon|AppletIcon|LabelText|mergeStyles|boxStyleFn|useTheme)\b|system\.space\." <paths>
rg -n '<(Box|Flex|Grid|Stack|HStack|VStack)\b' <paths>
rg -nU '<(Box|Flex|Grid|Text)\b[^<>]*?\s(padding|margin|gap|depth|backgroundColor)\s*=' <paths>
```

Check layout primitives and style props separately: a `Flex` imported from the public `layout`
subpath can still be a layout finding even with no style props.

## Red flags

Confirm each against installed JSDoc before acting:

- Main `Switch`, `Radio`, `RadioGroup`, `StatusIndicator` in new UI
- `AccentIcon`, `AppletIcon`, `LabelText`
- Style props on `Box`/`Flex` (`margin`, `padding`, `display`, …)
- `boxStyleFn`, `styled`, `mergeStyles`, `theme` / `useTheme`
- `@workday/canvas-kit-react/tokens` or `canvas.*`
- Ignoring `@deprecated` because “it still works”

## Additional resources

- Hint tables: [references.md](references.md) (verify in `node_modules` first)
- How to style after leaving style props: `/sana-canvas-kit-styling`
- Which token path to use: `/sana-canvas-kit-tokens`
- Accessibility (labels, keyboard, ARIA): `/sana-canvas-kit-accessibility`
