---
summary: Import Canvas Kit code only from its public subpaths (`@workday/canvas-kit-react/<component>`), never from the package barrel or from `/lib`.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278", "https://github.com/Workday/canvas-kit/pull/652", "https://github.com/Workday/canvas-kit/pull/1762"]
---

# 0025: Import from public subpaths only

**Decision:** Import from a component's public subpath (`@workday/canvas-kit-react/button`), never the package barrel or a `/lib` folder. The same applies to Preview and Labs.

**Why:** ESLint says `/lib` "isn't available in production"; what that means isn't recorded, and no reason is given for avoiding the barrel. The rules came from [#652](https://github.com/Workday/canvas-kit/pull/652) and [#1762](https://github.com/Workday/canvas-kit/pull/1762). The date is when this was written down ([#4278](https://github.com/Workday/canvas-kit/issues/4278)).

**Weighed:** Not recorded.

**Consequences:** [eslint.config.js](../../eslint.config.js) enforces both, but the `/lib` rule misses Preview and Labs; see [open questions](../open-questions.md).
