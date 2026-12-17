---
name: sana-canvas-kit-migration
description: >-
  Upgrade Canvas Kit across major versions. Always run codemods before manual edits. Use when
  migrating v9+, running @workday/canvas-kit-codemod, following upgrade guides, or bumping
  canvas-tokens-web / canvas-system-icons-web. Hands off leftover deprecations to
  /sana-canvas-kit-component-selection and leftover tokens to /sana-canvas-kit-tokens.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-version
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Migration

**Always run the codemod(s) before touching code by hand.** Codemods traverse the AST and apply
prescribed transforms — manual edits first waste time and miss patterns.

**REQUIRED SUB-SKILL:** `/sana-canvas-kit-version`. Run it first to confirm the installed version and
which upgrade guide(s) apply — don't re-derive version detection or upgrade-guide lookup here.

How to apply styles after migration → `/sana-canvas-kit-styling`. Leftover deprecated exports/props →
`/sana-canvas-kit-component-selection`. Leftover token paths → `/sana-canvas-kit-tokens`.

## When to apply

- Upgrading `@workday/canvas-kit-react` (or preview/labs packages) across major versions
- Migrating `@workday/canvas-tokens-web` or `@workday/canvas-system-icons-web`
- Following a version upgrade guide (v9 through v16)
- User asks "how do I migrate to Canvas Kit vN"

For the full codemod command list, see [references.md](references.md). For upgrade-guide prose:
**With the Canvas Kit MCP:** call `get-canvas-upgrade-path` (guides for your installed → target
range) or `get-canvas-kit-upgrade-guides` (all), then read `docs://upgrade-guides/{N}.0-UPGRADE-GUIDE`.
Its `codemods` field lists the per-major commands in order; add the one-time codemods
(`v14-tokens`, `v14.1`, `v15-icons`, `icon-migration`) from this skill when they apply.
**Without it:**
`https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/{N}.0-UPGRADE-GUIDE.mdx`.

## Hard rules

1. **Codemods run sequentially** — if you're on v14, run v15 before v16. Never skip a major.
2. **One version per isolated commit** — easier to review, revert, and bisect.
3. **Upgrade dependencies before running the codemod** — the codemod updates source, not
   `package.json`.
4. **Codemods only touch `.js`, `.jsx`, `.ts`, `.tsx`** — edit `.json`, `.mdx`, `.md`, and config
   manually.
5. **Codemods are not bulletproof** — always review the diff and run tests.

## Workflow

```
- [ ] Record installed versions (canvas-kit-react, canvas-tokens-web, canvas-system-icons-web)
- [ ] (MCP) get-canvas-upgrade-path → upgrade guides to read and per-major codemods
- [ ] Bump package.json dependencies to the target version (one major at a time)
- [ ] Install with the project's package manager
- [ ] Run npx @workday/canvas-kit-codemod@16 v<N> [path] for each major in the chain
- [ ] Run sub-codemods where applicable (see below)
- [ ] Commit codemod output alone; run linter/formatter
- [ ] Open that version's upgrade guide — manual checklist for items NOT marked 🤖
- [ ] /sana-canvas-kit-component-selection for leftover @deprecated exports/props
- [ ] /sana-canvas-kit-tokens for leftover token paths
- [ ] Run the project's typecheck and test scripts
- [ ] Repeat for next major until target reached
```

### Check installed versions

See `/sana-canvas-kit-version` for the full detection workflow and version matrix. **With the Canvas
Kit MCP:** `get-canvas-project-context`. **Without it:**

```bash
node -p "require('@workday/canvas-kit-react/package.json').version"
node -p "require('@workday/canvas-tokens-web/package.json').version"
node -p "require('@workday/canvas-system-icons-web/package.json').version"
```

### Run a version codemod

```sh
npx @workday/canvas-kit-codemod@16 v16 src/
```

Scope `[path]` to directories that need updating (`src/`, specific monorepo packages). Smaller scope
= faster runs and smaller diffs.

Alternative (temporary install):

```sh
yarn add @workday/canvas-kit-codemod@16 --dev
yarn canvas-kit-codemod v16 src/
yarn remove @workday/canvas-kit-codemod
```

### Version chain

Run each transform in order from your **installed** major to **target** major. The `v11` codemod
expects v10 source input, but there is no `v10` transform — the sequence jumps v9 → v11.

`v5` → `v6` → `v7` → `v8` → `v9` → `v11` → `v12` → `v13` → `v14` → `v15` → `v16`

### Sub-codemods (run outside the main chain)

Run each once when crossing the boundary it covers, **after** upgrading the dependency it expects:

| Transform        | When                                                         | Prerequisite                          |
| ---------------- | ------------------------------------------------------------ | ------------------------------------- |
| `v14-tokens`     | Leaving `@workday/canvas-kit-react/tokens` or upgrading from tokens-web v2 | See [Migration Codemod](https://workday.github.io/canvas-kit/?path=/docs/guides-tokens-migration-migration-codemod--docs) for prerequisites and supported boundaries |
| `v14.1`          | Migrating deprecated style props (`padding="s"`, etc.)       | Part of v14.1+ upgrade                |
| `v15-icons`      | Accent, applet, expressive icon APIs                         | v15 icon package changes              |
| `icon-migration` | Deprecated `@workday/canvas-system-icons-web` exports        | Bump icons to `^5.0.3` **before** running |

```sh
# Token migration (v13 → v14 token system)
npx @workday/canvas-kit-codemod@16 v14-tokens src/

# System icons (v5 Sana + v4 naming cleanup in one pass)
yarn add @workday/canvas-system-icons-web@^5.0.3
npx @workday/canvas-kit-codemod@16 icon-migration src/

# Accent/applet/expressive icons (v15)
npx @workday/canvas-kit-codemod@16 v15-icons src/
```

For v16 specifically, the `v16` codemod handles hyperlink props, card variant, and side panel variant.
Run `icon-migration` separately after upgrading system icons to v5.

### After each codemod

1. Review the full diff — codemods can miss dynamic patterns, string templates, and non-code files.
2. Open the matching upgrade guide. Items marked 🤖 were automated; everything else is your checklist.
3. Run leftover deprecation cleanup → `/sana-canvas-kit-component-selection`.
4. Run leftover token cleanup → `/sana-canvas-kit-tokens`.
5. Run the project's linter/formatter (formatting from codemods may not match project style).
6. Run the project's typecheck and test scripts.

## What codemods never do

- Upgrade or remove `package.json` dependencies
- Transform non-`.js`/`.jsx`/`.ts`/`.tsx` files
- Handle dynamic icon selection (variables built from strings, config without static imports)
- Migrate icons from packages other than `@workday/canvas-system-icons-web` (`icon-migration`)
- Cover every breaking change — upgrade guides list manual steps
- Guarantee zero regressions — QA review is required

## v16 quick reference

Canvas Kit v16 also requires separate packages:

```sh
yarn add @workday/canvas-tokens-web@^4.4.0 @workday/canvas-system-icons-web@^5.0.3
yarn add @workday/canvas-kit-react@^16
npx @workday/canvas-kit-codemod@16 v16 src/
npx @workday/canvas-kit-codemod@16 icon-migration src/
```

For Sana theme setup, fonts, and component visual changes, see the v16 upgrade guide
(`docs://upgrade-guides/16.0-UPGRADE-GUIDE`). MCP: `get-canvas-kit-upgrade-guides`,
`get-canvas-kit-icon-migration`.

## Anti-patterns

- ❌ Manual search-and-replace before running the codemod
- ❌ Skipping intermediate majors (v14 → v16 without v15)
- ❌ Mixing codemod output with unrelated feature work in one commit
- ❌ Running `icon-migration` before upgrading `@workday/canvas-system-icons-web`
- ❌ Assuming the codemod updated `package.json`
- ❌ Ignoring non-🤖 items in the upgrade guide

## Decision guide

```
Which major am I on?              → get-canvas-project-context (MCP) or node -p require('.../package.json').version
Which guides apply?               → get-canvas-upgrade-path (MCP; also lists per-major codemods)
Upgrading one major?              → bump deps → codemod v<N> → upgrade guide checklist
Crossing token system boundary?   → v14-tokens (then /sana-canvas-kit-tokens for leftovers)
Crossing style-props boundary?    → v14.1 (then /sana-canvas-kit-styling)
System icons deprecated?          → upgrade icons v5 → icon-migration
Accent/applet/expressive icons?   → v15-icons
Leftover @deprecated in code?     → /sana-canvas-kit-component-selection
Leftover old token paths?         → /sana-canvas-kit-tokens
```

## Additional resources

- Full codemod command table: [references.md](references.md)
- General codemod guidance:
  `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/CODEMODS.mdx`
- Icon migration: **With the Canvas Kit MCP:** `docs://icons/icon-migration-codemod` (via
  `get-canvas-kit-icon-migration`). **Without it:**
  `https://raw.githubusercontent.com/Workday/canvas-kit/master/modules/docs/mdx/icon-migration-codemod.mdx`
- Token migration codemod: **With the Canvas Kit MCP:** `docs://llm-token-migration-14` (via
  `get-canvas-kit-tokens`). **Without it:**
  `https://workday.github.io/canvas-kit/?path=/docs/guides-tokens-migration-migration-codemod--docs`
- MCP upgrade guides: `get-canvas-upgrade-path`, `get-canvas-kit-upgrade-guides`
