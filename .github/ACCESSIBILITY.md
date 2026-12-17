# Accessibility

Canvas Kit is Workday's design system. We build its components, tokens and styling utilities to help
the products that use them meet accessibility standards.

## Our approach

- **Target:** Components are designed to support [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level A
  and AA success criteria.
- **Native first:** We use native HTML elements and add only the ARIA that the matching
  [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern requires.
- **Keyboard and focus:** Components are designed so every interaction is operable by keyboard.
  Popups are designed to manage focus and return it when they close.
- **Visual adaptation:** Components are designed to support 400% zoom reflow, forced-colors (Windows
  High Contrast) mode and `prefers-reduced-motion`. Color roles are built from token pairings meant
  to meet WCAG 2.2 AA contrast.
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

We have not published a formal conformance report for Canvas Kit.

Known limitations are tracked as
[open issues labeled `accessibility`](https://github.com/Workday/canvas-kit/issues?q=is%3Aissue+is%3Aopen+label%3Aaccessibility)
in this repository.

## Report an accessibility barrier

If a Canvas Kit component or the documentation site is hard or impossible to use with assistive
technology, [open a bug report](https://github.com/Workday/canvas-kit/issues/new?template=bug.md).
Include the component, version, browser, operating system and assistive technology (for example,
VoiceOver with Safari), and what you expected to happen.

## Contributing accessible changes

Contributors should read the Accessibility section of
[CODING_STANDARDS.md](../CODING_STANDARDS.md#accessibility) and the
[contributing guide](../CONTRIBUTING.md).
