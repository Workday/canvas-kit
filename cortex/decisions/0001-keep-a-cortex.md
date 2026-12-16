---
summary: Keep Canvas Kit's rationale in plain Markdown alongside the code, separate from live tracker status.
status: accepted
decided-by: owner
date: 2026-12-04
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4269"]
---

# 0001: Keep Canvas Kit's why in a cortex

**Decision:** Keep Canvas Kit's decisions, open questions, milestone rationale, and current focus in
plain Markdown under `cortex/`. Keep issue and pull request status in GitHub and look it up live.
Use [repo-cortex](https://github.com/alanbsmith/repo-cortex) to scaffold and check the files.

**Why:** As recorded in the [repo intelligence epic](https://github.com/Workday/canvas-kit/issues/4269),
the reasons behind Canvas Kit's choices live in people's heads, scattered MDX, and PR threads.
The code says what and the tracker says when, but not why, so every new agent session and new
teammate has to be re-briefed. A cortex lets them recover that context without a briefing.

**Weighed:** not recorded.

**Consequences:** Start planning at the [cortex index](../README.md) and follow its links to the
source for each question. Supersede decisions instead of rewriting their rationale, and run
`yarn cortex:check` after editing the cortex. This is repository tooling only; it doesn't change
published Canvas Kit packages.
