---
summary: Questions that are undecided or deliberately deferred, why, and what would reopen each.
updated: 2026-12-13
---

# Open questions

One entry per question. When one is settled, write a decision in [decisions/](decisions/) and delete the entry here. Each entry says why it's open and what would reopen it, so a session knows when to bring it up and when to leave it alone.

## Which doc is current where sources disagree on how a release is made?

- **Why it's open:** `modules/docs/mdx/CONTRIBUTING.mdx` ("Releases") points to `modules/docs/mdx/MAINTAINING.mdx` for the current workflows but still summarizes a release PR from `lerna version` followed by a manually created GitHub release. `MAINTAINING.mdx` ("Release Workflow") describes an automated workflow that bumps versions with `yarn bump`, publishes and creates the GitHub release. The cortex [README](README.md) points at MAINTAINING. The MDX contradictions are tracked in [#4243](https://github.com/Workday/canvas-kit/issues/4243); check it before acting. Not recorded whether CONTRIBUTING's summary is just behind.
- **Reopen when:** CONTRIBUTING's "Releases" section is next edited, or #4243's fix to it is merged.

## Which test runner does `TESTING.mdx` mean?

- **Why it's open:** `modules/docs/mdx/TESTING.mdx` ("Unit tests") says unit tests use Jest. `modules/docs/mdx/CONTRIBUTING.mdx` ("Testing"), [CODING_STANDARDS.md](../CODING_STANDARDS.md) ("Tests") and `package.json` (`yarn test` runs `vitest run`) say Vitest. The README points at CODING_STANDARDS for how to write tests. `TESTING.mdx` is still the longer write-up of the given/when/then approach, but its runner name is out of date or wrong. Not recorded when or whether the runner changed. Tracked with the other MDX contradictions in [#4243](https://github.com/Workday/canvas-kit/issues/4243).
- **Reopen when:** `TESTING.mdx` is next edited, or #4243's fix to it is merged.

## Which upgrade guides does the MCP README say it serves?

- **Why it's open:** `modules/mcp/README.md` says v9 through v14 in two places, while `modules/mcp/lib/config.json` lists upgrade guides through `16.0-UPGRADE-GUIDE.md`. The README points at the MCP README for what the server exposes. Not recorded whether the MCP README is simply behind the config.
- **Reopen when:** the MCP README is next edited.

## Why three majors on four branches?

- **Why it's open:** [0002](decisions/0002-maintain-three-majors-across-four-long-lived-branches.md) records the model and the stated link between feature targeting and automatic patch releases (#1272), but not why three majors or four branches. No PR or doc found explains that.
- **Reopen when:** a maintainer who set up the branches can say why, or someone proposes changing the number of branches or supported majors.

## Why forward-merge only one way?

- **Why it's open:** [0003](decisions/0003-forward-merge-in-one-direction-only.md) has the reason for automating forward merges (#1654) but none for the one-way direction. The chain also lives in the CI action `get-next-branch@v2` (not inspected) and a local helper; nothing found records how they are kept in sync.
- **Reopen when:** a maintainer can state the reason, or backward or cross merges are proposed.

## What counts as an exception to "breaking changes only on prerelease/major"?

- **Why it's open:** the [PR template](../.github/PULL_REQUEST_TEMPLATE.md) calls exceptions "extremely rare", while [CODING_STANDARDS.md](../CODING_STANDARDS.md) ("Canvas Kit rules") says breaking changes belong on `prerelease/major` "only" and to flag one on another base rather than deciding it is minor. [AGENTS.md](../AGENTS.md) ("Pick the target branch first") says to ask when a change looks breaking. No source says what qualifies as an exception or who approves one. See [0004](decisions/0004-breaking-api-changes-only-on-prerelease-major.md).
- **Reopen when:** a breaking change is proposed for `support`, `master` or `prerelease/minor`, or a maintainer can state the rule.

## What is the precedent for visual-only changes on master?

- **Why it's open:** [AGENTS.md](../AGENTS.md) ("Pick the target branch first") cites the v16 Sana visual update as an example, but the few v16 Sana PRs checked targeted `prerelease/major`, so the example is unconfirmed. See [0005](decisions/0005-visual-only-changes-may-land-on-master.md).
- **Reopen when:** a maintainer names the PR that set the precedent, or the rule is applied to a real change.

## Can the final milestone PR be merged with a merge commit?

- **Why it's open:** [0006](decisions/0006-milestone-feature-branches-with-squash-merged-issue-prs.md) has the final milestone PR keep per-issue commits. The repo's GitHub settings allow merge commits and squash and disallow rebase merges, so a merge commit is the only mode that keeps them. `master`'s branch protection and rulesets haven't been checked. The text of the preserve-commits rule named in #4281 isn't in an accessible source.
- **Reopen when:** the first milestone branch is ready to merge into its base.

## Why a shared milestone branch, squash-merged issue PRs and the `milestone/` prefix?

- **Why it's open:** [0006](decisions/0006-milestone-feature-branches-with-squash-merged-issue-prs.md) records the model but not why work is organized on a shared `milestone/<slug>` branch, why issue PRs are squashed, or why the prefix is `milestone/`. [#4281](https://github.com/Workday/canvas-kit/issues/4281) says the model "exists only in a planning doc", which isn't linked or in the repo. The workflow settings that happen to fit the prefix are observations, not a recorded reason. The merge mode of the final milestone PR is a separate question, above.
- **Reopen when:** the planning doc is found, #4281's `/run-milestone` command records a rationale, or someone proposes changing the branch model, the squash protocol or the prefix.

## Why must styles never hardcode a value a token covers?

- **Why it's open:** [0012](decisions/0012-design-tokens-are-the-styling-contract.md) records the reasons for adopting `@workday/canvas-tokens-web` (CSS variables, theming, cross-platform consistency, future-proofing). Those are known. No source gives a separate reason for the "never hardcode" rule. It appears to follow from them, but that link isn't written down.
- **Reopen when:** a maintainer can state the reason, or someone proposes an exception to the rule or a lint check for it.

## Who decided the proposed decisions, and when?

- **Why it's open:** every decision except [0001](decisions/0001-keep-a-cortex.md) is `status: proposed`. Decisions 0002–0006, 0020–0025 and 0030–0034 have `decided-by: unknown` and 0010–0016 have `decided-by: not recorded`, because no source names who chose them. The `date:` on each is the earliest trace or recording date found, not a decision date.
- **Reopen when:** the owner accepts or rejects the proposed decisions and confirms or replaces `decided-by:` in review of the pull request that added them.

## Should the cortex be shared across branches, or should each branch keep its own `now.md`?

- **Why it's open:** [#4284](https://github.com/Workday/canvas-kit/issues/4284) raised it. The repo runs four long-lived branches ([0002](decisions/0002-maintain-three-majors-across-four-long-lived-branches.md)) that forward-merge one way ([0003](decisions/0003-forward-merge-in-one-direction-only.md)), and the cortex files are tracked on each. `now.md` describes the current focus and is rewritten in place, so a copy on another branch can differ. No decision says which branch is the source of truth for the cortex or whether `now.md` may differ per branch.
- **Reopen when:** a forward merge conflicts in a cortex file, a cortex change is proposed on a branch other than the one the issue names, or the owner decides.

## When will style props, `styled()`, `Box`, `Flex` and `Grid` be deprecated or removed?

- **Why it's open:** issue [#4277](https://github.com/Workday/canvas-kit/issues/4277) says `Box`, `Flex` and `Grid` were deprecated in v14.1. The style-props overview dates only style props to v14.1, and the three components have no `@deprecated` tag, both on `master` at `63cf447c4` (v16.2.28) and at the `support` release `ae62b8b94` (v15.1.24). They only carry a Storybook banner saying the page may be outdated, and [STYLE.md](https://github.com/Workday/canvas-kit/blob/63cf447c4839213140727e1fcd20ccd5362a5d4a/STYLE.md) says "Not formally deprecated". Separately, the [Style Props Deprecation Overview](../modules/docs/mdx/style-props/stylePropsMigrationOverview.mdx) says removal is "not immediate" and migration is gradual, with no target version. [#4284](https://github.com/Workday/canvas-kit/issues/4284) lists a team discussion on `Box`, `Flex`, `Grid` and style props ([#3879](https://github.com/Workday/canvas-kit/issues/3879)); no outcome from it is recorded here, so none of the above is answered. See [0011](decisions/0011-deprecate-style-props-and-discourage-box.md), which also records that no source gives a reason for steering new code away from `Box`, `Flex` and `Grid`.
- **Reopen when:** the #3879 discussion produces an accepted decision, a release adds `@deprecated` to these components or documents their removal, a major release plans to remove style props or Emotion's runtime, or a consumer asks for a date.

## What is still undecided about SymbolDoc, Storybook and Chromatic?

- **Why it's open:** [#4284](https://github.com/Workday/canvas-kit/issues/4284) lists a team discussion on SymbolDoc, Storybook and Chromatic, separate from the style-props discussion above. Whether to keep, replace or remove each of them is undecided. Nothing in the cortex records what is being weighed or any outcome, and this entry doesn't guess at either.
- **Reopen when:** that discussion produces an accepted decision.

## When will `@workday/canvas-kit-react-fonts` and `ExpressiveIcon` be removed?

- **Why it's open:** [#4284](https://github.com/Workday/canvas-kit/issues/4284) lists their removal timing. In the code checked for this entry, neither is marked `@deprecated`. Their deprecation is planned in [#4002](https://github.com/Workday/canvas-kit/issues/4002) and [#4168](https://github.com/Workday/canvas-kit/issues/4168). The [v16 upgrade guide](../modules/docs/mdx/16.0-UPGRADE-GUIDE.mdx) ("Fonts") recommends the `@workday/canvas-kit-react/fonts` module (Sana Sans) when the Sana Canvas theme is enabled, and keeps `@workday/canvas-kit-react-fonts` for the default Classic Canvas theme. No source read gives a removal version or date, and this entry doesn't assert a schedule.
- **Reopen when:** a release marks either as deprecated, or a major release plans to remove either.

## Which token package versions must `system.legacy.*` keep supporting?

- **Why it's open:** [0013](decisions/0013-library-code-prefers-system-legacy-tokens.md) says library code uses legacy tokens so components work with older `@workday/canvas-tokens-web` versions. The v16 upgrade guide lists Canvas Tokens v4.4.0 as required, and no source states the oldest supported token version or when the legacy namespace can go.
- **Reopen when:** the supported token range is written down, or a Canvas Kit major raises the minimum `@workday/canvas-tokens-web` version.

## Why did stencils replace `createModifiers`?

- **Why it's open:** [0010](decisions/0010-style-with-createstyles-and-createstencil.md) has recorded reasons for leaving Emotion's runtime, but the sources don't say why stencils replaced the `createModifiers` API proposed in the [Future of styling discussion](https://github.com/Workday/canvas-kit/discussions/2265). The [v11 upgrade guide](../modules/docs/mdx/11.0-UPGRADE-GUIDE.mdx) introduces stencils as the "new styling API" without a reason.
- **Reopen when:** a maintainer who made the change can say why, or someone proposes changing the stencil API.

## Why are the CSS extraction settings what they are?

- **Why it's open:** [0014](decisions/0014-extract-static-css-into-css-packages.md) records why the CSS packages are built from the React source, but not why `styling.config.ts` uses a hash `seed` derived from the `lerna.json` version, the `cnvs`, `cnvs-preview` and `cnvs-labs` class prefixes, or the `handleFocusRing` object transform. No source read gives reasons. The file is shared by every published package, so a change needs its blast radius stated first.
- **Reopen when:** someone proposes changing any of those settings, or a maintainer can state the reasons.

## When are the deprecated `data-whatinput` focus helpers removed?

- **Why it's open:** `hideMouseFocus` and `mouseFocusBehavior` are still exported with `@deprecated` notes, though `InputProvider` was removed in v14. At the `support` release `ae62b8b94`, [`API_PATTERN_GUIDELINES.mdx`](https://github.com/Workday/canvas-kit/blob/ae62b8b9409bbf2775415c565d9d894334570179/modules/docs/mdx/API_PATTERN_GUIDELINES.mdx#L142-L159) still described `InputProvider`; `master` at `63cf447c4` replaced that section. See [0015](decisions/0015-focus-visible-replaces-inputprovider.md).
- **Reopen when:** a major release removes the helpers, or the `support` copy is confirmed to match `master`.

## Is the class-twin rule enforced anywhere but review?

- **Why it's open:** [0016](decisions/0016-pair-pseudo-class-selectors-with-class-twins.md) says to pair pseudo-selectors with class twins (the rule is now in [CODING_STANDARDS.md](../CODING_STANDARDS.md)), but the custom lint rules in `utils/custom-lint-rules` only cover imports, and no other check was found.
- **Reopen when:** a stencil ships without a twin and visual tests miss a regression, or someone proposes a lint rule.

## Why is the entry point named `AGENTS.md`?

- **Why it's open:** [0030](decisions/0030-agents-md-is-the-agent-entry-point.md) records that `AGENTS.md` is the entry point and why it links out instead of duplicating, but not why that file name was chosen over a tool-specific one. The file only says it is written for AI coding agents.
- **Reopen when:** the owner or the author of the file can say why, or a tool needs a different entry-point file.

## Where do maintainer-only skills live, and is a directory split needed at all?

- **Why it's open:** [0031](decisions/0031-keep-consumer-skills-separate-from-maintainer-tooling.md) records the audience split (consumers and maintainers) but not a directory split. [#4279](https://github.com/Workday/canvas-kit/issues/4279) proposes consumer skills in `skills/` and maintainer skills and commands under `.cursor/`, and no source says why the audience split should be a directory split rather than a label. On `master`, two maintainer-only skills already sit in [`skills/`](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/skills), and [#4245](https://github.com/Workday/canvas-kit/issues/4245) suggests another maintainer skill there. The epic [#4269](https://github.com/Workday/canvas-kit/issues/4269) allows the [Cursor commands folder](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/commands), the [Cursor skills folder](https://github.com/Workday/canvas-kit/tree/63cf447c4839213140727e1fcd20ccd5362a5d4a/.cursor/skills) or `skills/`. Nobody has recorded which wins.
- **Reopen when:** #4245 merges or someone moves the existing two skills.

## Does the `.claude/` exclusion in the repo intelligence epic still stand?

- **Why it's open:** [#4320](https://github.com/Workday/canvas-kit/pull/4320) merged at `32090c883` with a `.gitignore` and [AGENTS.md](../AGENTS.md) ("Keep agent artifacts out of commits") that allow shared Claude commands and skills repo-wide, alongside the Cursor ones. The epic [#4269](https://github.com/Workday/canvas-kit/issues/4269) still excludes `.claude/` for this milestone ("never `.claude/`"). [0033](decisions/0033-never-commit-agent-session-artifacts.md) describes the earlier state, naming only the Cursor commands folder as its exception. It isn't edited or accepted here. In this tree only the Claude skills folder exists, and its `create-issue` entry is a symlink to the Cursor skill of the same name.
- **Reopen when:** someone proposes changing the milestone's scope to include `.claude/`, or proposes a superseding record for 0033. Accepting 0033 as written doesn't reopen it, because that would accept an outdated description.

## Why are the MCP catalogs committed rather than only built at release?

- **Why it's open:** no source says why. They are committed today, and [#4172](https://github.com/Workday/canvas-kit/pull/4172) only records how the release build avoids dirtying them. See [0032](decisions/0032-generate-and-commit-the-mcp-catalog-json.md). The regeneration guidance now lives in [CODING_STANDARDS.md](../CODING_STANDARDS.md) ("Canvas Kit rules").
- **Reopen when:** the author of the catalog work ([#4154](https://github.com/Workday/canvas-kit/pull/4154)) can say, or someone proposes building them only at release.

## Should the cortex be exposed through the already-published `@workday/canvas-kit-mcp`?

- **Why it's open:** [#4284](https://github.com/Workday/canvas-kit/issues/4284) names this as a separate feature that would target `prerelease/minor`. `modules/mcp` doesn't mention the cortex today, and nothing records whether to expose it, what would be exposed, or how it would reach consumers.
- **Reopen when:** the owner or a maintainer proposes the feature, or a consumer asks to read the cortex through the MCP server.

## Why a parent session with a child session per issue?

- **Why it's open:** [#4281](https://github.com/Workday/canvas-kit/issues/4281) says the operating model "exists only in a planning doc", which isn't linked or in the repo, so the reason for the split isn't recorded. See [0034](decisions/0034-run-milestones-from-a-parent-session-with-child-sessions.md).
- **Reopen when:** the planning doc is found or #4281 merges with a rationale.

## Can the unstyled components be additive?

- **Why it's open:** [#4301](https://github.com/Workday/canvas-kit/issues/4301) is a spike. The fetched issue lists planned questions and outputs and has no comments, so the question of whether unstyled can be added without a breaking change is not answered. The answer decides the target branch ([AGENTS.md](../AGENTS.md), "Pick the target branch first").
- **Reopen when:** the spike produces an accepted decision.

## What is the future of the build-time transform?

- **Why it's open:** [#4289](https://github.com/Workday/canvas-kit/issues/4289) is a spike. The fetched issue lists planned questions and outputs and has no comments, so nothing is answered. The transform is what extracts static CSS ([0014](decisions/0014-extract-static-css-into-css-packages.md)) and relies on statically analyzable styles ([0010](decisions/0010-style-with-createstyles-and-createstencil.md)).
- **Reopen when:** the spike produces an accepted decision.

## What is the order of the five milestones?

- **Why it's open:** the owner confirmed that unstyled is the most pressing milestone, and that repo intelligence lands first to make the rest smoother. That is a preference, not a technical dependency. The rule to deprecate before removing is recorded independently. There is no confirmed full order for the remaining work. The current focus is in [now.md](now.md).
- **Reopen when:** the team needs to sequence the remaining work, or the owner proposes a different order.

## When may a component bypass the factories?

- **Why it's open:** [0020](decisions/0020-build-components-with-the-common-factories.md) says to use the
  factories, and the `master` maintainer guide says not to hand-roll `forwardRef`. But
  `modules/react/popup/lib/Popper.tsx` hand-writes `forwardRef`, and no doc says whether that's a
  legacy leftover or a legitimate exception. The reason the project built its own factories rather than
  using another approach isn't recorded either; [#946](https://github.com/Workday/canvas-kit/pull/946)
  describes only what it added.
- **Reopen when:** a component needs behavior a factory can't express, or someone can point to the
  original discussion behind #946.

## Where is a configuration-style API acceptable?

- **Why it's open:** [0021](decisions/0021-prefer-compound-components-over-configuration-props.md) records a
  strong preference ("we much prefer the compound component pattern"), not a ban, and
  COMPOUND_COMPONENTS.mdx doesn't say where configuration props are fine. Nobody has audited existing
  components against the preference.
- **Reopen when:** a new component is proposed with an `items`-style or config-object API, or an audit
  is requested.

## What counts as a "list" for the collection rule, and when did it become mandatory?

- **Why it's open:** [0022](decisions/0022-build-lists-menus-tabs-and-grids-on-the-collection-system.md)
  rests on a `master` maintainer-guide rule, while the `support` docs only recommend the collection
  system. No source says who made it mandatory, when, or why hand-rolling is off limits. No component
  uses `useGridModel` yet, so the grid part is unproven. COMPOUND_COMPONENTS.mdx also names hooks
  (`CursorModel`, `useKeyboardCursor`, `useRovingFocus`) that don't exist, and nobody has said whether
  to fix the doc.
- **Reopen when:** the first grid component is built, or a component with list-like behavior is
  proposed outside the collection system.

## What does promotion to Preview and Main require?

- **Why it's open:** [0023](decisions/0023-tier-packages-as-main-preview-and-labs.md) records the tiers and
  that Preview isn't yet at "the high code standards" of Main. No doc defines those standards, says who
  approves a promotion, or says how long a component should stay in Preview. Why there are three tiers,
  and who chose that, isn't recorded either.
- **Reopen when:** a component is proposed for promotion, or a Preview or Labs component stalls.

## Which API conventions are enforced, and what did the project weigh?

- **Why it's open:** [0024](decisions/0024-api-conventions-no-default-exports-no-enums-neutral-prop-names.md)
  has no recorded reason for the default-export rule or the rule against repeating the component name.
  Nothing enforces any of the three conventions in ESLint. Two non-deprecated enums (`ErrorType` and
  `BreakpointKey`) remain, and the docs on `support` still allow `as const` enum-like objects where the
  `master` guide says only to use string unions.
- **Reopen when:** a lint rule is proposed, someone proposes a new enum or enum-like object, or an owner
  can supply the reasons.

## What does "/lib isn't available in production" mean, and why subpaths over the barrel?

- **Why it's open:** [0025](decisions/0025-import-from-public-subpaths-only.md) cites a lint message saying
  `/lib` isn't available in production, but `modules/react/package.json` includes `*/lib/*` in its
  published `files`. The `restricted-imports` pattern also doesn't match
  `@workday/canvas-kit-preview-react` or `@workday/canvas-kit-labs-react`, so `/lib` imports from those
  packages aren't flagged. Nobody has said whether that's intended. The reason for preferring subpath
  imports over the barrel isn't recorded.
- **Reopen when:** someone changes the lint rules or the package `files` list, or a consumer reports a
  deep import breaking.
