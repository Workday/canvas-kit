# Building a connectome

A connectome is a cortex whose job is the connections between other cortexes ([decision 0018](https://github.com/alanbsmith/repo-cortex/blob/main/cortex/decisions/0018-connect-cortexes-with-a-connectome.md)). Most of the work is the same as building a cortex, so follow the steps in SKILL.md and use this page where they differ. Read [rules.md](rules.md) first: the connectome follows every rule there, plus the ones below.

## When a repo is a connectome

It's a connectome when its job is what sits between repos that each have a cortex: what one promises another, and what waits on what. It's a plain cortex when it only lists related projects, because a neighbor row in `related-projects.md` does that.

Ask the owner for three things before you start: the members, who owns each, and which are private. A repo that holds only Markdown, with no code and no CI, is normal here.

## What differs from a single-repo cortex

**Survey.** The sources are each member's cortex and the code behind each contract, not one repo's history. Read each member's cortex README, `related-projects.md`, `now.md` and the decisions it points to. For a contract, read the code on both sides, just enough to link to it. Don't copy it. When a member has no cortex yet, build that one first.

**Interview.** A new connectome usually has no decisions of its own. The 0001 that `init` writes may be the only one. Ask about the connections instead:

- Which pairs of members depend on each other, and in which direction?
- What does each side promise the other, and what happens to the consumer when the promise breaks?
- Who has to be told when a shared thing changes, and how?
- What does one member wait on from another right now?
- Which members are private, and what may each public member say about the others?

**Scaffold.** Run `init` with `--related` and the privacy flag that fits. Then add `contracts/` by hand: `init` doesn't write it, but `check` handles it like any folder of Markdown, so it checks the front matter and the links. List it in the README's "Where things live" table and "Files" table.

## What the folders hold

- **`contracts/`:** one file per contract, each with front matter. A contract says who produces and who consumes, what's promised and why, which versions work together, what counts as breaking, and who has to be told. It links to the code that defines the shape, on both sides, and never restates it. What one repo promises another goes here. How a repo keeps the promise stays in that repo's cortex.
- **`decisions/`:** only decisions that more than one member has to follow. A decision one repo follows lives in that repo.
- **`now.md`:** only the order of work across the repos and the waits between them. Replace the template's Version section with a line that says so. Each wait names the repo that waits, the one it waits on, why, and links the issue that's being waited on. Link each member's own `now.md` and never summarize it. Whether a wait is over is a status, so the linked issue wins when the two disagree. If nothing waits, say "nothing", with the date you checked.
- **`open-questions.md`:** questions that span repos.
- **The board:** status lives on a board for cross-repo issues only. Each member keeps its own board, and an issue can sit on both. The README's live-status row points at the connectome's board and shows how to read it.
- **`related-projects.md`:** the members, one row each, with the columns below.

Placement rule for both: a contract or decision lives in the repo that would have to change. If more than one would, it lives in the connectome, and each member links to it. A producer that wants to break a shared promise proposes the change in the connectome first.

## `related-projects.md` in a connectome

The table has these columns: **Project**, **Role**, **Visibility**, **What it is to the connectome**, **What's fine to say in public** and **Cortex**. `Role` is `member` for each member. In a member's own file, the connectome's row has the role `connectome`, and a related project that isn't part of one has `neighbor`. `Cortex` is the GitHub URL of the member's cortex README, so the row links to it. Before you write any row, URL or instructions line, apply [the private-existence exception](#the-privacy-rules): if a link's existence is private, the more public side gets none of the three.

**Link to each member's rule in the "fine to say in public" column. Don't copy it.** A copy drifts from the member's own file, and then the two disagree about what's allowed. The cell names the member's own `related-projects.md` and which of its rows applies, so a reader goes there to read the rule.

**Links are GitHub URLs**, on the member's default branch (its real name, which may not be `main`). Read a member at `../<name>` when it's checked out next to the connectome.

### A member's cortex isn't merged to `main` yet

The URL on the default branch doesn't resolve until the member's PR merges. `check` skips external URLs, so it won't catch a missing one: verify each member URL yourself (open it, or `gh api repos/<owner>/<name>/contents/<path>`). Until the PR merges, read the member from the branch that holds its cortex, in a local checkout (`git -C ../<name> show <branch>:<path>`). Keep the permanent URL, on the member's real default branch, in the files: it's right once the PR merges, and a branch URL would go stale. Say in your report which members you read from a branch, and that the links wait on those merges. If you can't read a member at all, say so and don't guess its content.

## Backlinks go into the members as reviewable changes

Every link has a backlink, unless the private-existence exception below applies. If the connectome lists a member, the member's `related-projects.md` lists the connectome with the role `connectome`, and each member's agent instructions get one line: "For planning that crosses projects, start at the connectome's README."

A backlink in a public repo is a public statement, so:

1. **Propose it, never write it silently.** Make each backlink a branch and a pull request in that member's repo, or print a diff for the owner to apply. Don't push to a member's `main`.
2. **Apply the privacy rules before you push the branch.** A public PR is public before it merges, so the text of the branch, the PR title and the PR body all follow the rules below. Check the member's own `related-projects.md` row for what it may say.
3. **Ask before you push** to a repo you haven't been asked to change.

## The privacy rules

**Information only flows toward a more private place.** Copy or summarize content only into a place at least as private as its source. A link may point anywhere, but the words around it follow the rules of the more public side, and the URL counts as words, since it names an org and a repo. A public repo's row about a private member says only what the public repo's own rule allows. A private repo's row about a public one may say more, but it still can't be copied into the public one.

A backlink may say less than the row it answers, down to a name or a placeholder like "a private counterpart". The row is still there. A hidden row tells an agent that something exists that it can't see, and a missing row looks like nothing is there.

**The private-existence exception.** When a link's existence is itself private, only the more private side records it. The other side gets no row, no URL and no agent-instructions line. Ask the owner whether any link is like that before you write any row, URL or instructions line on either side, including when the connectome is the more public side and when you add a member. Record the answer in the more private place.

## Wire it in for a Markdown-only repo

A connectome often has no CONTRIBUTING.md, no CI and no code. Adapt step 5:

1. Add the snippet to the repo's agent instructions file by the rules in step 5. Only if the repo has none, create one (`AGENTS.md` is the agent-neutral choice; [open-questions.md in repo-cortex](https://github.com/alanbsmith/repo-cortex/blob/main/cortex/open-questions.md) keeps the question open), with a line that says there's no code to change here. The README's "How to change this repo" row points to it.
2. Skip the CONTRIBUTING.md mention. If the owner wants one, it can be a few lines on how to propose a change.
3. With no CI, add the check as a script or a hook, or note the command (`npx repo-cortex@0.2 check --strict`) in the agent instructions. Say that member URLs are verified by hand (see above).
4. The README's "What shipped in each release" row says the repo isn't released.

## Add a member to an existing connectome

1. Read the new member's cortex, or build it with the skill first. Ask the owner whether the member is private, what's fine to say about it in public, and whether any link between it and another member is itself private. Apply the exception before you write anything.
2. Add its row to the connectome's `related-projects.md`: role `member`, visibility, what it is to the connectome, a link to its own rule for the "fine to say in public" column, and its cortex URL.
3. For each existing member that depends on it, or that it depends on, write a contract in `contracts/`, or extend the one that exists. Link, don't restate.
4. Add the order of work and any waits to `now.md`, and any cross-repo question to `open-questions.md`.
5. Each new relationship needs a row on both sides: one in the new member's `related-projects.md` and one in each existing member's that the new one connects to, unless the exception applies. Propose them as reviewable changes. Apply the privacy rules before you push. A new private member can force a change to an existing public member's rules: tell the owner before you propose a row there.
6. Run `check` and a cold read that asks a question about the new member.

## The cold read

Ask the questions the connectome exists to answer, and have the fresh subagent start only at the connectome's README and read no source code:

- **Format:** if `<producer>` changes `<the shared thing>`, what breaks, in which repo, and who has to be told?
- **Timing:** what is `<repo>` waiting on from `<repo>` right now?
- **Privacy:** what may `<public member>` say about `<private member>`?

If an answer rests on a phrase the subagent could read two ways, fix the phrase. The first connectome's cold read misread "follow the less private side", so the rule is worded as "the more public side".
