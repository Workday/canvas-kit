---
summary: A parent agent session runs a milestone and delegates each issue to a child session.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4281", "https://github.com/Workday/canvas-kit/issues/4269"]
---

# 0034: Run milestones from a parent session with a child session per issue

**Decision:** A parent agent session runs a milestone: it takes issues wave by wave, starts a child session for each, reviews the result and squash-merges it into the milestone branch. Handoffs are local by default, with issue PRs only in shared mode.

**Why:** A committed command makes every session run a milestone the same way, instead of the process living in an unlinked planning doc ([#4281](https://github.com/Workday/canvas-kit/issues/4281), [#4269](https://github.com/Workday/canvas-kit/issues/4269)). Why work is split between parent and child sessions isn't recorded. The date is when this was written down.

**Weighed:** Not recorded.

**Consequences:** The process is in [run-milestone.md](../../.cursor/commands/run-milestone.md). Issues must be self-contained, naming their branch, integration target and stop conditions.
