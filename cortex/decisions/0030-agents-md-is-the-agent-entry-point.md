---
summary: AGENTS.md is the entry point for agents; deeper rules live in the docs it links to, not in AGENTS.md itself.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-10
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4249", "https://github.com/Workday/canvas-kit/issues/4244", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L1-L5"]
---

# 0030: AGENTS.md is the agent entry point

**Status:** proposed. Nobody is recorded as having chosen this, so `decided-by` is `unknown`. The
`date` above is the recording date (2026-12-09), the day this was written down, not a decision date.

**Decision:** `AGENTS.md` is the one file an agent reads first. It holds what an agent can't
discover from the repo (what to run, and guardrails). Deeper rules live in the docs it links to,
such as `STYLE.md` and the MDX guides, and are linked, not copied.

**Why:** `AGENTS.md` says it is "the entry point" and tells agents to "link out to it rather than
duplicating it" ([`AGENTS.md` L1-L5 at 63cf447c4](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L1-L5)).
The [human- and agent-friendly setup epic](https://github.com/Workday/canvas-kit/issues/4249) states
the same rule for the whole effort: "Every instruction lives in one place; other places link to it."
Why the entry point is named `AGENTS.md` rather than a tool-specific file: not recorded. The file
only says it is written for "AI coding agents (Claude, Cursor, Copilot, etc.)".

**Weighed:** not recorded.

**Consequences:** When a rule already has a home, a session links to that home instead of restating
it in `AGENTS.md`. Because it is the entry point, a session reads `AGENTS.md` before changing the repo.

## Target and current state

Earlier verified trace, 2026-12-09 (the recording date), against `master` at
[63cf447c4](https://github.com/Workday/canvas-kit/commit/63cf447c4839213140727e1fcd20ccd5362a5d4a)
(v16.2.28). Nothing below was rechecked against newer `master`. `AGENTS.md` wording is cited at that
commit, not at the current file, because the open pull request
[#4320](https://github.com/Workday/canvas-kit/pull/4320) removes much of it.

**Current policy:** agent docs are written on and target `master`, as the owner directed after
first planning for `support`. This branch is based on `master`.

**Historical policy:** the epic [#4249](https://github.com/Workday/canvas-kit/issues/4249) says
repo-only agent docs target `support` and forward-merge. That wording is stale and is not current
policy. Don't plan work against `support` because of it.

**Target (the policy above):**

- [#4244](https://github.com/Workday/canvas-kit/issues/4244) (open) aims to slim `AGENTS.md` to
  about 90 lines and "no more than 100", keeping only commands and guardrails and moving the rest
  into human docs.
- [#4241](https://github.com/Workday/canvas-kit/issues/4241) calls for a one-line `CLAUDE.md`
  containing `@AGENTS.md`, so every Claude Code version loads it.

**Current state (at the pin):**

- [`AGENTS.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md)
  exists on `master`, at 435 lines. It also keeps many rules inline (component architecture,
  testing, documentation, pull requests), so it does not yet match the target.
- There is no `CLAUDE.md` on `master` at the pin.
- Neither #4244's slimming nor #4241's `CLAUDE.md` is on `master`. Two open pull requests propose
  changes, and neither is current state:
  - [#4319](https://github.com/Workday/canvas-kit/pull/4319), against `master`, adds the
    `CLAUDE.md` shim.
  - [#4320](https://github.com/Workday/canvas-kit/pull/4320), against `master`, proposes
    slimming `AGENTS.md` to 101 lines and adding a `CODING_STANDARDS.md`.

  Re-read the file before relying on the line counts or structure here.
