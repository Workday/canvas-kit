---
summary: Agent session artifacts (Cursor plan files, Claude session files and similar) are never committed; shared maintainer commands are the named exception.
status: accepted
decided-by: owner
date: 2026-12-09
updated: 2026-12-18
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4241", "https://github.com/Workday/canvas-kit/pull/4319", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L73-L86"]
---

# 0033: Never commit agent session artifacts

**Decision:** Files agents write while working (Cursor and Claude plans, debug sessions, session state) are never committed. Shared maintainer commands, the Cursor commands folder, are the named exception.

**Why:** They are personal scratch work, not part of the source, and should be impossible to commit by accident ([#4241](https://github.com/Workday/canvas-kit/issues/4241)). The date is when this was written down.

**Weighed:** Not recorded.

**Consequences:** Don't stage one, even "for reference". [.gitignore](../../.gitignore) now enforces this and also allows shared skills and Claude commands, which is wider than the exception above; see [open questions](../open-questions.md).
