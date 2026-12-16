---
name: sana-canvas-kit-accessibility
description: >-
  Build accessible UI with Canvas Kit. Use when adding ARIA, labels, keyboard support, focus
  management, popups/portals, live regions, forms accessibility, or reviewing a11y. Prefer semantic
  HTML over hand-added ARIA. For custom component factories see /sana-canvas-kit-builder; for deprecated
  props like isDisabled vs aria-disabled see /sana-canvas-kit-component-selection.
metadata:
  audience: consumer
  depends-on: sana-canvas-kit-component-selection sana-canvas-kit-tokens
  canvas-kit-version: '16'
  canvas-tokens-web-version: '4.4'
---

# Canvas Kit Accessibility

Accessibility is not a follow-up pass — implement it while you build, not only when writing tests.

**Guiding principle:** [No ARIA is better than Bad ARIA](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/).
Prefer semantic HTML and native keyboard behavior. Only add ARIA that a pattern actually requires.

Building custom components → `/sana-canvas-kit-builder`. Deprecated a11y-related props (`isDisabled` on
`Menu.Item`, etc.) → `/sana-canvas-kit-component-selection`.

## When to apply

- Adding or reviewing interactive UI (buttons, links, inputs, menus, dialogs, tabs)
- Choosing Modal vs Popup vs Menu vs Dialog
- Wiring labels, errors, hints, or live announcements
- Focus on open/close, keyboard traps, Escape dismissal
- User asks for accessible, screen-reader-friendly, or keyboard-navigable UI

For deeper docs: **With the Canvas Kit MCP:** call `get-accessibility-guidelines` (see
[MCP lookup](#mcp-lookup)). **Without it:** read the "Guides/Accessibility" pages and the component's
Accessibility section in Canvas Kit Storybook. Scenario/component slug tables, keyboard and popup
reference tables: [references.md](references.md).

## Core rules

1. **Semantic HTML first** — `<button>`, `<a href>`, `<input>`, `<label>` before `role` on a `<div>`.
2. **Every interactive element needs an accessible name** — see [Naming](#accessible-names).
3. **Keyboard before mouse-only** — Tab/Shift+Tab at minimum; APG patterns often need arrow keys,
   Escape, Enter/Space.
4. **Visible focus by default** — use `:focus-visible` so keyboard users get a focus ring while
   pointer clicks rely on browser heuristics. Never remove focus outlines unconditionally (see
   [Focus](#focus-indicators)).
5. **Follow APG exactly** — if you add ARIA, match the
   [WAI-ARIA APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) for that widget. Don't invent
   role/state combinations.
6. **When in doubt, ask** — bad ARIA is worse than none.

Automated checks (`cy.checkA11y()`, axe) catch a fraction of real issues. They don't verify that
labels make sense, keyboard flow is logical, or focus lands somewhere sensible after an action.

## Accessible names

Priority order (highest first):

1. `aria-labelledby` — reference to an existing visible element's `id`
2. `aria-label` — string when no visible label exists
3. Visible text / native `<label htmlFor={id}>` on the control

That list is name-computation precedence (which attribute wins when several are present).
Authoring preference: a visible `<label>` / `FormField.Label` first; `aria-labelledby` to reuse other
visible text; `aria-label` only when no visible text exists.

**Do not** use `title` or `placeholder` as the only label — screen readers treat them inconsistently.

```tsx
import {FormField} from '@workday/canvas-kit-react/form-field';
import {TextInput} from '@workday/canvas-kit-react/text-input';
import {Heading} from '@workday/canvas-kit-react/text';
import {Switch} from '@workday/canvas-kit-preview-react/switch';

// ✅ Native label — FormField.Input wires the label's htmlFor to the input id
<FormField>
  <FormField.Label>Email</FormField.Label>
  <FormField.Input as={TextInput} />
</FormField>

// ✅ aria-labelledby when label is separate
<Heading id={headingId}>Notifications</Heading>
<Switch aria-labelledby={headingId} />

// ❌ placeholder as sole label
<TextInput placeholder="Email" />
```

Descriptions (helper text, errors) use `aria-describedby`. `FormField` adds `aria-invalid` and
`aria-describedby` (pointing at `FormField.Hint`) when `error="error"`; set them manually only on
custom inputs.

Use `useUniqueId()` from `@workday/canvas-kit-react/common` when wiring `id` / `aria-labelledby` /
`aria-controls` across compound subcomponents.

## Roles and native elements

| Need              | Prefer                         | Not                          |
| ----------------- | ------------------------------ | ---------------------------- |
| Click action      | `<button type="button">`       | `<div onClick>`              |
| Navigation        | `<a href="...">`               | `<span onClick>`             |
| Text input        | `<input>` / Canvas `TextInput` | `contentEditable` div        |
| Toggle            | `Checkbox` / `Switch`          | custom div + `role="checkbox"` |
| Expand/collapse   | `Expandable`                   | hand-rolled `aria-expanded` on div |

Reach for Canvas Kit components that already implement APG behavior (`Menu`, `Modal`, `Tabs`,
`Select`, `FormField`) before rebuilding patterns.

## Keyboard navigation

Tab/Shift+Tab alone is **not** enough for composite widgets (menus, listboxes, tabs, radio groups,
comboboxes) — check the APG for the pattern you're implementing. Per-widget keys and the Canvas Kit
component to start from: [references.md § Keyboard quick reference](references.md#keyboard-quick-reference-apg).

Deprecated: `isDisabled` on `Menu.Item` — use `aria-disabled` (native `disabled` also removes the item
from keyboard discovery). See `/sana-canvas-kit-component-selection`.

## Focus indicators

Required by default. Canvas Kit uses **`:focus-visible`** — browser heuristics decide when focus
styles apply (keyboard navigation shows the ring; most pointer clicks do not). `InputProvider` was
removed in v14, so `data-whatinput` is no longer set — don't rely on it. `hideMouseFocus` /
`mouseFocusBehavior` are deprecated.

When extending stencils or adding custom focus styles:

```tsx
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

const customButtonStyles = createStyles({
  '&:focus-visible, &.focus': {
    outline: `2px solid ${system.color.brand.focus.primary}`,
    outlineOffset: '2px',
  },
});
```

- **`:focus-visible`** — real keyboard/focus navigation
- **`&.focus`** — static state twin for visual testing (Chromatic `StaticStates`); pair with
  `:focus-visible` the way Canvas Kit components do

Do not remove focus outlines globally (`outline: none` on `:focus` without a `:focus-visible`
replacement). Canvas Kit components already follow this pattern — preserve it when extending
stencils. `hideMouseFocus` / `mouseFocusBehavior` are deprecated — use `:focus-visible` instead.

## Popups, portals, and focus

Popups add reading-order and focus problems. Pick the right primitive — `Modal` (blocking, focus
trap), `Dialog` (non-modal, never a trap), `Popup` (lightweight popover), `Menu` (action list),
`Tooltip` (supplementary text). Comparison table (trap, overlay, typical use):
[references.md § Popup component selection](references.md#popup-component-selection).

**Reading order ≠ focus order.** Moving focus into a popup helps announcements but does not fix DOM
order when content is portaled to `document.body`.

Patterns:

- **Inline / no portal** — `portal={false}` on `Popup.Popper`; DOM order matches reading order
- **Portaled + `aria-owns`** — `Dialog` pattern; support varies; tab order still follows real DOM
- **Initial focus** — `useInitialFocus` so screen readers announce new content on open
- **Return focus** — `useReturnFocus` to the trigger on close

`useInitialFocus` and `useReturnFocus` are exported from `@workday/canvas-kit-react/popup`.

Theme: portaled popups inherit CSS variables from `<html>`. Set `data-theme="sana-canvas"` on
`<html>` or use `CanvasProvider` theme forwarding — see the v16 upgrade guide.

**With the Canvas Kit MCP:** read `docs://accessibility/popups` before writing custom dismissal
logic, and `get-canvas-kit-upgrade-guides` → `docs://upgrade-guides/16.0-UPGRADE-GUIDE` for theme
forwarding. **Without it:** read the Canvas Kit Storybook page "Guides/Accessibility/Inline Popups" and
the Canvas Kit v16 upgrade guide.

## Forms

Use `FormField` compound API for labels, hints, and errors:

```tsx
<FormField error={hasError ? 'error' : undefined} isRequired>
  <FormField.Label>Password</FormField.Label>
  <FormField.Input as={TextInput} type="password" />
  <FormField.Hint>{hasError ? 'Password is required' : 'At least 12 characters'}</FormField.Hint>
</FormField>
```

There is no `FormField.Error` — error text goes in `FormField.Hint`, and `error="error"` on
`FormField` adds `aria-invalid` to the input and links the hint via `aria-describedby`.

- Always pair the error state with visible error text in `FormField.Hint`
- Group related radios/checkboxes with `FormFieldGroup` (`FormFieldGroup.Label`, `.List`, `.Input`);
  it renders `role="group"` for you
- Don't rely on color alone for error/caution — use text and icons
- Checked-state contrast: custom `brand.success` themes must maintain 3:1 against white checkmarks
  (v16 Checkbox/Radio/Switch)
- **Which color pair to use** for error/warning/success text and surfaces → `/sana-canvas-kit-tokens`
  (accessible color pairings section). This skill covers *that* color can't be the only signal;
  `/sana-canvas-kit-tokens` covers *which* token pair guarantees contrast.

**With the Canvas Kit MCP:** `get-accessibility-guidelines` with `{"component": "form-field"}` (or
the specific input slug) and read the `docs://examples/form-field/accessibility` link for label, hint,
and error rules. Note `{"scenario": "forms"}` returns the *table with form fields* pattern, not
general form guidance. **Without it:** read the Accessibility section of the Canvas Kit FormField
docs in Storybook.

## Live regions

Use `AriaLiveRegion` from `@workday/canvas-kit-react/common` for dynamic status text — not for
interactive content.

```tsx
import {AriaLiveRegion} from '@workday/canvas-kit-react/common';

<AriaLiveRegion>3 results found</AriaLiveRegion>
```

Rules:

- **Plain text only** — no links, buttons, or images inside live regions
- **Polite** by default — `assertive` only when interruption is truly required
- **Announce once** — users cannot replay; debounce noisy updates (e.g. character counts)
- **Don't overuse** — frequent announcements are disruptive

Hide visual-only live text with `AccessibleHide` or `as={AccessibleHide}`.

Before inventing announcement logic: **With the Canvas Kit MCP:** read `docs://accessibility/aria-live`.
**Without it:** read the Storybook page "Guides/Accessibility/ARIA Live Regions".

## Tables

- Use `Table` / `BaseTable` with proper header cells (`scope` where needed)
- Name tables via `<caption>`, `aria-label`, or `aria-labelledby` (e.g. heading + `useUniqueId`)
- For filterable/sortable/expandable/selectable/draggable rows: **With the Canvas Kit MCP:**
  `get-accessibility-guidelines` with `{"scenario": "tables"}` or `{"component": "table"}` (returns
  every table pattern). **Without it:** read the Storybook pages under
  "Guides/Accessibility/Table Patterns".

## Page structure

- One logical `<main>` per view; use `Heading` levels in order (don't skip levels for styling)
- Landmarks: `header`, `nav`, `main`, complementary regions — `docs://accessibility/page-structure`
  (Storybook: "Guides/Accessibility/Page Structure")
- Reflow (WCAG 1.4.10): content must work at 320 CSS px wide without horizontal scrolling — e.g.
  1280px at 400% zoom

## Windows High Contrast

Canvas Kit components include `forced-colors` / high-contrast fallbacks where gradients or shadows
would disappear. Don't remove borders that exist for WHCM visibility (e.g. `Skeleton` placeholders).

See `docs://accessibility/windows-high-contrast` (Storybook: "Guides/Accessibility/Windows High
Contrast").

## Workflow

```
- [ ] Can this be native HTML or an existing Canvas Kit component?
- [ ] Every interactive control has an accessible name (not placeholder/title alone)
- [ ] Keyboard: Tab + pattern-specific keys (arrows, Escape, Enter/Space)
- [ ] Focus visible via `:focus-visible` (not `data-whatinput` or unconditional `outline: none`)
- [ ] Popup: right primitive (Modal vs Menu vs Popup); initial + return focus
- [ ] Dynamic status: AriaLiveRegion (plain text, debounced) — not alert() or title
- [ ] No speculative ARIA — matches APG or remove it
- [ ] Component/scenario docs: MCP get-accessibility-guidelines, or the component's Storybook a11y section
- [ ] cy.checkA11y() on Cypress examples (does not replace manual keyboard testing)
```

## MCP lookup

`get-accessibility-guidelines` returns guidance links — it does **not** scan code or certify WCAG.

At least one of `component` or `scenario` is required:

```json
{"component": "form-field"}
{"component": "menu"}
{"scenario": "popups"}
```

Also returns `docs://examples/{component}` and `docs://examples/{component}/accessibility` when
available. Prefer component accessibility sections for implementation-specific rules.

Common scenarios: `overview`, `popups`, `tables`, `aria-live`, `page-structure`, `headers`,
`side-panel`, `windows-high-contrast`. Two scenarios don't return what their names suggest:

- `forms` returns the *table with form fields* pattern — for general form guidance use
  `{"component": "form-field"}`
- `color-contrast` currently returns the same Windows High Contrast doc as `windows-high-contrast` —
  for contrast ratios use `get-canvas-kit-tokens` → `docs://tokens/color-contrast`

Full slug lists and known gaps: [references.md](references.md).

## Anti-patterns

- ❌ `role="button"` on `<div>` when `<button>` works
- ❌ `aria-label` duplicating visible text (redundant noise)
- ❌ `placeholder` as the only input label
- ❌ `title` as accessible name
- ❌ `tabIndex={0}` on non-interactive elements to "make it focusable"
- ❌ `outline: none` on `:focus` without a `:focus-visible` replacement
- ❌ `data-whatinput` / `hideMouseFocus` for focus suppression (removed / deprecated — use `:focus-visible`)
- ❌ Nested interactive controls (`<button>` wrapping `TertiaryButton`)
- ❌ `alert()` or unbounded `assertive` live regions for routine updates
- ❌ Hand-rolled menu/dialog when `Menu`/`Modal`/`Dialog` fits
- ❌ `isDisabled` (deprecated) or native `disabled` on `Menu.Item` (use `aria-disabled`)
- ❌ Inventing ARIA roles/states not in APG

## Decision guide

```
Need a label?                    → visible <label> / FormField.Label > aria-labelledby > aria-label
Building a popup?                → Modal (trap) vs Dialog vs Popup vs Menu — see references.md
Selectable list of options?      → Select / MultiSelect / Combobox (they compose Menu.Option correctly)
Status after filter/search?      → AriaLiveRegion (polite, debounced)
Custom expand/collapse?          → Expandable, or build with factories (/sana-canvas-kit-builder)
Extending focus styles?          → `:focus-visible` (+ `&.focus` for static states)
Which component a11y rules?      → MCP get-accessibility-guidelines + docs://examples/{slug}/accessibility
Deprecated a11y props?           → /sana-canvas-kit-component-selection
Which color pairing is accessible? → /sana-canvas-kit-tokens (color-contrast section)
Choosing between two components? → /sana-canvas-kit-design-principles
```

## Additional resources

- Overview: `docs://accessibility/overview` (Storybook: "Guides/Accessibility/Overview")
- Scenario index: [references.md](references.md)
- Cypress: mount your component examples + `cy.checkA11y()` (cypress-axe) per spec
- React Testing Library accessibility queries:
  [DOM Testing Library — Accessibility](https://testing-library.com/docs/dom-testing-library/api-accessibility/)
- Unit-test axe integration: [jest-axe](https://github.com/nickcolley/jest-axe),
  [vitest-axe](https://github.com/chaance/vitest-axe)
