---
name: create-issue
description:
  Draft and file an issue in Workday/canvas-kit and add it to the Canvas Kit project board. Use when
  the user asks to create, file or log an issue, bug, feature, chore, epic, spike or suggestion.
---

# create-issue

Host: `github.com` Repo: `Workday/canvas-kit` Board: project `4` (owner `Workday`, "Canvas Kit")

Preflight: `gh auth status --hostname github.com` shows the `repo` and `project` scopes (fix with
`gh auth refresh --hostname github.com --scopes repo,project`), and `gh --version` is 2.31 or newer,
which added `gh project`.

1. Pick the type and draft the title and body from the matching template in
   `.github/ISSUE_TEMPLATE/`:

   | Type       | Template        | Label         |
   | ---------- | --------------- | ------------- |
   | Bug        | `bug.md`        | `bug`         |
   | Feature    | `feature.md`    | `enhancement` |
   | Chore      | `chore.md`      | `chore`       |
   | Epic       | `epic.md`       | `epic`        |
   | Spike      | `spike.md`      | `spike`       |
   | Suggestion | `suggestion.md` | `enhancement` |

   Add `accessibility`, `documentation`, `infra`, `breaking-change`, `needs-design` or `needs-a11y`
   when they apply. Titles follow recent issues: a type prefix (`bug:`, `feat:`, `spike:`, `docs:`,
   `chore:`, `feat!:` for breaking) and a capitalized subject.

2. Show the draft and wait for approval. Do not post before approval.
3. Write the approved body to a temp file and run:

```bash
bash .claude/skills/create-issue/create-issue.sh \
  --host github.com --repo Workday/canvas-kit \
  --project 4 --project-owner Workday \
  --title "<title>" --body-file <file> \
  --label "<label>" \
  --field "Status=🆕 New"
```

Field defaults by type: every type starts at `Status=🆕 New`. Set `Priority` (`🌋 Urgent`,
`🏔 High`, `🏕 Medium`, `🏝 Low`) only when the user gives one. The `project-automations.yml`
workflow also moves new issues to `🆕 New`.

4. Return the issue URL.
