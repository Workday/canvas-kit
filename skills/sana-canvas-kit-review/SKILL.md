---
name: sana-canvas-kit-review
description: >-
  Review a consumer app's changed files for Canvas Kit design-system consistency: deprecated style
  props, Box/Flex/Grid in new code, legacy token paths, missing accessible names, color-only status,
  and component misuse. Use when the user asks to review a diff/PR/branch for Canvas Kit
  compliance, "does this follow our design system", or before opening a PR that touches Canvas Kit
  components. Report-only unless the user explicitly asks to fix.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-version sana-canvas-kit-tokens sana-canvas-kit-styling sana-canvas-kit-accessibility sana-canvas-kit-design-principles sana-canvas-kit-component-selection sana-canvas-kit-icons sana-canvas-kit-migration
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Consumer Review

Report-only design-system review for **consumer apps** that depend on `@workday/canvas-kit-react`.
It reviews app code that *uses* Canvas Kit, not the library's own source.

**Do not fix anything unless the user explicitly asks.** Report findings with file:line references
and which sub-skill covers the fix.

## When to apply

- User asks to review a diff/branch/PR for Canvas Kit or design-system compliance
- Before opening a PR that touches Canvas Kit components, styling, or tokens
- User asks "does this follow our design system" or "check this for deprecated patterns"

## Workflow

```
- [ ] Get version context once — note current vs older generation for the report
- [ ] Determine the diff scope (changed files only, not the whole repo)
- [ ] With the Canvas Kit MCP: run validate-canvas-code on each changed file (see below)
- [ ] Run the grep checklist below against changed files (always — the MCP tool has gaps)
- [ ] For each hit, classify: blocking (deprecated/incorrect) vs advisory (style preference)
- [ ] Spot-check accessible names, keyboard support, and color-only signals by reading the JSX
      (grep can't verify these — see /sana-canvas-kit-accessibility)
- [ ] Spot-check component choice against /sana-canvas-kit-design-principles for anything non-obvious
- [ ] Produce a report grouped by sub-skill; do not apply fixes unless asked
```

### Version context

**With the Canvas Kit MCP:** call `get-canvas-project-context` (installed Canvas packages, MCP index
version, and version drift). **Without it:** run `/sana-canvas-kit-version`.

### Determine scope

```bash
git branch --show-current
git fetch origin 2>/dev/null || true
BASE_BRANCH=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||')
if [ -z "$BASE_BRANCH" ]; then
  for candidate in main master develop; do
    if git show-ref --verify --quiet "refs/remotes/origin/$candidate"; then
      BASE_BRANCH=$candidate
      break
    fi
  done
fi
MERGE_BASE=""
if [ -n "$BASE_BRANCH" ]; then
  MERGE_BASE=$(git merge-base "origin/$BASE_BRANCH" HEAD 2>/dev/null || git merge-base "$BASE_BRANCH" HEAD 2>/dev/null)
fi
if [ -z "$MERGE_BASE" ]; then
  echo "Could not resolve merge base — using uncommitted changes only" >&2
fi
# Committed branch changes (if a merge base exists) + uncommitted staged/unstaged changes.
# --diff-filter=d drops deleted files, which rg can't open.
FILES=$( {
  if [ -n "$MERGE_BASE" ]; then
    git diff --name-only --diff-filter=d "$MERGE_BASE"...HEAD -- '*.tsx' '*.ts' '*.jsx' '*.js'
  fi
  git diff --name-only --diff-filter=d HEAD -- '*.tsx' '*.ts' '*.jsx' '*.js'
} | sort -u)
echo "$FILES"
```

Scope every grep below to this file list, not the whole repo — a repo-wide sweep surfaces
pre-existing debt that isn't this change's responsibility (mention it separately if asked). If
`$FILES` is empty, stop: `rg` with no path arguments searches the whole working directory.

### MCP validation (when connected)

**With the Canvas Kit MCP:** for each changed file, call `validate-canvas-code` with
`{"filePath": "<changed file>", "projectPath": "<repo root>"}`. It reports:

- `@workday/canvas-*` imports that don't resolve in the project's `node_modules`
- imports of components the MCP catalog marks deprecated (e.g. `@workday/canvas-kit-react/layout`
  for Box/Flex/Grid, Main `…/switch`, Main `…/radio`, Main `…/status-indicator`)
- raw hex colors
- token keys not in the catalog (`invented-identifier` — also how `system.legacy.*` shows up) or
  not found in the installed `@workday/canvas-tokens-web` (`unverified-token`)

Send any token keys you're unsure about to `validate-canvas-tokens`. **Still run the grep checklist.**
`validate-canvas-code` does **not** check:

- style props, JSX layout primitives, `cs` arrays, `mergeStyles`, render-time
  `createStyles`/`createStencil`, focus-suppression helpers, or deprecated props like `isDisabled`
- deprecated token families (`system.space.*`, `system.color.text|icon|bg.*`) — the current
  catalog marks no token as deprecated, so these pass as valid
- multi-line `import {…}` statements — it reads files one line at a time, so wrapped imports are
  skipped

**Without it:** use the grep checklist only (it includes a raw-hex fallback).

### Grep checklist

Run each against the changed-file list (`rg -n '<pattern>' -- $FILES`). All patterns work with
`rg`'s default engine (no lookaround).

| Pattern | Flags | What it means | Sub-skill |
| ------- | ----- | -------------- | --------- |
| `<(Flex\|Box\|Grid\|Stack\|HStack\|VStack)\b` | JSX usage (check the import is Canvas Kit) | Layout primitive discouraged in new code | `/sana-canvas-kit-styling` |
| `\b(padding\|margin)\w*=["{]` or `\b(gap\|rowGap\|columnGap\|depth\|backgroundColor\|background\|border\w*\|flexDirection\|alignItems\|justifyContent\|display)=["{]` | on Canvas components (not native `<svg>`/`<table>`) | Deprecated style props | `/sana-canvas-kit-styling` |
| `canvas-kit-react/tokens` | import | Legacy token package | `/sana-canvas-kit-tokens` |
| `system\.space\.` | usage | Deprecated spacing namespace | `/sana-canvas-kit-tokens` |
| `system\.color\.(text\|icon)\.` | usage | Deprecated color families | `/sana-canvas-kit-tokens` |
| `system\.color\.bg\.`, then drop lines matching `bg\.(default\|alt\.default)\b` | usage | Deprecated `bg.*` paths (`bg.default` and `bg.alt.default` survive; `surface.*` preferred) | `/sana-canvas-kit-tokens` |
| `\b(system\|base\|brand\|component)\.(legacy\|sana)\.` | usage | Internal legacy/Sana namespaces, not for app code | `/sana-canvas-kit-tokens` |
| `#[0-9a-fA-F]{3,8}\b` | usage (skip comments/test fixtures) | Raw hex color — use a token | `/sana-canvas-kit-tokens` |
| `createStyles\(` or `createStencil\(` | inside a function body (not module scope) | Style/stencil defined at render time | `/sana-canvas-kit-styling` |
| `cs=\{\[` | JSX prop | `cs` array — ambiguous merge order | `/sana-canvas-kit-styling` |
| `mergeStyles\(` | usage | Deprecated merge helper | `/sana-canvas-kit-styling` |
| `data-whatinput` or `hideMouseFocus` or `mouseFocusBehavior` | usage | Removed (`InputProvider`) / deprecated focus-suppression pattern | `/sana-canvas-kit-accessibility` |
| `placeholder=` | manual read: is there a Label / `aria-label` / `aria-labelledby`? | Placeholder as sole label | `/sana-canvas-kit-accessibility` |
| `\bisDisabled\b` | on `Menu.Item` | Deprecated prop → `aria-disabled` (blocking) | `/sana-canvas-kit-component-selection` |
| `<Menu\.Item\b[^>]*\bdisabled\b` | single-line JSX | Native `disabled` hides the item from keyboard discovery → prefer `aria-disabled` (advisory) | `/sana-canvas-kit-accessibility` |
| `@workday/canvas-kit-react/(switch\|radio\|status-indicator)['"]` or `@workday/canvas-kit-preview-react/side-panel['"]` | import | Deprecated export — a Preview/Labs replacement exists | `/sana-canvas-kit-component-selection` |

Don't flag Preview imports in general — Preview is where several recommended replacements live
(`Switch`, `Radio`, `MultiSelect`, `StatusIndicator`). Labs imports are advisory only (less stable
API); note them, don't block on them. **With the Canvas Kit MCP:** confirm any import you're unsure
about with `get-canvas-component` (`deprecated`, `deprecatedProps`).

```bash
if [ -z "$FILES" ]; then
  echo "No changed source files — nothing to review"
else
  rg -n "canvas-kit-react/tokens|system\.space\.|mergeStyles\(" -- $FILES
  rg -n "\b(system|base|brand|component)\.(legacy|sana)\." -- $FILES
  rg -n "system\.color\.(text|icon)\." -- $FILES
  rg -n "system\.color\.bg\." -- $FILES | rg -v "bg\.(default|alt\.default)\b"
  rg -n "#[0-9a-fA-F]{3,8}\b" -- $FILES
  rg -n "<(Flex|Box|Grid|Stack|HStack|VStack)\b" -- $FILES
  rg -n '\b(padding|margin)\w*=["{]|\b(gap|rowGap|columnGap|depth|backgroundColor|background|border\w*|flexDirection|alignItems|justifyContent|display)=["{]' -- $FILES
  rg -n "createStyles\(|createStencil\(" -- $FILES
  rg -n "cs=\{\[" -- $FILES
  rg -n "data-whatinput|hideMouseFocus|mouseFocusBehavior" -- $FILES
  rg -n "placeholder=" -- $FILES
  rg -n "\bisDisabled\b" -- $FILES
  rg -n "<Menu\.Item\b[^>]*\bdisabled\b" -- $FILES
  rg -n "@workday/canvas-kit-react/(switch|radio|status-indicator)['\"]|@workday/canvas-kit-preview-react/side-panel['\"]" -- $FILES
fi
```

`$FILES` is intentionally unquoted so each path becomes its own argument (assumes no spaces in
paths). The `bg.*` filter drops a whole line, so a line holding both `bg.default` and a deprecated
`bg.*` token is missed — read `bg.default` hits if in doubt.

Review `createStyles`/`createStencil` hits manually — only flag definitions inside a function body
(render-time), not module-scope stencils. Review `placeholder=` hits by reading the surrounding JSX.

### Manual checks (grep can't catch these)

Read the actual JSX/TSX for changed files, not just grep matches:

- **Color-only signals** — does an error/required/status indicator rely on color alone, with no
  icon or text? (`/sana-canvas-kit-accessibility`, `/sana-canvas-kit-tokens`)
- **Icon-only controls** — does every icon-only button/control have an accessible name (Tooltip,
  `aria-label`, or `aria-labelledby`)? (`/sana-canvas-kit-accessibility`)
- **Keyboard support** — can every new interactive element be reached and operated without a
  mouse? (`/sana-canvas-kit-accessibility`)
- **Component fit** — is the chosen component right for the cardinality/use case (e.g. `Select`
  for a 3-option yes/no choice, `Modal` for a dense table)? (`/sana-canvas-kit-design-principles`)
- **One primary action** — more than one `PrimaryButton` in the same view?
  (`/sana-canvas-kit-design-principles`)
- **Redundant stencil `boxSizing`** — is `boxSizing: 'border-box'` set inside a `createStencil`
  `base`? Stencils already inject it; flag as unnecessary (`/sana-canvas-kit-styling`)

## Report format

Group findings by sub-skill, not by file. For each finding: `file:line`, the pattern/issue, and one
line on the fix (don't apply it). End with a version-context line (from [Version context](#version-context))
so the reader knows which generation's rules were applied.

```
## Canvas Kit Review — <branch/PR>

Version context: Canvas Kit <X> (current/older), tokens-web <Y>

### /sana-canvas-kit-styling
- src/Foo.tsx:42 — `<Flex gap="m">` (deprecated style prop) → createStyles + cs
- src/Bar.tsx:10 — createStencil called inside render → hoist to module scope

### /sana-canvas-kit-tokens
- src/Foo.tsx:18 — `system.color.bg.critical.default` (deprecated `bg.*`) → `system.color.surface.*`
- src/Foo.tsx:31 — `#d93025` raw hex → semantic token

### /sana-canvas-kit-accessibility
- src/Baz.tsx:55 — icon-only TertiaryButton with no aria-label/Tooltip

### /sana-canvas-kit-design-principles
- src/Form.tsx:70 — two PrimaryButtons in the same view

(none) if a category has no findings — don't list empty categories with no context.
```

## Anti-patterns

- ❌ Applying fixes without being asked — this skill reports, it doesn't edit
- ❌ Grepping the whole repo instead of the diff scope (surfaces unrelated pre-existing debt)
- ❌ Treating every grep hit as blocking without reading context (e.g. `cs={{ margin: 0 }}` single
  property override is fine; `cs={[a, b]}` array is the actual anti-pattern)
- ❌ Skipping the manual accessibility/component-fit checks because grep found nothing
- ❌ Running this skill without first getting version context (`get-canvas-project-context` or
  `/sana-canvas-kit-version`)
- ❌ Treating a clean `validate-canvas-code` result as a pass — it skips style props, layout
  primitives, deprecated token families, and multi-line imports

## Decision guide

```
Reviewing a diff/branch/PR for Canvas Kit compliance?  → this skill
Reviewing Canvas Kit library source itself?             → out of scope for this skill
Found a styling issue?                                   → /sana-canvas-kit-styling
Found a token issue?                                     → /sana-canvas-kit-tokens
Found an a11y issue?                                     → /sana-canvas-kit-accessibility
Found a deprecated export/prop?                          → /sana-canvas-kit-component-selection
Found a component-choice issue?                          → /sana-canvas-kit-design-principles
User asks to fix what was found?                         → apply the linked sub-skill's guidance
```

## Additional resources

- Styling rules: `/sana-canvas-kit-styling`
- Token rules: `/sana-canvas-kit-tokens`
- Accessibility rules: `/sana-canvas-kit-accessibility`
- Deprecation/package tiers: `/sana-canvas-kit-component-selection`
- Component usage/dos-donts: `/sana-canvas-kit-design-principles`
- Version detection: `/sana-canvas-kit-version` (or MCP `get-canvas-project-context`)
- Automated checks: MCP `validate-canvas-code`, `validate-canvas-tokens`, `get-canvas-component`
