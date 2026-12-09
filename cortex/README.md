---
summary: Start here. What the cortex holds, where everything else lives, and how to keep it current.
updated: 2026-12-09
---

# The cortex

The cortex holds the **why** behind Canvas Kit: why it's built this way, why the work is in this
order, and what's still undecided. Start here when planning or asking why, then open only the
files you need. Issue and pull request status stays in GitHub; the cortex doesn't copy it.

## Where things live

## Decisions

<!-- Wave 2 decision numbers: 0002–0009 branching and release; 0010–0019 styling;
     0020–0029 component architecture; 0030–0039 agent tooling.
     `repo-cortex decision` assigns the next number, so in these parallel issue branches, rename
     the generated file and update its `# NNNN:` title to an unused number in the issue's reserved
     range before committing. -->

## Milestones

## Live status

## Files

| File                                       | Holds                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [now.md](now.md)                           | The current focus and why it's the focus. Rewritten often, so check its `updated:` date before trusting it. |
| [open-questions.md](open-questions.md)     | Undecided and deferred questions, each with what would reopen it.                                         |
| [decisions/](decisions/)                   | One file per decision: what was chosen, what else was weighed, and why.                                   |
| [glossary.md](glossary.md)                 | The project's jargon.                                                                                     |
| [milestones/](milestones/)                 | One file per active milestone: why it exists, why now, what finishes it, lessons so far.                  |

To see every decision at once, read each one's summary and status instead of opening the files:

```bash
yarn repo-cortex list
```

## Keeping it current

- **A decision's text is never edited.** Record a change of mind as a new decision with `supersedes:` (`yarn repo-cortex decision "<title>" --supersedes <number>`). Only two things on an old decision may change: typo fixes, and its front matter, where it gets `status: superseded` and `superseded-by:` once the new decision is accepted.
- **Every other file is rewritten in place.** Update its `updated:` date. Git history is its record of changes.
- **Undecided goes in open-questions.md.** When a question is settled, write the decision and delete the entry.
- **Never invent a reason.** If nobody knows why something was chosen, the decision says so, or the question goes in open-questions.md.
- **At the end of a session**, update `now.md` if the focus moved, add a line to the milestone's log, and write any decision you made as `status: proposed`. Only the owner sets `accepted`.
- **Keep files short.** Link to the issue, PR or doc that has the detail instead of repeating it.
- **This repo is public.** Write nothing here you wouldn't put in a PR description.
- **Check it.** `yarn cortex:check` finds broken links, moved paths, missing front matter and a stale `now.md`.

### Front matter

Every file starts with `summary:` (one line, so a session can choose a file without opening it) and `updated:` (YYYY-MM-DD). A decision also has:

- `status:` `proposed`, `accepted`, `superseded` or `rejected`. A session that writes a decision leaves it `proposed`; the owner accepts or rejects it.
- `date:` the day it was decided.
- `decided-by:` `owner` when the owner chose and gave the reason, or `owner, on a recommendation` when the owner accepted another person's recommendation and reason.
- Where they apply: `supersedes:` and `superseded-by:`, quoted (`"0007"`) so the number keeps its zeros, and `links:`.
