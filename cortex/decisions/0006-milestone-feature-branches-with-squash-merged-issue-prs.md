---
summary: Milestones use a milestone/<slug> branch with squash-merged issue PRs; why is not recorded.
status: proposed
decided-by: unknown
date: 2026-12-04
updated: 2026-12-10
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

**Decision:** Each milestone gets one shared feature branch named `milestone/<slug>`. Each issue is
worked on its own `issue-<number>-<slug>` branch and merged into the milestone branch by a
squash-merge PR. When the milestone is done, one PR takes the milestone branch to its base branch,
and that PR keeps the per-issue commits instead of squashing them.

The sources differ in how directly they say each part:

- **Stated in issues:**
  - [#4276](https://github.com/Workday/canvas-kit/issues/4276) lists "a shared `milestone/<slug>`
    feature branch with squash-merged issue PRs" as the decision to record.
  - The [repo intelligence epic #4269](https://github.com/Workday/canvas-kit/issues/4269) describes
    running a milestone as "feature branch, child sessions per issue, review, squash-merge, status
    updates." It also says the epic targets `master` and forward-merges to `prerelease/*` branches.
  - [#4281](https://github.com/Workday/canvas-kit/issues/4281) says this model "exists only in a
    planning doc" and asks the `/run-milestone` command to include "the rule that `milestone/*` PRs
    don't get CodeRabbit" and "the squash-merge rule and the preserve-commits rule for the final
    feature branch PR."
- **Named but not spelled out:** the preserve-commits rule. #4281 names it but the text of the rule
  isn't in any accessible source. "Keeps the per-issue commits" above is the plain reading of the
  name.
- **Derived from repository settings, not from a source about this decision:** GitHub's merge
  settings for this repo, checked on 2026-12-10 through the GitHub API, are merge commits allowed
  (`true`), squash merging allowed (`true`) and rebase merging not allowed (`false`). A merge commit
  is therefore the only allowed mode that keeps the per-issue commits. Whether `master`'s branch
  protection or rulesets also allow it was not checked.
- **Observed in this repo, not a recorded reason:** [CodeRabbit](../../.coderabbit.yaml)
  auto-reviews only PRs into `support`, `prerelease/minor` and `prerelease/major`, so it doesn't
  review PRs into `milestone/*`; CI ([pull-request.yml](../../.github/workflows/pull-request.yml))
  runs on PRs to any base; [forward-merge.yml](../../.github/workflows/forward-merge.yml) runs on
  `support`, `master` and `prerelease/minor`, so it doesn't run on `milestone/*`;
  [publish.yml](../../.github/workflows/publish.yml) publishes on `prerelease/*`, which a
  `milestone/*` name doesn't match. Whether any of this is why the `milestone/` prefix was chosen is
  not recorded.

**Why:** Not recorded. No accessible source says why work is organized on a shared milestone branch,
why issue PRs are squashed, why the final PR keeps the commits, or why the prefix is `milestone/`.
No reason is guessed here. The one comparison available:
[CONTRIBUTING.mdx](../../modules/docs/mdx/CONTRIBUTING.mdx) says maintainers merge ordinary PRs with
Squash and Merge, and forward-merge PRs use the merge strategy instead (see
[0003](0003-forward-merge-in-one-direction-only.md)).

**Dates and attribution:** `decided-by: unknown` means no source names who decided. `date:` is
inferred, not a decision date: it is the day #4269 and #4276 were opened (2026-12-04), the earliest
trace found.

**Weighed:** Not recorded.

**Consequences:**

- A milestone's issue PRs target `milestone/<slug>`, not the base branch.
- The final milestone PR must not be squashed. Of the modes GitHub allows here, only a merge commit
  keeps the per-issue commits; whether branch protection allows it is open. See
  [open-questions.md](../open-questions.md).
- When the committed `/run-milestone` command lands (#4281), link it from here as the source for the
  rules it spells out.
