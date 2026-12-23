---
summary: Guidance for apps that use Canvas Kit (consumers) is kept separate from guidance for working on this repo (maintainers); which directory each lives in is an open question.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-22
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4269", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L360-L372", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills/README.md#L5-L16"]
---

# 0031: Keep consumer skills separate from maintainer tooling

**Decision:** Guidance for apps that use Canvas Kit (consumers) is separate from guidance for working on this repo (maintainers), and a session doesn't apply one to the other. Which directory each lives in isn't decided here.

**Why:** The two differ: consumers use `system.*` tokens and avoid deprecated exports, while library code follows `STYLE.md` ([AGENTS.md at the time](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L360-L372), [skills/README.md](../../skills/README.md)). The date is when this was written down.

**Weighed:** Not recorded.

**Consequences:** Before adding a skill or command, decide which audience it serves. Some maintainer-only skills live in `skills/` beside consumer ones; where they belong is in [open questions](../open-questions.md).
