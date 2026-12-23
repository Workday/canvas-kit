Run a Canvas Kit milestone as the **parent** session: one milestone branch, one child session per issue, an independent review of each issue, and a local squash-merge once the review findings are settled.

Usage: `/run-milestone <milestone name> [local|shared]`, for example `/run-milestone Unstyled components`. The mode defaults to `local`. Use `shared` only when the user asks for it by name.

Follow these steps precisely. The parent orchestrates and has the final call on every decision. Stop and tell the user only at a [human gate](#human-gates) (see [Telling the user](#telling-the-user)); do not work around one. Everything else, including routine readiness, scope and local validation checks, continues without asking.

## 0. Ground rules

| Role | Who | May do | May not do |
|---|---|---|---|
| **Parent** | This session | Read the tracker, create branches and worktrees, start and resume children, verify, squash-merge locally, log, decide | Implement an issue itself; skip a human gate |
| **Child (implementer)** | One Sonnet High session per issue, in its own local worktree | Edit and commit in its worktree, run checks, read-only `gh` and `git fetch` | Push, open PRs, run any GitHub write (in any mode), spawn subagents |
| **Reviewer** | One fresh Opus session per review, **report-only** | Read the diff and the repo, run read-only checks | Edit, commit, post, or see the child's own conclusions |
| **User** | The maintainer running this command | Decides with the parent which review findings are valid; authorizes the pending remote writes (once, as a list) | |

- **Models.** Child: the latest Sonnet at High effort (currently `claude-sonnet-5-5-high`). Reviewer: the latest Opus (currently `claude-opus-5-5-high`). If a model is unavailable, say so and ask. Do not substitute another one.
- **Local mode (default).** The whole loop runs on this machine: milestone branch, issue worktrees, local squash-merges. The parent makes **no GitHub writes**: no `git push`, `gh pr create`, `gh pr merge`, `gh issue edit/close/comment`, or label changes. Read-only `gh` and `git fetch` are fine. Anything that would have been a write goes on the **pending remote writes** list (step 9) and is run only after the user authorizes it.
- **Authorization is given once, not per action.** When the user authorizes a list of writes (or a mode that includes them), run exactly those writes without asking again for each command. Ask again only for a write that is not covered, or when something changed since the authorization (for example, the diff was amended after the user approved it).
- **Shared mode.** Only when the user asks. Issues go through GitHub PRs and labels as described in [Shared mode](#shared-mode-github-prs-and-labels-explicit-request-only). The **parent** performs every push, PR, label, comment, close and merge, and only after the user has authorized them. Children never write to GitHub, in any mode.
- **Never invent a reason.** If the source material doesn't say why, the answer is "Why: not recorded" plus an open question in `cortex/open-questions.md`.
- Never stage `.cursor/plans/`, `.claude/`, or other agent session files. Add files by explicit path, not `git add -A`.

### Status labels

| State | Label | Local mode equivalent |
|---|---|---|
| Not started, waiting on a person or date | `on hold` | Parent's task list: "on hold" |
| Waiting on another issue | `blocked` | Dependency not yet squash-merged on the milestone branch |
| A session is working it | `in progress` | Child running in its worktree |
| Review under way | `review in progress` | Reviewer running, or findings awaiting the user |
| A person must decide, approve, or supply information | `needs human` | Parent stops and tells the user |
| Done | Issue **closed** (no label) | Squash commit exists on the milestone branch; the close is a pending remote write |

In local mode keep these states in the parent's task list (`TodoWrite`), not on GitHub.

### Human gates

The parent stops and a person decides only at these four gates. `Origin` says where each came from.

| # | Gate | Origin |
|---|---|---|
| 1 | **Actual blocker.** Something outside the parent's reach stops an issue or the milestone: a prerequisite outside this repo is open, a child hits an issue's **Stop conditions**, the base branch is stated nowhere (epic or milestone metadata), updating the milestone branch from its base conflicts, or a check fails and the cause can't be found | Epic #4269 "Prerequisite (outside this repo)"; issue template: "Stop, label `needs human`, and @-mention the owner" |
| 2 | **Unresolved review disagreement.** A valid finding is still open after **two** review rounds, or the parent and the user disagree on whether a finding is valid | Issue #4281 |
| 3 | **Owner acceptance.** Marking a cortex decision `status: accepted` (only the owner does), confirming the accepted decisions right before the final PR (step 9), and merging the final feature PR | `cortex/README.md` "Keeping it current"; issue #4281 |
| 4 | **GitHub write not already authorized.** Any push, PR, comment, label, close or merge the user hasn't authorized. One authorization of the pending list covers the writes on it | The user's rule for local mode |

Routine checks are **not** gates. The parent runs them and keeps going: whether an issue is `Status: Ready` and has acceptance criteria (if not, skip it and say so in the wave report), whether a diff stays in scope (send it back to the child), config or breaking-API changes the issue doesn't call for (send back, or report if the issue itself needs one), and all local validation. A failed routine check becomes gate 1 only when it leaves nothing else to run.

Epics and spikes never merge code. An epic only tracks; a spike reports findings. If an issue is labeled `epic` or `spike`, do not start a code child for it.

## 1. Prerequisites and scope

1. `gh auth status` must succeed for `github.com`. If not, stop and tell the user to run `gh auth login`.
2. Use the Node version in `.nvmrc`. Agent shells don't load nvm, so prefix `PATH` in every command that runs node or yarn:

```bash
export PATH="$HOME/.nvm/versions/node/v$(cat .nvmrc)/bin:$PATH"
```

3. Issue worktrees have no `node_modules`. Reuse the root checkout's tools by also putting its `.bin` on `PATH`:

```bash
ROOT=$(git worktree list --porcelain | sed -n '1s/^worktree //p')
export PATH="$ROOT/node_modules/.bin:$PATH"
```

If `$ROOT/node_modules` doesn't exist, stop and ask the user to run `yarn` there.

4. Find the epic:

```bash
gh issue list --repo Workday/canvas-kit --label epic --state open --search "<milestone name> in:title" --json number,title,url
```

Zero or several matches: ask the user which one.

5. Read the **whole** epic, including comments:

```bash
gh issue view <epic> --repo Workday/canvas-kit --json number,title,body,state,labels,url
gh api repos/Workday/canvas-kit/issues/<epic>/comments --jq '.[] | .user.login + ": " + .body'
```

6. Take the **slug** (kebab-case name; it must match `cortex/milestones/<slug>.md` if that file exists) and the **base branch** from the epic or the milestone's metadata (the epic body, the milestone file's front matter or text, or the GitHub milestone description). Never hardcode a base in this command. The current epic and milestone name `master`. If neither source states the base (or they disagree), stop at gate 1. Do not guess.
7. If `AGENTS.md` and `STYLE.md` exist in this checkout, read them. Some base branches may not have them yet.

## 2. Milestone branch

The milestone branch is `milestone/<slug>`. Keep it checked out in exactly one worktree (the root checkout, or `.cache/milestone-worktrees/milestone-<slug>`).

`<base-remote>` is the remote that points at `Workday/canvas-kit`: `upstream` in a fork, often `origin` in a direct clone. Find it with `git remote -v`; if none does, ask the user.

```bash
git fetch <base-remote> <base>
git branch --list "milestone/<slug>"
```

- **Exists only on a remote** (an earlier run published it, on `upstream` or a fork): `git fetch <remote> milestone/<slug>`, then `git branch milestone/<slug> <remote>/milestone/<slug>`, check it out in a worktree and continue as for **Exists**. Check this before creating a new branch; if more than one remote has it, ask the user which.
- **Doesn't exist:** `git branch milestone/<slug> <base-remote>/<base>`, then check it out in a worktree.
- **Exists:** bring it up to date with `git merge <base-remote>/<base>` in its worktree. Do not rebase; issue commits are already on it. If the merge conflicts, abort (`git merge --abort`) and stop at gate 1.

Then, **if the initial cortex scaffold exists on the branch** (`cortex/` and the `cortex:check` script in `package.json`), run the cortex check on the clean branch so later failures can be told apart from pre-existing ones:

```bash
yarn cortex:check
```

Warnings are allowed. Errors are not. If the scaffold is absent (the first wave is what adds it), skip this baseline check and say so in the wave report; the cortex checks in step 8 start once the scaffold has landed.

## 3. Pick the wave

1. List the epic's breakdown:

```bash
gh issue view <epic> --repo Workday/canvas-kit --json body --jq .body | rg -n '^(Wave |- \[[ xX]\] #[0-9]+)'
```

2. For each unchecked issue, read its state, labels and body:

```bash
gh issue view <n> --repo Workday/canvas-kit --json number,title,state,labels,body
```

3. The next wave is the lowest-numbered wave that still has unfinished issues. An issue is **ready** when:
   - its `Status:` line is `Ready`,
   - every issue named in `Depends on:` is **done**, and
   - it has no `on hold`, `blocked`, `epic`, or `spike` label.

   An issue that fails these checks is skipped for this wave and reported; it is not a gate.

   In both modes (shared mode syncs the branch after each merge), "done" means an **integrated commit** for that issue exists on the milestone branch (reachable from `milestone/<slug>`) that carries a structured marker at the start of a line, matching the whole issue number. Accept `Resolves` or `Refs`, with or without the colon (this command writes `Resolves: #<n>`; earlier commits such as the scaffold use `Refs #4274` and `Refs: #4275`):

```bash
git log milestone/<slug> --extended-regexp --format='%h %s' --grep='^(Resolves|Refs):? #<dep>([^0-9]|$)'
```

   Either marker on an integrated commit counts as done, without asking the user again. Read the matching commit's subject first: a `Refs` commit that says it is a partial or first pass does not count. The existing `Refs #4274` and `Refs: #4275` commits are already accepted as delivering those dependencies; do not ask for approval again. Record in the milestone Log any `Refs` commit you counted. No match means not done. The issue being closed on GitHub is not required, because closing is a pending remote write. A dependency marked "only for linking" does not block.
4. Tell the user the wave: issue numbers, titles, which are parallel, which are skipped and why. Issues in one wave run in parallel in their own independent worktrees. That holds even when several of them edit shared index files (for example links in `cortex/README.md`): the parent reconciles those edits locally when it squash-merges each issue. Run issues one after another only when one needs another's output, or their edits to the same lines can't be reconciled, and say so.

## 4. Start a child per issue

For each ready issue, first check whether its branch or worktree already exists (read-only):

```bash
git worktree list --porcelain
git branch --list "issue-<n>-<slug>"
git -C .cache/milestone-worktrees/<n> status --short
git -C .cache/milestone-worktrees/<n> log --oneline milestone/<slug>..HEAD
```

- **Neither exists:** create the worktree from the milestone branch:

```bash
git worktree add .cache/milestone-worktrees/<n> -b issue-<n>-<slug> milestone/<slug>
```

- **Worktree exists on `issue-<n>-<slug>`:** resume it. Reuse it and any commits or uncommitted work in it as they are; never recreate, reset, clean or force-remove it, and touch no other issue's worktree.
- **Branch exists, no worktree:** `git worktree add .cache/milestone-worktrees/<n> issue-<n>-<slug>` (no `-b`).
- **The path holds a different branch, or the state is unclear:** that is gate 1 for this issue. Report it and leave it alone.

Give a resumed child the existing state in its prompt (commits so far and `git status`) so it continues rather than restarts.

`.cache/` is git-ignored. Start one child with the Task tool (`generalPurpose`, Sonnet High) using the [child prompt](#child-session-prompt) below, copied **verbatim** with the placeholders filled in. Run the wave's children in parallel when allowed. **Record each child's agent id**; step 7 resumes the same child.

If a child reports a stop condition or asks a question, don't answer on their behalf (gate 1). Collect the questions from every child in the wave and put them to the user in **one batched message** with a recommendation for each. Do not interrupt once per question unless every remaining child is blocked.

## 5. Explain the first pass

When a child returns, verify before you report. Do not repeat its claims:

```bash
git -C .cache/milestone-worktrees/<n> status --short
git -C .cache/milestone-worktrees/<n> log --oneline milestone/<slug>..HEAD
git -C .cache/milestone-worktrees/<n> diff --stat milestone/<slug>...HEAD
```

Check the diff against each acceptance criterion, check that it touches only what the issue allows, and re-run the checks yourself (step 8 lists them).

Then explain to the user, in plain language: what changed and why, the first-pass commit SHA, the evidence (commands run and their output), the checks and their results, the decisions the child made, anything it couldn't verify, and any gate that is waiting. Say clearly if you disagree with the child. Then start the review.

## 6. Independent review (report-only)

Start a **new** reviewer with the Task tool (Opus, read-only) using the [reviewer prompt](#reviewer-prompt). Give it the issue, the diff range, and the SHA. Do **not** give it the child's summary or conclusions, so the review stays independent.

When it returns, the parent verifies **each** finding against the code before the user sees it. Do not accept or dismiss a finding on its text alone:

- **Verified:** the claim is true at the cited lines.
- **Not valid:** the code contradicts it. Cite the code.
- **Can't verify:** say what you tried.

Present a table to the user: finding, severity, evidence, your verdict, proposed fix. Decide validity **together with the user**. The parent has the final call; if you overrule the user's preference, say so and why. Nothing is edited during the review.

If the review finds nothing valid, skip to step 8.

## 7. Fix round

Resume the **same** child (same agent id) with only the agreed findings, one line each, and the instruction not to change anything else. Verify the new commits as in step 5, then run the review again. A review plus its fixes is one **round**. After **two** rounds, any valid finding still open becomes `needs human` (gate 2). Stop and tell the user.

## 8. Final verification and local squash-merge

Run in the issue worktree, with the PATH from step 1:

| Check | Command |
|---|---|
| Clean tree | `git status --short` prints nothing |
| No forbidden files | The forbidden-files check below prints `OK` |
| Scope | `git diff --stat milestone/<slug>...HEAD` touches only what the issue allows |
| Cortex | `yarn cortex:check` has no errors |
| Lint | `yarn lint` passes (when the issue touches code, config or lockfiles) |
| Issue-specific | Every command listed in the issue's acceptance criteria |

If a check can't run (for example, missing tooling), report that. Don't mark it passed, and don't squash-merge the issue until the check has run and passed.

The forbidden-files check uses Git pathspecs, with no pipe, so a Git failure can't look like a clean result. It prints `OK` (nothing forbidden), `FORBIDDEN:` followed by the paths, or `GIT FAILED` (the check did not run; report it, don't mark it passed):

```bash
if forbidden=$(git diff --name-only milestone/<slug>...HEAD -- ':(top).claude' ':(top).cursor/plans'); then
  if [ -z "$forbidden" ]; then echo OK; else echo "FORBIDDEN:"; echo "$forbidden"; fi
else
  echo "GIT FAILED"
fi
```

In shared mode, don't squash locally: the PR's squash-merge on GitHub is the only squash commit. First confirm the milestone branch's worktree is clean (`git status --short` prints nothing), so the Log commit can't pick up unrelated edits. Then merge the PR and sync the branch as described in [Shared mode](#shared-mode-github-prs-and-labels-explicit-request-only), then add the Log entry below.

In local mode, squash-merge into the milestone branch, in the milestone branch's worktree. First confirm that worktree is clean (`git status --short` prints nothing), so the squash can't mix with unrelated work:

```bash
git merge --squash issue-<n>-<slug>
git commit -m "<issue title>" -m "Resolves: #<n>"
```

The issue title is already a `type(scope): Subject` conventional title, so use it unchanged. If the squash conflicts, stop, leave the tree as it is, and tell the user which files conflict. Do not discard anything: `git merge --abort` does not apply to `--squash` (there is no merge in progress) and a hard reset would destroy work. Any cleanup happens only with the user's OK, after showing them `git status`.

Append a dated one-line entry to the **Log** in `cortex/milestones/<slug>.md`, and commit it separately:

```bash
yarn cortex:check
git add cortex/milestones/<slug>.md
git commit -m "docs: Log #<n> in the <slug> milestone"
```

If that file doesn't exist yet, don't create it (a milestone file records why the milestone exists, which isn't in the tracker). Tell the user, and note it under pending remote writes.

Leave the issue worktree and branch in place until the milestone is finished. Remove them at the end only with the user's OK (`git worktree remove`, `git branch -D`).

Add to the **pending remote writes** list: tick `- [ ] #<n>` in the epic and close the issue (see Shared mode for the commands).

## 9. Next wave, then the final feature PR

Repeat steps 3 to 8 until every issue in the breakdown is done. Report each wave's result to the user before starting the next.

When all issues are done:

1. Verify the milestone branch: clean tree, `yarn cortex:check`, `yarn lint`, and `git log --oneline <base>..milestone/<slug>` shows one squash commit per issue plus the log commits.
2. Tell the user the milestone is complete. **Right before the PR**, list every cortex decision with `status: accepted` (`rg -l '^status: accepted' cortex/decisions`) with its `decided-by`, and ask the user to confirm them (gate 3). Do not open the PR until they do. Then show the **pending remote writes** list. Pushing and opening the PR are remote writes: unless the user already authorized them, ask once for the whole list (gate 4).
3. When authorized, push and open **one** feature PR from the milestone branch to its base, filled from [`.github/PULL_REQUEST_TEMPLATE.md`](../../.github/PULL_REQUEST_TEMPLATE.md) with a `Resolves: #<n>` line for every issue:

```bash
git push <remote> milestone/<slug>
gh pr create --repo Workday/canvas-kit --base <base> --head <head> --title "<type>: <Subject>" --body-file <file>
```

`<remote>` is the remote the user names (`upstream`, or `origin` for a fork); `<head>` is `milestone/<slug>`, or `<owner>:milestone/<slug>` for a fork. The title must pass the PR title lint (`type(scope): Subject`, subject starts with a capital). Include the title and remote in the authorization request in step 2 so they are confirmed once.

4. **Preserve the issue commits.** The repo allows merge commits and squash merges, and disables rebase merges. Merge the final PR with a **merge commit** (`gh pr merge <pr> --repo Workday/canvas-kit --merge`). Never `--squash` it. The owner merges it (gate 3); the parent never merges it.
5. CodeRabbit: read `.coderabbit.yaml` from the PR's base branch. When auto-review is enabled, the default branch (`master`) is eligible even when it isn't listed; `reviews.auto_review.base_branches` lists additional eligible branches. Eligibility is not a guarantee of review: check the draft, title and other filters in that configuration. PRs into `milestone/*` aren't eligible by default. A manual `@coderabbitai review` comment is a GitHub write, so add it to the pending remote writes list only if the user wants it.

## Shared mode (GitHub PRs and labels; explicit request only)

Use this only when the user asks for it. The parent runs these commands (never a child), after the user has authorized the writes once; don't re-ask per command.

`<remote>` is the remote the user names for the milestone branch, and `<pr-repo>` is the repository it points at (`Workday/canvas-kit`, or a fork). Issue PRs are opened in `<pr-repo>`, so publish the milestone branch there before the first one, and include that push in the authorization:

```bash
git push <remote> milestone/<slug>
```

Issues and the epic stay in `Workday/canvas-kit`. Differences from local mode:

| Step | Command |
|---|---|
| Mark started | `gh issue edit <n> --repo Workday/canvas-kit --add-label "in progress"` |
| Parent opens PR (the child only commits locally) | `git push <remote> issue-<n>-<slug>`, then `gh pr create --repo <pr-repo> --base milestone/<slug> --head <head> --title "<issue title>" --body-file <file>` (body from the PR template, with `Resolves: #<n>`) |
| Review | `gh pr view <pr> --repo <pr-repo> --json number,url,title,baseRefName,headRefOid,files,isDraft`; `gh pr diff <pr> --repo <pr-repo>`; `gh pr checks <pr> --repo <pr-repo>`. Swap the label: `gh issue edit <n> --repo Workday/canvas-kit --remove-label "in progress" --add-label "review in progress"` |
| Findings | The reviewer is still report-only. If `.cursor/commands/pr-review.md` exists in the checkout, the reviewer follows its code-review and accessibility sections and **skips CodeRabbit** (milestone PRs get none) |
| Needs a person | `gh issue edit <n> --repo Workday/canvas-kit --add-label "needs human"`, then `gh issue comment <n> --repo Workday/canvas-kit --body "<what is needed>"` |
| Squash-merge (replaces the local squash in step 8) | `gh pr merge <pr> --repo <pr-repo> --squash --subject "<issue title>" --body "Resolves: #<n>"` (child PRs into `milestone/*` only) |
| Sync the milestone branch | In its worktree, right after each merge: `git fetch <remote> milestone/<slug>`, then `git merge --ff-only <remote>/milestone/<slug>`. After committing the Log entry (step 8), `git push <remote> milestone/<slug>` before merging the next PR |
| Tick the epic | Save the body (`gh issue view <epic> --repo Workday/canvas-kit --json body --jq .body > epic.md`), change `- [ ] #<n>` to `- [x] #<n>`, then `gh issue edit <epic> --repo Workday/canvas-kit --body-file epic.md` |
| Close the issue | `gh issue close <n> --repo Workday/canvas-kit --comment "Merged into milestone/<slug>."` |

## Telling the user

Interrupt the user, with what you need, when:

- a human gate above is reached,
- a child or reviewer is blocked or asks a question,
- a check fails and you can't tell why,
- you're about to do a remote write that the user has not authorized yet.

Batch decisions: gather everything open (child questions, review verdicts, gate hits) into one message per checkpoint, each with your recommendation, instead of asking one at a time. Say what you were doing, what blocked you, what you tried, and the decisions you need. Then wait.

## Child session prompt

Copy this verbatim. Fill in every `<…>`; leave no placeholders.

~~~text
You are the implementer for Canvas Kit issue #<n>: "<issue title>".
You work only in this git worktree: <absolute worktree path>
Branch: issue-<n>-<slug> (created from milestone/<slug>). Do not switch branches.

1. Read the whole issue first, including its acceptance criteria and stop conditions:
   gh issue view <n> --repo Workday/canvas-kit --comments
   Also read the milestone epic #<epic> and the files the issue names. If AGENTS.md or STYLE.md exist in your worktree, read them.
2. Implement only what the issue asks for. Make the smallest change that meets every acceptance criterion. Do not refactor unrelated code or touch files the issue doesn't allow.
3. Never invent a reason. If the source material doesn't say why, write "Why: not recorded" and add an open question. Do not guess.
4. If you change TypeScript or JavaScript, apply the js-code-quality skill if you have it.
5. Run the checks with this environment:
   export PATH="$HOME/.nvm/versions/node/v$(cat .nvmrc)/bin:<root checkout>/node_modules/.bin:$PATH"
   Run every command the issue's acceptance criteria name (for example `yarn cortex:check`, `yarn lint`). Report the exact output. If a check can't run, say so; do not call it passed.
6. Commit locally on your branch. Use a conventional title (`type(scope): Subject`, subject starts with a capital). Add files by explicit path. Never stage `.cursor/plans/`, `.claude/`, or other agent session files.
7. Do NOT: push, open a pull request, change labels, comment on or close issues, run `gh` write commands, or start subagents. This is a local task.
8. Leave the general end-of-session cortex updates (`cortex/now.md`, the milestone Log, decisions outside the issue's scope) to the parent. Report any proposed decisions and cortex update needs in your reply, and edit `cortex/` only when the issue explicitly puts that edit in scope.
9. STOP and tell me, without working around it, if you hit any stop condition in the issue, need a decision you can't source, or need to change anything outside the issue's scope. Start your reply with "NEEDS HUMAN:" and say exactly what you need.

When finished, reply with:
- Commit SHA(s) (full) and `git diff --stat` against milestone/<slug>
- Each acceptance criterion: met or not, with evidence (file and line, or command output)
- Checks run: exact command and result
- Decisions you made, and the source for each
- Anything you could not verify
~~~

## Reviewer prompt

~~~text
You are an independent, report-only reviewer. Do not edit files, commit, or run any write command (git or gh).
Review the changes for Canvas Kit issue #<n>: "<issue title>".
Worktree: <absolute worktree path>   Head SHA: <full sha>   Diff: git diff milestone/<slug>...<full sha>

1. Read the issue (gh issue view <n> --repo Workday/canvas-kit --comments) and judge the diff against each acceptance criterion.
2. Look for bugs, regressions, scope creep, missing tests, security issues, and invented reasons ("Why" text the source material doesn't support). If AGENTS.md or STYLE.md exist in the worktree, check the diff against them. If .cursor/commands/pr-review.md exists, apply its code-review and accessibility sections only; skip its CodeRabbit section.
3. If the diff changes TypeScript or JavaScript, apply the js-code-quality skill if you have it.
4. Verify every claim before reporting it: read the cited lines. Do not report anything you could not confirm.

Reply with findings ordered by severity (blocker, major, minor, nit). For each: a short title, file and line range, what is wrong, how you verified it, and a suggested fix. If there are none, say "No issues found" and list what you checked. Do not praise.
~~~
