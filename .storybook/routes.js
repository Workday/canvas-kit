// List of routes The key is the Canvas Site URL The value is the first Storybook example ID. This
// prevents odd scrolling. This file is used by the `vite-plugin-redirect-mdx-to-github` loader
// and will rewrite the URL to point to the correct URL for the story. The Storybook key will be
// rewritten to something like `?path=/docs/${id}`
const routes = {
  // Assets
  '/assets/accent-icons/': 'assets-icons--docs#accent-icon-list',
  '/assets/applet-icons/': 'assets-icons--docs#applet-icon-list',
  '/assets/system-icons/': 'assets-icons--docs#system-icon-list',
  // Components
  '/components/buttons/action-bar/': 'components-buttons-action-bar--docs',
  '/components/buttons/button/': 'components-buttons--docs',
  '/components/buttons/hyperlink/': 'components-hyperlink--docs',
  '/components/buttons/segmented-control/': 'components-buttons-segmented-control--docs',
  '/components/buttons/toolbar/': 'components-buttons-toolbar--docs',
  '/components/containers/card/': 'components-containers-card--docs',
  '/components/containers/expandable/': 'components-containers-expandable--docs',
  '/components/containers/side-panel/': 'preview-side-panel--docs',
  '/components/containers/table/': 'components-containers-table--docs',
  '/components/containers/tabs/': 'components-containers-tabs--docs',
  '/components/indicators/banner/': 'components-indicators-banner--docs',
  '/components/indicators/loading-dots/': 'components-indicators-loading-dots--docs',
  '/components/indicators/pill/': 'components-indicators-pill--docs',
  '/components/indicators/skeleton/': 'components-indicators-skeleton--docs',
  '/components/indicators/status-indicator/': 'preview-status-indicator--docs',
  '/components/inputs/checkbox/': 'components-inputs-checkbox--docs',
  '/components/inputs/color-input/': 'components-inputs-color-picker-color-input--docs',
  '/components/inputs/form-field/': 'components-inputs-form-field--docs',
  '/components/inputs/radio/': 'preview-inputs-radio--docs',
  '/preview/inputs/radio/': 'preview-inputs-radio--docs',
  '/components/inputs/select/': 'components-inputs-select--docs',
  '/components/inputs/switch/': 'preview-inputs-switch-new--docs',
  '/components/inputs/text-area/': 'components-inputs-textarea--docs',
  '/components/inputs/text-input/': 'components-inputs-text-input--docs',
  '/components/layout/box/': 'components-layout-box--docs',
  '/components/layout/flex/': 'components-layout-flex--docs',
  '/components/layout/grid/': 'components-layout-grid--docs',
  '/components/navigation/breadcrumbs/': 'components-navigation-breadcrumbs--docs',
  '/components/navigation/pagination/': 'components-navigation-pagination--docs',
  '/components/popups/dialog/': 'components-popups-dialog--docs',
  '/components/popups/menu/': 'components-popups-menu--docs',
  '/components/popups/modal/': 'components-popups-modal--docs',
  '/components/popups/popup/': 'components-popups-popup--docs',
  '/components/popups/toast/': 'components-popups-toast--docs',
  '/components/popups/tooltip/': 'components-popups-tooltip--docs',
  '/components/text/body-text/': 'components-text-body-text--docs',
  '/components/text/heading/': 'components-text-heading--docs',
  '/components/text/label-text/': 'components-text-label-text--docs',
  '/components/text/subtext/': 'components-text-subtext--docs',
  '/components/text/text/': 'components-text-text--docs',
  '/components/text/title/': 'components-text-title--docs',
  // Get Started
  '/guides/accessibility/overview/': 'guides-accessibility-overview--docs',
  '/get-started/for-developers/theming/overview/': 'features-theming-overview--docs',
  '/get-started/for-contributors/code/': 'guides-contributing--docs',
  '/get-started/for-developers/guides/combobox/': 'features-combobox--docs',
  '/get-started/for-developers/documentation/api-pattern-guidelines/':
    'guides-api-pattern-guidelines--docs',
  '/get-started/for-developers/guides/collection-api/': 'features-collections--docs',
  '/get-started/for-developers/documentation/compound-components/':
    'guides-compound-components--docs',
  '/get-started/for-developers/documentation/creating-compound-components/':
    'guides-creating-compound-components--docs',
  '/get-started/for-developers/guides/responsive-styling/':
    'features-responsive-styling--responsive-container',
  '/get-started/for-developers/documentation/style-props/': 'features-style-props--docs',
  '/get-started/for-developers/documentation/testing/': 'guides-testing--docs',
  '/get-started/for-developers/documentation/testing#visual-tests':
    'hooks-and-utilities-testing--docs',
  '/get-started/introduction/': 'guides-getting-started--docs',
  '/get-started/for-developers/styling/utilities/': 'styling-utilities--docs',
  // Tokens
  '/tokens/color/': 'tokens-tokens--docs#colors',
  '/tokens/depth/': 'tokens-tokens--docs#depth',
  '/tokens/space/': 'tokens-tokens--docs#space',
  '/tokens/type/': 'tokens-tokens--docs#type',
  // Upgrade Guides
  '/help/upgrade-guides/canvas-kit-v4-upgrade-guide/': 'guides-upgrade-guides-v4-0--docs',
  '/help/upgrade-guides/canvas-kit-v5-upgrade-guide/': 'guides-upgrade-guides-v5-0--docs',
  '/help/upgrade-guides/canvas-kit-v6-upgrade-guide/': 'guides-upgrade-guides-v6-0--docs',
  '/help/upgrade-guides/canvas-kit-v7-upgrade-guide/': 'guides-upgrade-guides-v7-0--docs',
  '/help/upgrade-guides/canvas-kit-v8-upgrade-guide/': 'guides-upgrade-guides-v8-0--docs',
  '/help/upgrade-guides/canvas-v9-upgrade-guide/': 'guides-upgrade-guides-v9-0--docs',
  '/help/upgrade-guides/canvas-v10-upgrade-guide/': 'guides-upgrade-guides-v10-0--docs',
  '/help/upgrade-guides/canvas-v11-upgrade-guide/': 'guides-upgrade-guides-v11-0--docs',
  '/help/upgrade-guides/canvas-v12-upgrade-guide/': 'guides-upgrade-guides-v12-0--docs',
  '/help/upgrade-guides/canvas-v14-upgrade-guide/': 'guides-upgrade-guides-v14-0-overview--docs',
  '/help/upgrade-guides/canvas-v14-upgrade-guide/#tab=visual-changes':
    'guides-upgrade-guides-v14-0-visual-changes--docs',
  '/help/upgrade-guides/canvas-v15-upgrade-guide/': 'guides-upgrade-guides-v15-0-overview--docs',
  '/help/upgrade-guides/canvas-v15-upgrade-guide/#tab=visual-changes':
    'guides-upgrade-guides-v15-0-visual-changes--docs',
  '/help/upgrade-guides/canvas-v16-upgrade-guide/': 'guides-upgrade-guides-v16-0-overview--docs',
  '/help/upgrade-guides/canvas-v16-upgrade-guide/#tab=visual-changes':
    'guides-upgrade-guides-v16-0-visual-changes--docs',
};

export default routes;
