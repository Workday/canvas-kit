---
summary: How milestone files work. One file per active milestone; the tracker holds its issues.
updated: 2026-12-13
---

# Milestones

One file per milestone that's active or next. Each holds what the tracker can't: why the milestone exists, why it comes now, what finishes it, and lessons from its sessions. Its issues and their statuses stay in the tracker.

Every file has four sections: **Why**, **Why now**, **Done when**, and **Log**. The log is dated one-line entries, newest last, added at the end of each session. A file with its own layout (an overview of several milestones, say) sets `layout: free` in its front matter. When a milestone closes, add a last log line, move anything still undecided to [open-questions.md](../open-questions.md), and delete the file once nothing links to it.

Each milestone has an epic issue and a GitHub milestone, and both are linked from its file. How a milestone runs is in [0006](../decisions/0006-milestone-feature-branches-with-squash-merged-issue-prs.md) (shared milestone branch, squash-merged issue PRs) and [0034](../decisions/0034-run-milestones-from-a-parent-session-with-child-sessions.md) (a parent session with a child session per issue). Both are `proposed`, not owner-confirmed. Git rules are in [CONTRIBUTING.mdx](../../modules/docs/mdx/CONTRIBUTING.mdx#git-guidelines).

A new milestone file looks like this:

```markdown
---
summary: <Milestone name>, in progress. Why it exists and what finishes it.
updated: YYYY-MM-DD
links: ["<the tracker's milestone URL>"]
---

# <Milestone name>

## Why

## Why now

## Done when

## Log

- YYYY-MM-DD: milestone created.
```
