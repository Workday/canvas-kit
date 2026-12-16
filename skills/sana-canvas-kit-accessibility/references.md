# Canvas Kit Accessibility Reference

> Guidance only — not automated validation or WCAG certification. Verify with keyboard + screen
> reader testing.

## MCP: `get-accessibility-guidelines`

Returns JSON summary + `docs://accessibility/{slug}` resource links. When available, also includes
`docs://examples/{component}` and `docs://examples/{component}/accessibility`.

### Scenarios

| Slug                        | Topic                                                                  |
| --------------------------- | ---------------------------------------------------------------------- |
| `overview`                  | Core concepts, naming, utilities                                       |
| `page-structure`            | Landmarks, headings, main content                                      |
| `tables`                    | Table patterns index — also returns every table pattern below + `forms` |
| `expandable-rows`           | Expandable table rows                                                  |
| `nested-rows`               | Nested table rows                                                      |
| `selectable-rows`           | Row selection                                                          |
| `draggable-rows`            | Reorderable (draggable) rows                                           |
| `filterable-column-headers` | Filterable column headers                                              |
| `sortable-column-headers`   | Sortable column headers                                                |
| `forms`                     | Form fields **inside tables** (use `component: form-field` for general forms) |
| `popups`                    | Focus, reading order, portals                                          |
| `aria-live`                 | Live region usage                                                      |
| `headers`                   | Page/app headers                                                       |
| `side-panel`                | Side panel navigation                                                  |
| `windows-high-contrast`     | WHCM / forced-colors                                                   |
| `color-contrast`            | Currently the same doc as `windows-high-contrast` — for contrast ratios use `get-canvas-kit-tokens` → `docs://tokens/color-contrast` |

### Components (MCP slug → typical scenarios)

| Component slug              | Auto-included scenarios        |
| --------------------------- | ------------------------------ |
| `form-field`, `text-input`, `text-area`, `checkbox`, `select`, `multi-select`, `radio`, `switch-(new)` | `forms`, `overview` |
| `menu`, `modal`, `dialog`, `popup`, `popper`, `tooltip` | `popups`, `overview`           |
| `table`                     | `tables` (all table patterns + `forms`), `overview` |
| `tabs`, `card`, `breadcrumbs`, `side-panel`, `expandable` | `page-structure`, `overview` |
| `banner`, `toast`, `pill`, `status-indicator`, `skeleton` | `aria-live`, `color-contrast`, `overview` |

Use the exact slug from the MCP tool enum (e.g. `buttons`, not `button`).

**Known gap:** `text-area`, `multi-select`, `switch-(new)`, and `tabs` are accepted by
`get-accessibility-guidelines` but currently return only scenario docs — no
`docs://examples/...` links. For those components' own docs, use `get-canvas-component` /
`fetch-component-documentation-example` with the catalog slugs `textarea`, `multiselect`, `switch`,
or `preview-tabs`.

### Example calls

```json
{"scenario": "popups"}
{"component": "modal"}
{"component": "select", "scenario": "forms"}
```

## Documentation map

**With the Canvas Kit MCP:** read the `docs://` resource. **Without it:** open the Canvas Kit
Storybook page with the listed title.

| MCP resource | Storybook title | Use when |
| ------------ | --------------- | -------- |
| `docs://accessibility/overview` | Guides/Accessibility/Overview | Naming, accessibility tree, `useUniqueId`, `AccessibleHide` |
| `docs://accessibility/page-structure` | Guides/Accessibility/Page Structure | Landmarks, heading hierarchy, reflow |
| `docs://accessibility/popups` | Guides/Accessibility/Inline Popups | Inline popups, portaled popups, `aria-owns`, initial/return focus |
| `docs://accessibility/aria-live` | Guides/Accessibility/ARIA Live Regions | `AriaLiveRegion` patterns, debouncing |
| `docs://accessibility/tables` | Guides/Accessibility/Table Patterns | Table accessibility patterns index |
| `docs://accessibility/expandable-rows` | Guides/Accessibility/Table Patterns/Expandable Rows | Expandable table rows |
| `docs://accessibility/filterable-column-headers` | Guides/Accessibility/Table Patterns/Filterable Column Headers | Filterable column headers |
| `docs://accessibility/nested-rows` | Guides/Accessibility/Table Patterns/Nested Rows | Nested table rows |
| `docs://accessibility/selectable-rows` | Guides/Accessibility/Table Patterns/Selectable Rows | Row selection |
| `docs://accessibility/draggable-rows` | Guides/Accessibility/Table Patterns/Draggable Rows | Reorderable rows |
| `docs://accessibility/sortable-column-headers` | Guides/Accessibility/Table Patterns/Sortable Column Headers | Sortable columns |
| `docs://accessibility/forms` | Guides/Accessibility/Table Patterns/With Form Fields | Tables containing form controls |
| `docs://accessibility/headers` | Guides/Accessibility/Examples/Page Header | Application header patterns |
| `docs://accessibility/side-panel` | Guides/Accessibility/Examples/Side Panel Navigation | Side panel a11y |
| `docs://accessibility/windows-high-contrast` | Guides/Accessibility/Windows High Contrast | WHCM testing |

## Popup component selection

| Component | Focus trap | Overlay | Typical use |
| --------- | ---------- | ------- | ----------- |
| `Modal`   | Yes        | Yes     | Blocking confirmation, forms in overlay; true modals |
| `Dialog`  | No (non-modal; use `Modal` if you need a trap) | No | Non-blocking dialog; `aria-owns` reading order |
| `Popup`   | No         | Optional | Popovers, lightweight panels; inline (`portal={false}`) or `aria-owns` patterns |
| `Menu`    | No         | No      | Action lists, dropdowns (`Menu.Item`); for selectable options use `Select`/`Combobox` |
| `Tooltip` | No         | No      | Supplementary description on focus/hover; target must be focusable |

## Keyboard quick reference (APG)

| Widget        | Required keys beyond Tab                          | Canvas Kit starting point          |
| ------------- | ------------------------------------------------- | ---------------------------------- |
| Button/link   | Enter, Space (button)                             | `PrimaryButton`, `Hyperlink`       |
| Menu          | ↑↓ navigate, Enter/Space activate, Escape close   | `Menu`                             |
| Listbox       | ↑↓, Home/End, typeahead, Enter select             | `Select`, `MultiSelect`            |
| Tabs          | ←→ or ↑↓ between tabs, Tab into panel             | `Tabs`                             |
| Modal         | Tab cycles inside (trap), Escape close            | `Modal`                            |
| Dialog        | Tab leaves naturally (non-modal), Escape close    | `Dialog`                           |
| Combobox      | ↓ open, typeahead, Enter select, Escape close     | `Combobox`                         |
| Radio group   | ↑↓ or ←→ within group                             | `RadioGroup` (Preview)             |
| Disclosure    | Enter/Space toggle                                | `Expandable`                       |
| Tooltip       | Escape (if open), focus/hover on target           | `Tooltip`                          |

## FormField checklist

- [ ] Visible label via `FormField.Label` (not placeholder alone), input via `FormField.Input as={...}`
- [ ] Hint wired when helper text exists (`FormField.Hint`)
- [ ] Error visible in `FormField.Hint` with `error="error"` on `FormField` (adds `aria-invalid` +
      `aria-describedby`)
- [ ] Required state via `isRequired` on `FormField` (not color alone)
- [ ] Radio/checkbox groups use `FormFieldGroup` (renders `role="group"`)

## Testing checklist

- [ ] Tab through entire flow; no keyboard traps except intentional modals
- [ ] Escape closes dismissible overlays
- [ ] Screen reader announces control names and states
- [ ] Focus returns to trigger after popup close
- [ ] `cy.checkA11y()` on Cypress component specs (axe baseline)
- [ ] Manual test at 1280px @ 400% zoom for reflow (WCAG 1.4.10; no critical clipping)

## Related skills

- Custom components / elemProps hooks: `/sana-canvas-kit-builder`
- `aria-disabled` vs `disabled`, Preview tiers: `/sana-canvas-kit-component-selection`
- Focus ring styling in stencils: `/sana-canvas-kit-styling`
