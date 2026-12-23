---
summary: AGENTS.md is the entry point for agents; deeper rules live in the docs it links to, not in AGENTS.md itself.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4249", "https://github.com/Workday/canvas-kit/issues/4244", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L1-L5"]
---

# 0030: AGENTS.md is the agent entry point

**Decision:** `AGENTS.md` is the file an agent reads first. It holds commands and guardrails the repo doesn't otherwise reveal, and links to deeper rules instead of copying them.

**Why:** One instruction lives in one place and others link to it ([#4249](https://github.com/Workday/canvas-kit/issues/4249); [AGENTS.md at the time](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L1-L5)). Why the name isn't tool-specific is not recorded. The date is when this was written down.

**Weighed:** Not recorded.

**Consequences:** A rule that already has a home gets a link, not a restatement. [CLAUDE.md](../../CLAUDE.md) only imports `AGENTS.md`. The slimming planned in [#4244](https://github.com/Workday/canvas-kit/issues/4244) landed in [#4320](https://github.com/Workday/canvas-kit/pull/4320).
