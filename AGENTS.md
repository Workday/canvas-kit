# AGENTS.md — Canvas Kit

Canvas Kit is Workday's published design-system library. Every exported symbol, prop default and
shared config file is public surface for downstream apps, so state the impact of a change and ask
when unsure rather than guessing.

## The cortex

For planning or "why" questions, start at `cortex/README.md` and open only the files it points to;
don't grep the repo first. At the end of a session, update `cortex/now.md` if the focus moved, add a
line to the milestone's log in `cortex/milestones/` if there is one, and record any decision you
made in `cortex/decisions/` as `status: proposed` (`npx repo-cortex@0.2 decision "<title>"`). Run
`yarn cortex:check` after editing the cortex (in a fork,
fetch the remote that points at `Workday/canvas-kit` and add `--main-ref <remote>/master`).

In Canvas Kit the cortex records why the branches, styling and component architecture are built the
way they are; see [cortex/README.md](./cortex/README.md).

## Pick the target branch first

Three majors live in four long-lived branches. Changes forward-merge one way only: `support` →
`master` → `prerelease/minor` → `prerelease/major`.

| Branch             | Version        | What's allowed there                                                                                                                |
| ------------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `support`          | previous major | Patches only. Bug fixes target here and forward-merge automatically.                                                                |
| `master`           | current major  | Patches and small updates. Visual changes that follow new tokens (e.g. the v16 Sana update) can land here **without** an API break. |
| `prerelease/minor` | current major  | New, non-breaking features (`feat:`)                                                                                                |
| `prerelease/major` | next major     | Features, patches **and** breaking API changes                                                                                      |

- The `verify-pull-request` check fails a `feat:` PR against `support` or `master`, and any PR with
  a `BREAKING CHANGES` section whose base is not `prerelease/major`.
- Breaking means a removed or renamed export, a removed prop, a changed default or changed behavior.
  If you are not on `prerelease/major` and a change looks breaking, say so and ask.
- If the right base is unclear, ask. `master` is not breaking-change-free for visuals, and it is not
  safe for API changes.

## Before you touch config

Leave `tsconfig*.json`, `styling.config.ts`, `vite.config.ts`, `vitest.config.ts`,
`babel.config.js`, `eslint.config.js` and `.github/workflows/` unchanged unless the task calls for
it. They are shared by every package and shape what gets published. When a change is needed:

1. Name the file and setting, why it must change, and what it affects (build output, type-checking,
   consumers, CI).
2. Make the smallest targeted edit, never a broad rewrite or a "while I'm here" change.
3. State the blast radius before editing, e.g. "this changes `target` for every published package".

## Keep agent artifacts out of commits

Stage only source and docs. Local session files (plans, debug sessions, `.claude/`,
`.cursor/plans/`, `.superpowers/`) are gitignored. Only `.cursor/commands/`, `.cursor/skills/`,
`.claude/commands/` and `.claude/skills/` are shared.

## Before you finish

Run these from the repo root after `nvm use`, in order:

1. `yarn lint`
2. `yarn depcheck` (CI runs it; easy to forget)
3. `yarn typecheck`
4. `yarn test` for the full suite, or `yarn test <path>` for the packages you touched
5. `yarn cypress:run` when you changed interactive or component behavior

Done when each exits 0. Known flake: `utils/spec/publish-packages.spec.ts` can hit the 5s timeout in
a full `yarn test` run; rerun that file alone (`yarn test utils/spec/publish-packages.spec.ts`)
before treating it as a failure. The husky pre-commit hook is usually not installed, so lint does
not run on commit.

## Pull requests

- Fill out [the PR template](.github/PULL_REQUEST_TEMPLATE.md). `## Summary` (with a `Fixes:` or
  `Resolves:` link) and `## Release Category` are required by `verify-pull-request`.
- The title becomes the squashed commit: `type(scope): Subject`, kebab-case scope, subject starting
  with a capital letter.
- Add the `ai author` label when an agent wrote most of the PR. `ready for review` is optional and
  does not trigger CodeRabbit.

## Reviewing a branch or pull request

When asked to review a branch, PR or diff of this repo, or on `/pr-review`, read and follow
[`.cursor/commands/pr-review.md`](.cursor/commands/pr-review.md) first. It runs, report-only:

1. **Code review** of the diff against [CODING_STANDARDS.md](./CODING_STANDARDS.md) and
   [STYLE.md](./STYLE.md).
2. **Accessibility review** with
   [`skills/sana-canvas-a11y-pr-review`](skills/sana-canvas-a11y-pr-review/SKILL.md).
3. **CodeRabbit**: fetch `coderabbitai[bot]` comments and verify each against the code, then present
   planned fixes and replies. Apply fixes and reply only after the user approves. If no review
   exists and the base is `master` or in [`.coderabbit.yaml`](./.coderabbit.yaml)
   `reviews.auto_review.base_branches`, request `@coderabbitai review` and stop.

Use the maintainer skills for `modules/**` library source; the consumer skill
[`sana-canvas-kit-review`](skills/sana-canvas-kit-review/SKILL.md) is for apps that use Canvas Kit.

## Read more

- Before writing or reviewing code: [CODING_STANDARDS.md](./CODING_STANDARDS.md) (public API,
  components, accessibility, tests, docs, `modules/mcp` catalogs).
- Before writing or changing styles or tokens: [STYLE.md](./STYLE.md).
- Before opening a PR or naming a branch:
  [CONTRIBUTING.mdx § Git Guidelines](modules/docs/mdx/CONTRIBUTING.mdx#git-guidelines).
- Before writing tests: [TESTING.mdx](modules/docs/mdx/TESTING.mdx).
- Before deprecating or removing anything:
  [MAINTAINING.mdx § Deprecations](modules/docs/mdx/MAINTAINING.mdx#deprecations) and the current
  `modules/docs/mdx/*-UPGRADE-GUIDE.mdx`.
- Before adding a component to this repo:
  [`sana-canvas-kit-contribute-component`](skills/sana-canvas-kit-contribute-component/SKILL.md).
- Before adding or changing a consumer skill: [`skills/README.md`](./skills/README.md), and update
  [`agent-skills/Overview.mdx`](modules/docs/mdx/agent-skills/Overview.mdx) in the same PR.
- Before running an agent-led milestone: `/run-milestone <milestone name>`, defined in
  [`run-milestone.md`](.cursor/commands/run-milestone.md).
- Before making claims about Canvas Kit's accessibility or WCAG conformance:
  [`.github/ACCESSIBILITY.md`](.github/ACCESSIBILITY.md). Don't state conformance beyond it.
- Before filing an issue: the [`create-issue`](.claude/skills/create-issue/SKILL.md) skill.
- Before resolving a forward-merge conflict:
  [`resolve-forward-merge`](.cursor/skills/resolve-forward-merge/SKILL.md).
