---
summary: Repo intelligence. Why a Markdown cortex exists and what finishes the milestone.
updated: 2026-12-13
links:
  [
    'https://github.com/Workday/canvas-kit/issues/4269',
    'https://github.com/Workday/canvas-kit/milestone/32',
  ]
---

# Repo intelligence

**Epic:** [#4269](https://github.com/Workday/canvas-kit/issues/4269) · **Milestone:**
[32](https://github.com/Workday/canvas-kit/milestone/32) · **Base branch:** `master`

First drafted from the epic text on 2026-12-11. Issue lists and statuses stay in the tracker.

## Why

The reasons behind the project's choices are scattered across maintainers' heads, MDX docs and pull
requests, so each new planning session has to be briefed again. This milestone reduces that repeat
briefing with a Markdown cortex in the repo and a documented parent/child workflow for running
milestones (see
[0034](../decisions/0034-run-milestones-from-a-parent-session-with-child-sessions.md) and
[0006](../decisions/0006-milestone-feature-branches-with-squash-merged-issue-prs.md)). The work is
repo-only: it changes no published package.

## Why now

- **Recorded dependency:** none found in the epic. It doesn't say other milestones wait on this one.
- **Reason, from the owner:** repo intelligence helps the team work better together and makes things
  run more smoothly. The owner wants it to land before the [unstyled](unstyled.md) milestone, which
  is the most pressing need, because it will make that work smoother. This is a sequencing choice,
  not a technical prerequisite for starting unstyled. See [now.md](../now.md).
- **Not recorded:** any other schedule motivation.

## Done when

- A new agent session can answer "why is it built this way?" and "what is the focus?" from the
  cortex without a briefing.
- A maintainer can run a milestone by following the documented parent/child workflow.
- A cortex check runs in CI.

## Log

- 2026-12-11: page first drafted from the epic and milestone.
