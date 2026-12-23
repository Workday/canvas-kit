# What goes in each file

The examples are from a made-up project.

## README.md

The entry point. Four parts: what the cortex is (two sentences), **Where things live** (a table from question to its one home), **Reading live status** (commands that work as written), and **Keeping it current** (the rules, with front matter).

The table is the part that's different in every repo, and the part that saves a session the most time. Each row is a question a planning session asks, in its words, and one place that answers it:

| You need                                 | Look in                                                      |
| ---------------------------------------- | ------------------------------------------------------------ |
| What we're building, goals and non-goals | Discussion #105, the pinned vision post (decision 0012)      |
| The plan and order to 1.0                | milestones/road-to-1-0.md                                    |
| What's planned, in progress or done      | The project board and the milestones (read them live, below) |
| How to write an issue, a commit or a PR  | CONTRIBUTING.md, "Issues" and "Commits and pull requests"    |

A row names one home. The home may be a section of a file ("CONTRIBUTING.md, Issues"), and if a question a session asks has no row, add one. The scaffold's rows sometimes name several files at once: narrow each to one. The row for `decisions/` keeps its `list --decisions` command, because a reader can't list a bare folder link.

Bad rows point at two places, or at the cortex for something the cortex doesn't hold ("statuses: now.md").

If the repo has a homonym that could confuse a session (a `docs/decisions/` folder of generated API docs, not the decision log), say so under the table.

## now.md

Where the project stands and why the focus is the focus. Sections: **Version** (latest release and date), **Focus**, **Next**, **Why this order**, **Blocked or waiting**. Under a screen. Rewritten whenever the focus moves. When the evidence doesn't show the focus, say "Not recorded" and what you looked at, and ask the owner. Don't guess it from recent commits. In a connectome, `now.md` holds only the order of work across the repos and the waits between them (see [connectome.md](connectome.md)).

Good: "Theming is merged into `main` and waits to be released, and the accessibility audit is next. Teams audit their components against the theme, so the theme had to settle first."

Bad: "In progress: #182 (Alice), #185 (review), #190 (blocked on #182)." That's the tracker's job, and it'll be wrong tomorrow.

## decisions/NNNN-slug.md

One choice per file. The title starts with its number: `# 0015: Use pnpm over npm`. Four short paragraphs:

- **Decision:** what was chosen, specific enough to check. "Settings live in one `config.json` at the repo root, which the user owns and keeps in git."
- **Why:** the decider's reason. "The user keeps control of their settings, and git gives a team review and history for free."
- **Weighed:** what else was considered and why it lost. "A hosted settings service. That would need accounts and hosting, and changes couldn't be reviewed as PRs."
- **Consequences:** what it makes true from now on, and the open question or milestone it leads to.

What's worth a decision: anything a newcomer would question or undo by accident. The package manager if it isn't the default, the runtime version policy, the module layout, the release process, the versioning promise, what's out of scope, a process rule (milestone size, who merges). Not every dependency, and not things the code makes obvious.

When the owner doesn't know why: "**Why:** Reason not recorded. Chosen in the first commit (2024-03-02)." That's still worth having: it tells a session the choice isn't load-bearing, or that it's worth asking.

## open-questions.md

One `##` entry per question, each with:

- **Why it's open:** what's undecided and where it came up. "Settings are one file by design, and nobody has measured how large it gets before loading slows down. See #29."
- **Reopen when:** the event that should bring it back. "Benchmark #29 reports, or a real settings file gets slow to load."

Deferred questions belong here too, with why they wait: "It doesn't block 1.0 (decision 0025)."

## glossary.md

The project's own words, a line or two each, with a link to where each is decided: "**Soak:** the 0.7.0 and 0.8.0 releases, with no new features and no breaking change, that prove the API is stable (decision 0022)." Product terms that users need go in the user docs.

## milestones/

One file per active or next milestone, with **Why**, **Why now**, **Done when** and **Log** (dated one-liners, newest last, one per session). Not the issue list or its statuses: those are in the tracker. A `README.md` in the folder says how milestones run in this repo. An overview file across several milestones (such as a `road-to-1-0.md`) sets `layout: free`.

## related-projects.md

A table with six columns: project, **role** (`neighbor` for a related project, `member` for a repo in a connectome, `connectome` for the connectome this repo belongs to), visibility, what it is to this one, what's fine to say in public, and **cortex** (a link to the project's cortex README, if it has one). Only needed when there are neighbors, and essential when some are private and this repo is public. In a connectome, the "fine to say in public" cell links to each member's own rule and doesn't copy it ([connectome.md](connectome.md)).

## contracts/

Only in a connectome: one file per contract, with front matter. What one repo promises another, who produces and consumes, which versions work together, what counts as breaking and who has to be told. It links to the code that defines the shape and never restates it. See [connectome.md](connectome.md).
