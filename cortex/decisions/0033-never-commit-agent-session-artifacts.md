---
summary: Agent session artifacts (Cursor plan files, Claude session files and similar) are never committed; shared maintainer commands are the named exception.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-10
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4241", "https://github.com/Workday/canvas-kit/pull/4319", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L73-L86"]
---

# 0033: Never commit agent session artifacts

**Status:** proposed. Nobody is recorded as having chosen this, so `decided-by` is `unknown`. The
`date` above is the recording date (2026-12-09), not a decision date.

**Decision:** Local files that agents write while working (Cursor plan files, debug sessions and
other Cursor session state, and Claude plan files or session artifacts) are never added, staged or
committed. Shared maintainer commands, the Cursor commands folder, are the named exception.

**Why:** `AGENTS.md` calls these "personal/editor-local scratch work" that is "not part of this
repo's source" ([`AGENTS.md` L73-L86 at 63cf447c4](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L73-L86)).
[#4241](https://github.com/Workday/canvas-kit/issues/4241) adds that the goal is to make them
"impossible to commit by accident".

**Weighed:** not recorded.

**Consequences:** If one appears in `git status`, don't stage it. Leave it out of the pull request
entirely, even "for reference".

## Target and current state

Earlier verified trace, 2026-12-09 (the recording date), against `master` at
[63cf447c4](https://github.com/Workday/canvas-kit/commit/63cf447c4839213140727e1fcd20ccd5362a5d4a).
Nothing below was rechecked against newer `master`. The `AGENTS.md` wording cited here is
historical: pinned at 63cf447c4 because [#4320](https://github.com/Workday/canvas-kit/pull/4320)
removes it.

**Target:** `.gitignore` enforces the rule, so it doesn't depend on an agent reading prose.
[#4241](https://github.com/Workday/canvas-kit/issues/4241) specifies ignoring `.claude/*`,
`.cursor/*` and `.superpowers/`, keeping negations so shared commands stay committable. Its
done-when is that the PR review command,
[`pr-review.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/commands/pr-review.md),
is still tracked.

**Current state:** the rule is prose only.

- At the pin, `master`'s
  [`.gitignore`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/.gitignore)
  has no rule for `.cursor/`, `.claude/` or `.superpowers/`.
- #4241 was closed as completed on 2026-12-08, but its change is not on `master`. The pull request
  that carries it,
  [#4319](https://github.com/Workday/canvas-kit/pull/4319), was open and unmerged at the trace
  date. An earlier attempt, [#4317](https://github.com/Workday/canvas-kit/pull/4317), was closed
  unmerged. Don't read the closed issue as proof the ignore rules exist.
- #4319 would also keep `.cursor/skills/` committable, because
  [`resolve-forward-merge/SKILL.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/skills/resolve-forward-merge/SKILL.md)
  is tracked. The issue text and `AGENTS.md` only name the Cursor commands folder as the exception.
- Whether `.claude/` may hold shared commands or skills is unsettled. See the open question.
