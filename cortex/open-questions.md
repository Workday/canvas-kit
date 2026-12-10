---
summary: Questions that are undecided or deliberately deferred, why, and what would reopen each.
updated: 2026-12-10
---

# Open questions

One entry per question. When one is settled, write a decision in [decisions/](decisions/) and delete the entry here. Each entry says why it's open and what would reopen it, so a session knows when to bring it up and when to leave it alone.

<!-- TODO(cortex): Add the real questions, then delete this example.

## Example: should we adopt a bundler?

- **Why it's open:** nobody has named a benefit worth the build step. See #123.
- **Reopen when:** a consumer reports a bundle-size or load-time problem.
-->

<!-- Issue #4275 section. Source conflicts found while mapping questions to their homes in
     README.md. Kept as one block so it can be moved or merged as a unit. -->

## Planning map: where sources disagree

Found while mapping planning questions to their homes in [README.md](README.md). Where the README
names a home, it is the doc that is current; the other doc is the one that needs an owner to fix it.
#4243 is fixing contradicting MDX guides, so check it before acting on any of these.

### Which branch do pull requests open against?

- **Conflict:** `modules/docs/mdx/CONTRIBUTING.mdx` ("Pull Requests") says to open a pull request
  against the `master` branch. `AGENTS.md` ("Branching strategy") and
  `modules/docs/mdx/MAINTAINING.mdx` ("Branches") say new features go to `prerelease/minor`,
  breaking changes to `prerelease/major`, and `support` takes patches only. The README points at
  AGENTS.
- **Why it's open:** not recorded.
- **Reopen when:** #4243 lands, or CONTRIBUTING's "Pull Requests" section is next edited.

### How is a release made?

- **Conflict:** `modules/docs/mdx/CONTRIBUTING.mdx` ("Releases") describes a release PR from
  `lerna version` followed by a manually created GitHub release. `modules/docs/mdx/MAINTAINING.mdx`
  ("Release Workflow") describes an automated workflow that bumps versions, publishes and creates
  the GitHub release. The README points at MAINTAINING.
- **Why it's open:** not recorded.
- **Reopen when:** #4243 lands, or CONTRIBUTING's "Releases" section is next edited.

### Which test runner do the MDX guides mean?

- **Conflict:** `modules/docs/mdx/TESTING.mdx` ("Unit tests") and
  `modules/docs/mdx/CONTRIBUTING.mdx` ("Testing") say unit tests use Jest. `AGENTS.md` ("Testing")
  says Vitest, and `package.json` runs `yarn test` as `vitest run`. The README points at AGENTS for
  how to write tests. `TESTING.mdx` is still the longer write-up of the given/when/then approach,
  but its runner name is out of date or wrong.
- **Why it's open:** not recorded when or whether the runner changed.
- **Reopen when:** #4243 lands, or TESTING is next edited.

### Which upgrade guides does the MCP README say it serves?

- **Conflict:** `modules/mcp/README.md` says v9 through v14 in two places.
  `modules/mcp/lib/config.json` lists upgrade guides through `16.0-UPGRADE-GUIDE.md`. The README
  points at the MCP README for what the server exposes.
- **Why it's open:** not recorded whether the MCP README is simply behind the config.
- **Reopen when:** the MCP README is next edited.
