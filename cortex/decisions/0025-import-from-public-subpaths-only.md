---
summary: Import Canvas Kit code only from its public subpaths (`@workday/canvas-kit-react/<component>`), never from the package barrel or from `/lib`.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/652", "https://github.com/Workday/canvas-kit/pull/1762"]
---

# 0025: Import from public subpaths only

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** Import Canvas Kit code from a component's public subpath, for example
`@workday/canvas-kit-react/button`. Don't import the bare package (`@workday/canvas-kit-react`), and
don't import anything under a component's `/lib/` folder
(`@workday/canvas-kit-react/button/lib/BaseButton`). The docs and lint rules name the main package;
the same shape applies to the Preview and Labs packages (`@workday/canvas-kit-preview-react/<component>`).

**Evidence that this is the rule:** This is the best-evidenced rule in this set, because the code
enforces it. On `support`, both are ESLint errors in
[eslint.config.js](../../eslint.config.js) (`workday-custom-rules/use-ck-slash-imports` and
`workday-custom-rules/restricted-imports`), implemented in
[utils/custom-lint-rules](../../utils/custom-lint-rules/index.js).

- `restricted-imports` flags an import under `<component>/lib`. It was added in
  [#652 "Add invalid import rule"](https://github.com/Workday/canvas-kit/pull/652).
  Its pattern only matches `@workday/canvas-kit-react/<component>/lib`. A `/lib` import from
  `@workday/canvas-kit-preview-react` or `@workday/canvas-kit-labs-react` isn't flagged, because the
  pattern doesn't match a hyphen in the package name, so the rule's coverage of the other tiers is a
  gap and not a decision (see [open questions](../open-questions.md)).
- `use-ck-slash-imports` flags an import of the bare `@workday/canvas-kit-react`,
  `-preview-react` or `-labs-react` package and says to import from the subdirectory. It was added in
  [#1762 "Add custom lint rule to encourage CK slash imports"](https://github.com/Workday/canvas-kit/pull/1762).
- The restatement in prose is on `master` only: the
  [Imports section of STYLE.md at `63cf447c4`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md#L325-L331)
  and the "Do" and "Don't" lists in
  [AGENTS.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L412) and [L426](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L426).
  No doc on `support` states the rule in prose, and the issue's term "public subpath" comes from those
  `master` files.

**Why:** Recorded for `/lib`, not recorded for the barrel.

- **`/lib`:** the lint message says "The /lib directory isn't available in production." STYLE.md on
  `master` says the same ("`/lib` isn't part of the published output"). The mechanism is partly
  visible: `utils/publish.js` writes a `package.json` into each component folder pointing `main`,
  `module` and `types` at `dist`, and `/lib` has no such entry. But `modules/react/package.json` lists
  `*/lib/*` in `files`, so `/lib` source is in the published package. What the message means by
  "available in production" isn't recorded (see [open questions](../open-questions.md)).
- **The barrel:** the rule's description says only that it is meant to "encourage imports from canvas-kit
  subdirectories". Why subpaths are preferred over the barrel: not recorded. The package sets
  `"sideEffects": false`, but nothing connects that to this rule.

**Weighed:** Not recorded. The lint rule for the barrel is described as encouraging the subpath import,
and its commit has no description.

**Consequences:** New code, examples and docs import from subpaths, and ESLint fails otherwise, so the
rule is checked in `yarn lint`. The barrel `modules/react/index.ts` still exists and is part of the
package, so the rule is about how to import, not about what is published.
