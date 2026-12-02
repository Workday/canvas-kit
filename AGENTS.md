# Agent Instructions

## Pull requests

- Target the branch the issue asks for (usually `support`, which forward-merges to every other branch).
- The PR title must be a conventional commit (`feat:`, `fix:`, `chore:`, ...). CI lints it.
- **The PR description must follow `.github/pull_request_template.md`.** Read that file and use its
  sections, in order. Never write a free-form body. CI (`verify-pull-request`) fails the PR without
  a `## Release Category` section.
  - `## Summary` with `Fixes: #<issue>` (bug/chore) or `Resolves: #<issue>` (feature).
  - `## Release Category` set to one of: Components, Infrastructure, Documentation, Dependencies,
    Codemods, Tokens.
  - Keep `### Release Note` and `### BREAKING CHANGES` only when they have content; otherwise remove them.
  - Fill in the Checklist, "For the Reviewer", "Where Should the Reviewer Start?" and "Testing Manually".
- Write the body to a file and pass it with `gh pr create --body-file`. If `gh pr edit` fails with a
  Projects (classic) GraphQL error, update the body with
  `gh api -X PATCH repos/Workday/canvas-kit/pulls/<n> -F body=@file`.
- End the body with: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
