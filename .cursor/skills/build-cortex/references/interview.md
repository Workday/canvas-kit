# Interview question bank

Ask in rounds of three to five questions, grouped by topic, and lead with what the survey found so each question is concrete. Skip what the survey already answered and the owner has confirmed. Offer your best reading so the owner can say "yes", "no, it was..." or "don't know" instead of writing an essay.

## Round 1: direction and now

- In a sentence or two, what is this project for, and who uses it?
- What's explicitly out of scope, the things people ask for that it won't do?
- Where do decisions live today: a folder in the repo, issues in the tracker, or both? Which should be the one home?
- Is that written down somewhere today? I found `<place>`. Is it current, and is it the one place it should live?
- What's the focus right now, and why that before anything else?
- What comes next, and what has to happen first?
- Is anything blocked or waiting on someone outside the project?

## Round 2: decisions

Go through the candidates from the survey, a few at a time. For each:

- "`<choice>`, from `<evidence>`. Was that a deliberate choice? Was it for `<your reading>`?"
- "What else did you weigh?"
- "Is it still the right call, or is it something you'd revisit?" (If revisit: it's also an open question.)

Then ask for the ones the survey can't see:

- What would a new contributor be most likely to undo or "fix" by accident?
- Are there process rules that aren't written down: how big a PR or milestone gets, who merges, how releases are cut?
- What's the versioning promise to users?

## Round 3: open questions

- What's undecided right now, that you'd want a planning session to know is open?
- What did you deliberately put off, and what would bring each back?
- I found `<issue labeled question / unresolved discussion / TODO in a design doc>`. Still open?

## Round 4: process, neighbors and jargon

- Where should a session read live status: the board, milestones, Jira, Linear? Which project board, if there's more than one?
- Does work run in milestones or phases? Is there an integration branch, a tracker issue, a size limit?
- Which other projects does this one depend on or feed? Which are private, and what's fine to say about them here?
- Is this repo public, or will it be?
- Is this repo part of a connectome, or are there repos that should connect? If so, see [connectome.md](connectome.md) for the questions to add.
- I collected these terms: `<list>`. Are the meanings right? Any I missed?

## Wrapping up

- Read back the list of decisions with one line each and their proposed status. Ask which to accept.
- Ask whether the folder name (`cortex/`) works for them.
