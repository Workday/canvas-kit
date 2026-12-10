# The rules every cortex follows

Each rule comes with its reason, so you can tell when a repo needs a variation and when it doesn't.

## What goes in

**The cortex holds the why. Everything else has a home already.** Code instructions go in CLAUDE.md or AGENTS.md. Statuses go in the tracker. Release notes go in the changelog. The vision goes wherever outside readers look first (a README, a pinned discussion). The cortex links to each of them and repeats none of them. Two copies of anything drift apart, and a session can't tell which one is true.

**Never copy a status.** Not "open", "in progress", "done", "blocked by", "assigned to" or a checklist of issues. The tracker changes every day and the cortex doesn't, so a copied status is wrong within a week. The README holds the commands that read statuses live. A milestone file may say what "done" means, but not how close it is.

**One home per kind of question.** The README's "Where things live" table gives each question exactly one place to look. If the survey finds two places that both answer the same question (a stale roadmap in a discussion and a newer one in a doc), that's a decision to make with the owner: pick one and say where the other went. A pinned vision post that also holds the plan goes stale within days, because the vision changes rarely and the plan changes weekly, so they belong in two homes.

**Never invent a reason.** A decision's **Why:** is the decider's reason, or "Reason not recorded." A future session will treat the cortex as true and act on it, so a plausible guess is worse than a gap. When the owner accepts a reason you proposed, say so with `decided-by: owner, on a recommendation`.

## How it changes

**A decision's text is never edited.** A change of mind is a new decision with `supersedes:`. Once the new one is accepted, the old file's front matter gets `status: superseded` and `superseded-by:`; while the new one is only proposed, the old one still stands, so rejecting the proposal changes nothing. (`repo-cortex decision --supersedes` writes the new one, and marks the old one when you pass `--status accepted`; otherwise `check` says what to change once it's accepted.) Only typo fixes and that front matter change on an old decision. The history of why the project changed course is as useful as the current answer, and it's only trustworthy if nobody rewrites it. Once its replacement is accepted, a superseded decision is history: what still holds is in the decision that replaced it, which `check` reads as current. `check` skips a replaced decision's paths and its links outside the cortex, because they aren't expected to exist any more. In a decision that still stands, a path that moved is a warning `--strict` lets through: if it matters, say what moved in a new decision. The check warns when a merged decision's text has changed, and when one was deleted or renamed. A small edit, like a typo fix, is marked `(info)` so `--strict` lets it through.

**Every other file is rewritten in place.** `now.md`, the open questions, the glossary, the README and milestone files describe the present. Update their `updated:` date; git keeps the history.

**Sessions propose, the owner accepts.** A session that makes a decision writes it as `status: proposed`. Only the owner sets `accepted` or `rejected`. In a repo that runs milestones on an integration branch, accepting the milestone's decisions is the last item before its PR to `main`, so no `proposed` decision reaches `main`; the check warns when one does.

**Undecided goes in open-questions.md, with what would reopen it.** The "Reopen when" line tells a session when to raise the question and, as important, when to leave it alone. When a question is settled, write the decision and delete the entry.

**Update it at the end of the session that changed it.** The snippet in CLAUDE.md or AGENTS.md says so: update `now.md` if the focus moved, add a line to the milestone's log, write any decision. The next session can't reconstruct what this one knew.

## How it reads

**Start at the README, open only what you need, don't grep.** The cortex is for on-demand reading. A session that greps the whole repo for context burns its context window on code it doesn't need. Every file's one-line `summary:` lets a session choose without opening, and `repo-cortex list` prints them all.

**Keep files short.** `now.md` under a screen. A decision under a page: **Decision**, **Why**, **Weighed**, **Consequences**, a paragraph each. A glossary entry a line or two. Link the issue, PR or doc that has the detail.

**The README lists every file and folder.** If a session can't find a file from the README, it won't open it. The check fails when one isn't linked.

**A public repo's cortex is public.** Write nothing you wouldn't put in a PR description. A link may point anywhere, but the words around it, and the URL, follow the rules of the more public side ([connectome.md](connectome.md) has the full rule). If the project has private neighbors, `related-projects.md` says, for each, what's fine to say in public: often its name and its role, never its internals.

## The front matter

Every file:

```yaml
---
summary: One line, so a session can choose this file without opening it.
updated: 2026-11-24
---
```

A decision adds:

```yaml
status: proposed
date: 2026-09-23
decided-by: owner
supersedes: "0004"
links: ["#42", "README.md"]
```

- `status:` one of `proposed`, `accepted`, `superseded` or `rejected`.
- `date:` when it was decided, not when the file was written.
- `decided-by:` `owner`, `owner, on a recommendation`, or a name.
- `supersedes:` and `superseded-by:` where they apply, quoted so the number keeps its zeros.
- `links:` optional.

Front matter has no comments: a `#` is part of the value, so `summary: Spike #143 found...` reads as written.

A milestone file may add `links:` (its tracker milestone) and `layout: free` if it doesn't use the Why / Why now / Done when / Log sections.

## Repo-specific checks

`repo-cortex check` covers what's true of every cortex: front matter, links and anchors, backticked repo paths that no longer exist, the README index, decision numbering and supersession, decision text changed since `main`, `proposed` on `main`, a stale `now.md`, open questions without "Reopen when", milestone sections and leftover `TODO(cortex)` markers.

It can't know a repo's own surface. If the repo has a docs drift check (commands and flags that must exist, scripts in package.json, counts and versions), add the cortex's living files to it with every check, and its decisions with warnings only, because a decision's text never changes even when the thing it names moves.

## Variations that are fine

- **The folder name.** `cortex/` by default. Pass `--dir` or set `CORTEX_DIR` for another name.
- **No milestones.** Many repos don't run work in milestones. Leave the folder out.
- **No tracker.** A solo repo with no issues can keep "Next" in `now.md`. Still no statuses: if there's nowhere live to read them, describe the plan, not its progress.
- **Extra files.** A repo may need a page the template doesn't have, such as a roadmap overview or a list of supported platforms and why. Give it front matter and link it from the README.
