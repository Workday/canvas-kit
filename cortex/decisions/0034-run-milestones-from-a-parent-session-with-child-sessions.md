---
summary: A parent agent session runs a milestone and delegates each issue to a child session.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-10
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4281", "https://github.com/Workday/canvas-kit/issues/4269"]
---

# 0034: Run milestones from a parent session with a child session per issue

**Status:** proposed. Nobody is recorded as having chosen this, so `decided-by` is `unknown`. The
`date` above is the recording date (2026-12-09), not a decision date.

**Decision:** A milestone is run by a parent agent session. It works on a feature branch for the
milestone, takes the issues wave by wave, starts a child session for each issue, reviews each
issue's changes, and squash-merges them into the milestone branch. Issue handoffs are local by
default; issue pull requests are used only in shared mode. The original model is described in
[#4281](https://github.com/Workday/canvas-kit/issues/4281): "feature branch per milestone, waves,
child session per issue, parent review, squash-merge, status labels, human gates".

**Why:** [#4281](https://github.com/Workday/canvas-kit/issues/4281) says why the model should be a
committed command: it "exists only in a planning doc", and a committed command "makes every session
run it the same way". The
[repo intelligence epic](https://github.com/Workday/canvas-kit/issues/4269) names the goal as a
maintainer being able to say "run milestone <name>" and an agent following one documented workflow.
Why the work is split into a parent session and child sessions, rather than one session per
milestone: not recorded. The planning doc is not linked from either issue and isn't in the repo.

**Weighed:** not recorded.

**Consequences:** Issues in a milestone are written so a child session can do one in isolation: they
name their branch (`issue-<number>-<slug>` from the milestone branch), their integration target
and their stop conditions. This milestone's own issues, such as
[#4279](https://github.com/Workday/canvas-kit/issues/4279), describe the original PR-based handoff.

## Target and current state

**Target:** a shared run-milestone command for the Cursor commands folder, with a prompt for child
sessions, as specified in [#4281](https://github.com/Workday/canvas-kit/issues/4281).

**Historical baseline (2026-12-09):** the command didn't exist at
[63cf447c4](https://github.com/Workday/canvas-kit/commit/63cf447c4839213140727e1fcd20ccd5362a5d4a)
(the [Cursor commands folder](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/commands)
held only `pr-review.md`). Follow #4281 for the command's implementation.
