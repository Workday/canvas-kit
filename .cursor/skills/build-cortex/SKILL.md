---
name: build-cortex
description: Build a cortex for a repository, a small cortex/ folder of plain Markdown that holds the why behind a project (decisions and their reasons, open questions, why each milestone exists, the current focus) so a fresh planning session doesn't need re-briefing. Use it when someone wants to set up a cortex, a "project brain", a decision log or ADRs, project memory or planning context for agents in a repo, or wants an existing one checked, filled in or brought up to date.
repo-cortex-version: 0.2.0
license: MIT
source: https://www.npmjs.com/package/repo-cortex/v/0.2.0
---

# Build a cortex

A cortex is a folder at the repo root (`cortex/` by default) that answers the questions a planning session asks and the code can't: why is it built this way, why this order, what's undecided, what's the focus right now. It holds reasons, never statuses: the tracker holds statuses and the cortex reads them live. The agent instructions file (CLAUDE.md or AGENTS.md) says how to change the code and points to the cortex for why.

Every cortex has the same skeleton, and the `repo-cortex` CLI handles it: scaffold, check, new decision, list. What goes in it is different in every repo, and that's this skill's job: you find the reasons, the owner confirms them, and you write them down without making any up.

Read [references/rules.md](references/rules.md) before you write anything. It holds the rules every cortex follows and why. [references/files.md](references/files.md) says what goes in each file, with examples of good and bad entries.

**Is this repo a connectome?** If its job is the connections between other repos that each have a cortex (what one promises another, and what waits on what), build a connectome: follow the steps below, and read [references/connectome.md](references/connectome.md) for what differs. The sources are the members' cortexes, there's a `contracts/` folder, and backlinks go into the members as changes to review.

## 0. Get the CLI

```bash
npx repo-cortex@0.2 --help
```

The commands in this skill are written without a version. `npx repo-cortex@0.2 skill` pins each one to the range of the CLI that installed it (a range such as `0.1`), so a later release can't change what they call. Keep that pin when you run them or write them into a repo, and don't pin a command yourself. If npm isn't reachable, run it from a checkout instead: `node <path-to-repo-cortex>/bin/repo-cortex.js`. Every command below takes `-C <repo>` and `--dir <folder>`.

If the repo already has a cortex, skip to step 6 (pass `--dir` if its folder has another name) and treat this as a check-up: run `check`, read the files against the repo, and fix what's stale.

## 1. Survey the repo (read only)

Find where things already live before you ask anyone anything. You're looking for two things: **homes** (the one place each kind of information lives today) and **candidate decisions** (choices the code shows but doesn't explain). Read, in order, and stop going deeper once a source stops paying off:

1. The agent instructions and contributor docs: CLAUDE.md, AGENTS.md, `.cursor/rules`, `.github/copilot-instructions.md`, CONTRIBUTING.md, README.md. Note what each covers so the cortex doesn't repeat it.
2. Any existing decision records: an `adr/` or `docs/decisions/` folder, RFCs, design docs, a `docs/architecture` page. These become decisions or links, not copies. Some repos keep decisions in the tracker instead, as issues with a label such as `decision` (`gh issue list --label decision --state all`). Then there are two possible homes, and the owner picks one: keep the tracker as the home and have the README's table point at the label, or write each decision into `decisions/` and link its issue. Don't leave both.
3. The changelog and release history: what shipped when, and which releases changed direction.
4. The tracker, live: milestones, project boards, labels such as `epic`, `rfc`, `question` or `discussion`, pinned issues and discussions. With GitHub, `gh repo view --json visibility,description`, `gh api repos/<owner>/<name>/milestones`, `gh project list --owner <owner>`, `gh issue list --label <label>`, `gh api graphql` for pinned discussions.
5. Git history for turning points: `git log --reverse --format='%as %s' | head -50` for the founding choices, `git log --diff-filter=D --name-only` and renames for things that were tried and removed, big dependency or tooling swaps in `package.json` (or the language's equivalent) history.
6. The shape of the code: the package manager, the build, the test runner, the monorepo layout, the runtime versions. Each one that isn't the obvious default is a candidate decision.

Write your findings to a scratch file, not the repo: the homes table, a list of candidate decisions (each with the evidence: a commit, a PR, an issue), the glossary terms you tripped over, and anything that looks like an open question (a TODO in a design doc, an issue labeled `question`, a discussion with no resolution). Note whether the repo is public and which other projects it mentions.

For a large repo, run the survey in a subagent and have it return the scratch file, so your own context stays free for writing.

## 2. Interview the owner

The survey finds what was chosen. Only the owner knows why. Ask in a few batched rounds, not one long form, and use what the survey found so each question is concrete. [references/interview.md](references/interview.md) has the question bank. Cover:

- **Direction:** what the project is for, who it's for, its goals and non-goals, and where that's written (or should be).
- **Now:** the current focus, what's next, and why in that order.
- **Decisions:** which place is the one home for decisions (the cortex, or issues in the tracker), if the survey found more than one. Then go through the candidates from the survey. For each, ask whether it was a real choice and why. Offer your reading of the evidence ("PR #42 swapped Jest for Vitest; was that for speed?") so the owner can confirm, correct or say they don't remember.
- **Open questions:** what's undecided or deliberately put off, and what would bring each back.
- **Process:** where live status lives (board, milestones, Jira, Linear), whether work runs in milestones, who merges, what "done" means.
- **Neighbors and privacy:** related projects, which are private, and what's fine to say about each in this repo. If the repo is part of a connectome, or would be, read [references/connectome.md](references/connectome.md).
- **Jargon:** confirm the terms you collected and their meanings.

Never fill a gap with a guess. If the owner doesn't know why something was chosen, write the decision with "**Why:** Reason not recorded." or move it to open questions. A plausible invented reason is worse than none: future sessions will trust it.

If the owner isn't available (you're running unattended), write the decisions you can support from evidence as `status: proposed` with `decided-by: owner, on a recommendation`, quote the evidence, and list the questions for the owner at the end of your report. Do the same for `now.md`: if the evidence doesn't show the focus, write "Not recorded", say what you looked at, and list the focus as a question for the owner. That's right. Don't infer a focus from the latest commits.

## 3. Scaffold

```bash
npx repo-cortex@0.2 init --public --milestones --related   # pick the flags that fit
```

- `--public` or `--private`: a public repo gets the rule against writing anything you wouldn't put in a PR description.
- `--milestones`: only if the repo runs its work in milestones or phases.
- `--related`: only if there are neighboring projects, especially private ones. A connectome always uses it.
- `--project <n>`: the GitHub project board's number, for its live-status command.
- `--dir <name>`: if the owner wants another folder name.

It writes `README.md`, `now.md`, `open-questions.md`, `glossary.md`, `decisions/0001-keep-a-cortex.md` (as `proposed`, for the owner to accept) and the optional files, each with `TODO(cortex)` markers. It never overwrites a file without `--force`, and leaves out 0001 when the folder already has decisions. With `--dir`, the commands it writes into the cortex and the snippet include the same `--dir`.

## 4. Write it

Fill in every `TODO(cortex)` marker. Work in this order, because later files link to earlier ones:

1. **Decisions.** One file per decision: `npx repo-cortex@0.2 decision "<what was decided>" --status accepted --decided-by owner`. Without `--decided-by` it leaves a `TODO(cortex)` there, so the check asks who decided. Number them in the order they were decided, oldest first, and set `date:` to when the choice was made (the commit or PR date), not today. The scaffold's `0001-keep-a-cortex.md` is the one exception: it's dated today but numbered first, so keep it first, and number the decisions you write after it. Its **Why** and **Weighed** are generic text, not this repo's own reasons. Rewrite them with the owner to the repo's own, or leave them and say in the file that they're the scaffold's reasoning, and keep it `proposed` until the owner accepts it. The owner's own reasons are `decided-by: owner`; reasons you proposed and the owner accepted are `owner, on a recommendation`. Decisions you wrote without the owner's say-so stay `proposed`. Aim for the decisions that a newcomer would question or undo by accident, usually 5 to 20 to start. Don't write one for every dependency.
2. **open-questions.md.** Each entry has **Why it's open** and **Reopen when**.
3. **glossary.md.** Only the project's own jargon, a line or two each.
4. **related-projects.md and milestones/**, if you made them. `related-projects.md` has a `Role` column (`neighbor`, `member` or `connectome`) and a `Cortex` column that links to the project's cortex, if it has one.
5. **now.md.** Last, because it links everything else. Keep it under a screen.
6. **README.md.** Fill in the "Where things live" table with the homes from the survey, one home per row, and replace the live-status commands with the ones that read this repo's real tracker. A row names one home, and a home may be a section of a file ("CONTRIBUTING.md, Issues"). Add a row for each question this repo's sessions ask that the scaffold's rows don't cover, such as how to write an issue. The scaffold's rows may name several files at once. Narrow each to one. Keep the row for the decisions folder, and keep its `list --decisions` command, because a reader can't list a bare link. **Run every command** in the README once to make sure it works as written.

Keep every file short. Link to the issue, PR or doc that has the detail; never copy it. Never write a status (open, closed, in progress, done, assigned to) anywhere in the cortex: link to it.

## 5. Wire it in

1. Add the snippet to the agent instructions file, near the top where a session reads it first. Print it with `npx repo-cortex@0.2 snippet`. If the repo has both CLAUDE.md and AGENTS.md, add it to whichever the other one points to, or to both. Only if it has no agent instructions file at all, create one (`AGENTS.md` is the agent-neutral choice; the cortex's open questions keep this undecided) with the snippet and a line on how to change the code, or that there's no code to change, and point the README's "How to change the code" row at it.
2. Mention the cortex folder in CONTRIBUTING.md's repo layout section, if there is one.
3. Add the check to the repo's scripts and CI, next to the other lint steps: `npx repo-cortex@0.2 check --strict` once the cortex is finished (exit 1 on errors and on fixable warnings; the ones marked `(info)` never fail it). In CI, check out with full history (`fetch-depth: 0` for `actions/checkout`), so the check can compare decisions with `origin/main`; without it, the check says so and skips that part. If `main` isn't the merged branch, pass `--main-ref`. If the repo has a docs linter (Prettier, markdownlint, Vale), make sure it covers the cortex folder and add new terms to its vocabulary.
4. If the repo already has a docs drift check of its own, add the cortex's living files to it for the repo-specific checks (commands, flags, scripts that exist), and its decisions as warnings only. See "Repo-specific checks" in [references/rules.md](references/rules.md).

## 6. Check it

```bash
npx repo-cortex@0.2 check
```

Fix every error. Read each warning: a `TODO(cortex)` left behind, a decision missing its **Why:**, an open question with no **Reopen when:**. The check knows shape and freshness, not truth, so then read the cortex yourself against the repo: does `now.md` match the last few merged PRs? Does every row of the README's table point at the place that really answers it?

Then do a **cold read**: start a fresh subagent with no context, tell it only "Read `<dir>/README.md` and open only the files it points to. Then answer:", and give it three or four questions the owner would ask a planning session (what's the focus and why; why was X chosen over Y; what's undecided about Z; where do I see what's in progress). If it can't answer one from the cortex, or answers it wrong, fix the cortex, not the question. For a connectome, the questions are the ones in [references/connectome.md](references/connectome.md).

## 7. Hand it over

Show the owner what you wrote: the list of decisions (`npx repo-cortex@0.2 list --decisions`), the open questions, and the questions you couldn't answer. Ask them to accept or reject each `proposed` decision, then set the statuses. Don't commit until they've seen it, unless they said to.

## Keeping it current

The snippet tells every session what to do at the end: update `now.md` if the focus moved, add a line to the milestone's log, and write any decision as `proposed`. When asked to tend an existing cortex, run `check`, read `now.md` against the tracker and recent merged PRs, look for decisions made in merged PRs or issue threads that the cortex doesn't have yet, and look for open questions that have since been settled.

<!-- Everything above is the build-cortex skill from repo-cortex 0.2.0 (MIT, see LICENSE), vendored as installed by `repo-cortex skill`. Do not edit it by hand: re-vendor from a newer release and update `repo-cortex-version`. The addendum below is Canvas Kit's own. -->

## Canvas Kit addendum

This copy is vendored for Canvas Kit maintainers and agents. It is maintainer tooling, so it lives here and not in the consumer-facing `skills/` directory or the Storybook Agent Skills catalog.

**Where things are.** The cortex is at [`cortex/README.md`](../../../cortex/README.md); start there and open only the files it points to. Canvas Kit pins the CLI as a `devDependency` (`repo-cortex` `0.2.0`), so run it through Yarn instead of the `npx repo-cortex@0.2` form written above: `yarn repo-cortex <command>` and `yarn cortex:check`. Use Node 24 (`.nvmrc`). Branch from, and open pull requests against, the branch the issue names.

**Only the owner's confirmation makes a decision the owner's.** This overrides the steps above. Until the owner has confirmed a decision, write it as `status: proposed` with `decided-by: unknown`. That includes unattended runs: never write `owner, on a recommendation` for a recommendation the owner hasn't seen. Use `--status accepted --decided-by owner` only after the owner has said so.

**Keep the cortex current during normal PRs.** A pull request adds a decision when it:

- changes a rule in `AGENTS.md` or `STYLE.md`;
- adds a deprecation (for example a new `@deprecated` export and its upgrade-guide entry);
- changes the branch model (which branch takes what, or how changes forward-merge).

When it does:

1. Start the file with `yarn repo-cortex decision "<what was decided>"`. It leaves `status: proposed`. Only the owner sets `accepted`, and only the owner or the issue says whether they decided or accepted a recommendation (`decided-by:`).
2. **Supersede, never edit.** To change a decision that already exists, write a new one with `--supersedes <number>`. Don't rewrite the old text; only typo fixes and the `status:` / `superseded-by:` front matter may change.
3. **Never invent a reason.** Write the **Why** only from what the issue, PR, or owner says. If the source material doesn't say why, write "Why: not recorded" and add an entry to `cortex/open-questions.md` instead of guessing.
4. Link the issue or PR that holds the detail. Don't copy its status or text.
5. Run `yarn cortex:check` before marking the PR ready. If the PR also moved the focus, update `cortex/now.md` and its `updated:` date.

This repo is public: write nothing in the cortex you wouldn't put in a PR description.
