---
summary: Start here. What the cortex holds, where everything else lives, and how to keep it current.
updated: 2026-12-13
---

# The cortex

The cortex holds the **why** behind Canvas Kit: why it's built this way, why the work is in this
order, and what's still undecided. Start here when planning or asking why, then open only the
files you need. Issue and pull request status stays in GitHub; the cortex doesn't copy it.

## Where things live

One home per question. Open the home; don't copy from it. Every path is repo-relative, and
`yarn cortex:check` verifies each one exists. Where two docs disagree, the row names the current one
and the disagreement is in [open-questions.md](open-questions.md).

**Branches, pull requests and releases**

| Question                                    | One home                                                             |
| ------------------------------------------- | -------------------------------------------------------------------- |
| Which branch does my change target?         | `AGENTS.md`, section "Pick the target branch first"                   |
| How does a fix reach the later branches?    | `modules/docs/mdx/MAINTAINING.mdx`, section "Forward Merge Workflow" |
| How do I resolve a failed forward-merge PR? | `.cursor/skills/resolve-forward-merge/SKILL.md`                      |
| How is a release cut?                       | `modules/docs/mdx/MAINTAINING.mdx`, section "Releases"               |
| How do I format a commit message?           | `modules/docs/mdx/CONTRIBUTING.mdx`, section "Commit Message Format" |
| What does a PR description need?            | `.github/PULL_REQUEST_TEMPLATE.md`                                   |
| What PR title passes the title lint?        | `.github/workflows/lint-pull-request.yml`                            |
| Who reviews changes to a given path?        | `.github/CODEOWNERS`                                                 |

**Building components**

| Question                                                              | One home                                                         |
| --------------------------------------------------------------------- | ---------------------------------------------------------------- |
| What styling and token rules must component code follow?              | `STYLE.md`                                                       |
| How do I style a component?                                           | `modules/styling/stories/mdx/CreateStyles.mdx`                   |
| How do I build a reusable stencil?                                    | `modules/styling/stories/mdx/Stencils.mdx`                       |
| How do I merge or override styles?                                    | `modules/styling/stories/mdx/MergingStyles.mdx`                  |
| Why does Canvas Kit have its own styling?                             | `modules/styling/stories/mdx/WhyCanvasStyling.mdx`               |
| How do I move from the old JS tokens to `@workday/canvas-tokens-web`? | `modules/docs/mdx/tokens/TokenMigrationOverview.mdx`             |
| How does theming work?                                                | `modules/react/common/stories/mdx/Theming.mdx`                   |
| What is a compound component?                                         | `modules/docs/mdx/COMPOUND_COMPONENTS.mdx`                       |
| How do I build a compound component?                                  | `modules/docs/mdx/CREATING_COMPOUND_COMPONENTS.mdx`              |
| What are the API naming rules?                                        | `modules/docs/mdx/API_PATTERN_GUIDELINES.mdx`                    |
| Do I add a component to Main, Preview or Labs?                        | `modules/docs/mdx/PACKAGES.mdx`                                  |
| How do I scaffold a new component?                                    | `modules/docs/mdx/CONTRIBUTING.mdx`, section "Creating a module" |
| What accessibility rules apply?                                       | `modules/docs/mdx/accessibility/AccessibilityOverview.mdx`       |

**Testing, documentation and upgrades**

| Question                                          | One home                                                   |
| ------------------------------------------------- | ---------------------------------------------------------- |
| How do I write unit, functional and visual tests? | `CODING_STANDARDS.md`, section "Tests"                    |
| How do I write a Cypress test?                    | `cypress/README.md`                                        |
| How do I document a component?                    | `modules/docs/mdx/DOCUMENTATION_GUIDELINES.mdx`            |
| How do I deprecate an export?                     | `modules/docs/mdx/MAINTAINING.mdx`, section "Deprecations" |
| Which upgrade guides exist?                       | `ls modules/docs/mdx/*-UPGRADE-GUIDE.mdx`                  |
| How do consumers run a codemod?                   | `modules/docs/mdx/CODEMODS.mdx`                            |
| How do I add a codemod?                           | `modules/docs/mdx/MAINTAINING.mdx`, section "Codemods"     |

**Tooling**

| Question                             | One home                                         |
| ------------------------------------ | ------------------------------------------------ |
| What does the MCP server expose?     | `modules/mcp/README.md`                          |
| How do I regenerate the MCP catalog? | `CODING_STANDARDS.md`, section "Canvas Kit rules" |
| Which agent skill do I use?          | `skills/README.md`                               |
| Which Node version do I use?         | `.nvmrc`                                         |
| Which scripts can I run?             | `package.json`                                   |

## Decisions

<!-- Wave 2 decision numbers: 0002–0009 branching and release; 0010–0019 styling;
     0020–0029 component architecture; 0030–0039 agent tooling.
     `repo-cortex decision` assigns the next number, so in these parallel issue branches, rename
     the generated file and update its `# NNNN:` title to an unused number in the issue's reserved
     range before committing. -->

### Branching and release

- [0002: Maintain three majors across four long-lived branches](decisions/0002-maintain-three-majors-across-four-long-lived-branches.md)
- [0003: Forward-merge in one direction only](decisions/0003-forward-merge-in-one-direction-only.md)
- [0004: Breaking API changes only on prerelease/major](decisions/0004-breaking-api-changes-only-on-prerelease-major.md)
- [0005: Visual-only changes that follow updated tokens may land on master](decisions/0005-visual-only-changes-may-land-on-master.md)
- [0006: Milestone work uses a shared milestone branch with squash-merged issue PRs](decisions/0006-milestone-feature-branches-with-squash-merged-issue-prs.md)

### Styling

- [0010](decisions/0010-style-with-createstyles-and-createstencil.md): style with `createStyles` and `createStencil`, not Emotion's runtime.
- [0011](decisions/0011-deprecate-style-props-and-discourage-box.md): style props are deprecated since v14.1; `Box`, `Flex` and `Grid` aren't a styling shortcut in new code.
- [0012](decisions/0012-design-tokens-are-the-styling-contract.md): values come from `@workday/canvas-tokens-web`, not hardcoded.
- [0013](decisions/0013-library-code-prefers-system-legacy-tokens.md): library code uses `system.legacy.*` when a legacy token exists.
- [0014](decisions/0014-extract-static-css-into-css-packages.md): the CSS packages are extracted from the React source.
- [0015](decisions/0015-focus-visible-replaces-inputprovider.md): `:focus-visible` replaces `InputProvider` and `data-whatinput`.
- [0016](decisions/0016-pair-pseudo-class-selectors-with-class-twins.md): pseudo-class selectors get class twins for static-state tests.

### Component architecture and package tiers

- [0020: Build components with the common factories](decisions/0020-build-components-with-the-common-factories.md)
- [0021: Prefer compound components over configuration props](decisions/0021-prefer-compound-components-over-configuration-props.md)
- [0022: Build lists, menus, tabs and grids on the collection system](decisions/0022-build-lists-menus-tabs-and-grids-on-the-collection-system.md)
- [0023: Tier packages as Main, Preview and Labs](decisions/0023-tier-packages-as-main-preview-and-labs.md)
- [0024: API conventions: no default exports, no enums, neutral prop names](decisions/0024-api-conventions-no-default-exports-no-enums-neutral-prop-names.md)
- [0025: Import from public subpaths only](decisions/0025-import-from-public-subpaths-only.md)

### Agent tooling

How agents are supported in this repo. All five decisions are `status: proposed` with
`decided-by: unknown`: none is recorded as chosen by the owner, and each `date:` is the recording
date (2026-12-09), not a decision date. Each separates the target policy from what is current on
`master`, and cites sources pinned to a commit, as an earlier verified trace. Agent docs target
`master`; older wording that says `support` is historical.

- [0030: AGENTS.md is the agent entry point](decisions/0030-agents-md-is-the-agent-entry-point.md)
- [0031: Keep consumer skills separate from maintainer tooling](decisions/0031-keep-consumer-skills-separate-from-maintainer-tooling.md)
- [0032: Generate the MCP catalog and commit it](decisions/0032-generate-and-commit-the-mcp-catalog-json.md)
- [0033: Never commit agent session artifacts](decisions/0033-never-commit-agent-session-artifacts.md)
- [0034: Run milestones from a parent session with a child session per issue](decisions/0034-run-milestones-from-a-parent-session-with-child-sessions.md)

## Milestones

Start with [the current focus](now.md) for what comes first and why. Each milestone page explains
why it exists and what finishes it; follow its tracker links for live status.

- [Repo intelligence](milestones/repo-intelligence.md)
- [Deprecate and prepare for v17 removals](milestones/bloat-deprecate.md)
- [Remove deprecated APIs in v17](milestones/bloat-remove.md)
- [Unstyled components](milestones/unstyled.md)
- [Component functionality gaps](milestones/component-gaps.md)

## Live status

Statuses, counts and dates change faster than this file does, so none are copied here. Run the
command and read the answer.

| Question                                              | Command                                                                    |
| ----------------------------------------------------- | -------------------------------------------------------------------------- |
| What's open in milestone X?                           | `gh issue list -R Workday/canvas-kit --milestone "<name>"`                 |
| What's the state of one issue?                        | `gh issue view <number> -R Workday/canvas-kit`                             |
| What's open against a milestone's integration branch? | `gh pr list -R Workday/canvas-kit --base <integration-branch>`             |
| Are a PR's checks passing?                            | `gh pr checks <number> -R Workday/canvas-kit`                              |
| What's the most recent release, on any version line?  | `gh release list -R Workday/canvas-kit --limit 1`                          |
| Is `support` ahead of `master`?                       | `gh api repos/Workday/canvas-kit/compare/master...support --jq .ahead_by`  |
| Did the last forward merge run succeed?               | `gh run list -R Workday/canvas-kit --workflow forward-merge.yml --limit 1` |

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
