---
summary: Guidance for apps that use Canvas Kit (consumers) is kept separate from guidance for working on this repo (maintainers); which directory each lives in is an open question.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-10
links: ["https://github.com/Workday/canvas-kit/issues/4279", "https://github.com/Workday/canvas-kit/issues/4269", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L360-L372", "https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills/README.md#L5-L16"]
---

# 0031: Keep consumer skills separate from maintainer tooling

**Status:** proposed. Nobody is recorded as having chosen this, so `decided-by` is `unknown`. The
`date` above is the recording date (2026-12-09), not a decision date.

**Decision:** There are two audiences, and their agent guidance is kept separate.

- **Consumers** are apps that depend on `@workday/canvas-kit-react`. Their skills teach `system.*`
  tokens and avoiding deprecated exports in app code.
- **Maintainers** work on this repo. Their guidance is `AGENTS.md`, `STYLE.md` and the maintainer
  skills and commands.

A session doing maintainer work does not take guidance from a consumer skill, and the reverse.
Which directory each audience's skills and commands live in is not decided here. See the open
question [where maintainer-only skills live](../open-questions.md).

**Why:** `AGENTS.md` states the audience split and says "Do not confuse the two": consumer skills
teach `system.*` tokens and avoiding deprecated exports in app code, while maintainer work in
`modules/**/lib/**` follows `STYLE.md` and the contribute skill
([`AGENTS.md` L360-L372 at 63cf447c4](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L360-L372)).
Library code uses `system.legacy.*` when a legacy counterpart exists, because it must stay
compatible across token package versions
([L423-L424](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/AGENTS.md#L423-L424)).
[`skills/README.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills/README.md#L5-L16)
describes its skills as for "Canvas Kit consumers" and says not to use the consumer review skill on
library source. The epic ([#4269](https://github.com/Workday/canvas-kit/issues/4269)) puts
consumer-facing skills out of scope for its own work. No source says the audience split is the
reason for any particular directory layout.

**Weighed:** not recorded.

**Consequences:** Before adding a skill or command, decide which audience it serves. Consumer skills
are cataloged in the Storybook Agent Skills overview and in `skills/README.md`, which also lists the
two skills it marks maintainer-only.

## Target and current state

Earlier verified trace, 2026-12-09 (the recording date), against `master` at
[63cf447c4](https://github.com/Workday/canvas-kit/commit/63cf447c4839213140727e1fcd20ccd5362a5d4a).
Nothing below was rechecked against newer `master`.

**Target:** the audience split above. [#4279](https://github.com/Workday/canvas-kit/issues/4279)
also proposes a directory split (consumer skills in `skills/`, maintainer skills and commands in
`.cursor/`). That part is unsourced as a decision and has moved to the open question.

**Current state:** the split is by audience label, not by directory.

- Maintainer command: [`pr-review.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/commands/pr-review.md).
  Maintainer skill: [`resolve-forward-merge`](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/skills/resolve-forward-merge).
- Two maintainer-only skills live under
  [`skills/`](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills):
  `sana-canvas-kit-contribute-component` and `sana-canvas-a11y-pr-review`.
  [`skills/README.md`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills/README.md#L33-L34)
  marks them "Maintainer-only".
- The Storybook overview
  ([`Overview.mdx`](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/modules/docs/mdx/agent-skills/Overview.mdx))
  calls the set "consumer-facing" and lists 10 skills, not these two.
- [#4245](https://github.com/Workday/canvas-kit/issues/4245) (open) suggests single-sourcing the PR
  review command as a maintainer-only skill under `skills/`. See the open question.
- The epic lists three committed homes for new skills and commands: the `.cursor` commands folder,
  `.cursor/skills/`, or `skills/`.
