---
summary: Milestones use a milestone/<slug> branch with squash-merged issue PRs; why is not recorded.
status: accepted
decided-by: owner
date: 2026-12-04
updated: 2026-12-18
links:
  [
    '../../.coderabbit.yaml',
    '../../.github/workflows/publish.yml',
    '../../.github/workflows/forward-merge.yml',
    '../../.github/workflows/pull-request.yml',
    'https://github.com/Workday/canvas-kit/issues/4269',
    'https://github.com/Workday/canvas-kit/issues/4276',
    'https://github.com/Workday/canvas-kit/issues/4281',
    '../open-questions.md',
  ]
---

# 0006: Milestone work uses a shared milestone branch with squash-merged issue PRs

**Decision:** Each milestone has a shared `milestone/<slug>` branch. Each issue is worked on an `issue-<number>-<slug>` branch and squash-merged into it. The final PR from the milestone branch keeps the per-issue commits instead of squashing them.

**Why:** Not recorded. The model is described in [#4269](https://github.com/Workday/canvas-kit/issues/4269), [#4276](https://github.com/Workday/canvas-kit/issues/4276) and [#4281](https://github.com/Workday/canvas-kit/issues/4281), none of which says why. The date is when the first two were opened.

**Weighed:** Not recorded.

**Consequences:** Issue PRs target the milestone branch. CodeRabbit doesn't auto-review them ([.coderabbit.yaml](../../.coderabbit.yaml)), but CI runs. Of the merge methods the repo allowed on 2026-12-10, only a merge commit keeps the per-issue commits; whether branch protection allows one is in [open questions](../open-questions.md).
