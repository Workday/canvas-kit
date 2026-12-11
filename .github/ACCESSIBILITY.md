# Accessibility

<!-- DRAFT: items marked TODO need a decision from the Canvas Kit team and Workday's accessibility
and legal reviewers before this is merged. Remove this comment when they are resolved. -->

Canvas Kit is Workday's design system. We build its components, tokens and styling utilities to help
the products that use them meet accessibility standards.

## Our approach

- **Target:** Components are designed to support [WCAG 2.1 Level AA](https://www.w3.org/TR/WCAG21/).
  <!-- TODO: confirm 2.1 vs 2.2. Repo docs
  reference both. -->
- **Native first:** We use native HTML elements and add only the ARIA that the matching
  [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern requires.
- **Keyboard and focus:** Every interaction is operable by keyboard. Popups manage focus and return
  it when they close.
- **Visual adaptation:** Components support 400% zoom reflow, forced-colors (Windows High Contrast)
  mode and `prefers-reduced-motion`. Color roles are built from token pairings meant to meet WCAG AA
  contrast.
- **Automated testing:** Component examples are checked with axe in Cypress. Automated checks catch
  only part of the problem, so pull requests that change components also get an accessibility
  review.

## Your responsibility as a consumer

Canvas Kit provides building blocks, not finished products. Whether an application is accessible
depends on how its teams compose and configure those blocks. For example, you must give controls
meaningful labels, keep heading structure and page landmarks logical, and manage focus when you
change views.

Guidance is in the Canvas Kit documentation under **Accessibility**:

- [Canvas Kit documentation](https://workday.github.io/canvas-kit/)
- [Accessibility overview](../modules/docs/mdx/accessibility/AccessibilityOverview.mdx)
- Each component's documentation page includes an Accessibility section.

## Conformance and known limitations

<!-- TODO: GitHub's guidance says a conformance claim needs an evaluation naming scope, date, method
and evaluator. Until one exists, keep the wording below as "designed to support", not "conforms
to". -->

We have not published a formal conformance report for Canvas Kit. <!-- TODO: link one if it exists.
-->

Known limitations are tracked as
[issues labeled `bug`](https://github.com/Workday/canvas-kit/labels/bug) in this repository.

<!-- TODO: consider a dedicated `accessibility` label and link it here. -->

## Report an accessibility barrier

If a Canvas Kit component or the documentation site is hard or impossible to use with assistive
technology, tell us.

- **Open an issue:** [Bug report](https://github.com/Workday/canvas-kit/issues/new?template=bug.md).
  Include the component, version, browser, operating system and assistive technology (for example,
  VoiceOver with Safari), and what you expected to happen.
- **Workday teams:** <!-- TODO: add the internal accessibility intake channel. -->
- **Private contact:** <!-- TODO: add an email or form for reports that should not be public. -->

<!-- TODO: state a response-time expectation only if a team will own and honor it. -->

## Contributing accessible changes

Contributors should read the Accessibility section of
[CODING_STANDARDS.md](../CODING_STANDARDS.md#accessibility) and the
[contributing guide](../CONTRIBUTING.md).
