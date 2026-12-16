---
summary: Ship components in three tiers, Main, Preview and Labs, that differ in review level and in how freely they may break, with components promoted from Labs to Preview to Main.
status: proposed
decided-by: unknown
date: 2026-12-09
updated: 2026-12-09
links: ["../README.md", "https://github.com/Workday/canvas-kit/issues/4278"]
---

# 0023: Tier packages as Main, Preview and Labs

**Dates:** `date:` above is 2026-12-09, the day this decision was discovered and written down from existing docs (issue #4278). It is not the day the project made the decision, which is not recorded. `decided-by` is `unknown` because no source names who chose; the owner needs to confirm it before this is accepted.

**Decision:** Canvas Kit components ship in three tiers, in separate npm packages:

| Tier | Package | Reviewed | May break |
| --- | --- | --- | --- |
| Main | `@workday/canvas-kit-react` | Full design and a11y review, and held to the high code standard | Only in a major version, announced in advance with migration strategies |
| Preview ("beta") | `@workday/canvas-kit-preview-react` | Full design and a11y review, but may not meet Main's code standard | Possible at any time without a major version, with advance notice and migration strategies |
| Labs ("alpha") | `@workday/canvas-kit-labs-react` | No full design or a11y review | At any time without a major version, and not guaranteed the same communication |

A component is promoted from Labs to Preview, and from Preview to Main. Promotion means a move to a
tier with a stronger stability promise.

**Evidence that this is the rule:** All of it is on `support`.
[PACKAGES.mdx](../../modules/docs/mdx/PACKAGES.mdx) defines the three tiers.
[CONTRIBUTING.mdx](../../modules/docs/mdx/CONTRIBUTING.mdx) ("Canvas Kit Labs & Preview") and the
[Preview](../../modules/preview-react/README.md) and [Labs](../../modules/labs-react/README.md)
READMEs repeat it, with the same alpha and beta labels. The package split exists in the repo
(`modules/react`, `modules/preview-react`, `modules/labs-react`).

**What promotion means, as documented:**

- Labs components "are promoted to Preview before being promoted into" Main (Labs README). Preview
  components "were originally in Labs and have been promoted" (Preview README).
- When a Preview component has the same name as one in Main, Preview "serves as a staging ground for an
  improved version of the component with a different API", and "the component in Main will eventually
  be replaced with the one in Preview" (PACKAGES.mdx). The Main version is deprecated in favor of the
  Preview one; [MAINTAINING.mdx](../../modules/docs/mdx/MAINTAINING.mdx) shows the `@deprecated` wording,
  using `StatusIndicator` as the example.
- The stated goal is to "eventually promote code from Preview to Main", which is a goal and not a
  commitment about timing or which components.

**Why:** Partly recorded.

- Labs exists so a component can be available "ASAP" while its API, functionality and accessibility are
  still changing. Introducing it normally "could result in many breaking changes to our codebase", so
  it is incubated somewhere those changes are allowed (CONTRIBUTING.mdx).
- Preview and Labs let that work proceed "unconstrained by our design system's semantic versioning":
  breaking changes there "will not trigger a major version bump across our other modules" (Preview and
  Labs READMEs).
- Preview exists as a place for components that are approved for use but not yet at Main's code standard
  (PACKAGES.mdx, Preview README).

Not recorded: why three tiers rather than two, or rather than versioning individual components; who
decided it. Git history shows Preview was added in commit `6dea1606a2` ("Add Canvas Kit Preview and
focus the purpose of CK Labs", 2021-05-27), which has no message body and so gives no reason.

**Weighed:** Not recorded.

**Consequences:** Choose the tier by review status and stability promise, not by how finished the code
feels. A breaking change in Preview or Labs doesn't need a major version, and a breaking change in
Main does. Because Preview and Labs ship under the same fixed version number as Main (`lerna.json`),
the version number alone doesn't tell a consumer which tier is stable. The criteria for promotion
(who approves, what "the high code standards" are) aren't written down on `support` (see
[open questions](../open-questions.md)).
