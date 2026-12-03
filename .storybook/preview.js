// sort-imports-ignore
import {DocsContainer, DocsPage} from '@storybook/addon-docs';

import {defaultCanvasTheme} from '@workday/canvas-kit-react/common';
import '@workday/canvas-tokens-web/css/base/_variables.css';
import '@workday/canvas-tokens-web/css/brand/_variables.css';
import '@workday/canvas-tokens-web/css/component/_variables.css';
import '@workday/canvas-tokens-web/css/system/_variables.css';
// Sana's `[data-theme="sana-canvas"]` selector and system/brand/base's `:root`
// selector have equal specificity (0,1,0). When both match the same element
// (i.e. `data-theme="sana-canvas"` is set on <html>), the cascade falls back
// to source order. Importing sana last is therefore required and sufficient —
// this is deterministic as long as each file is imported exactly once, in
// this order, by a single root entry point (true for both Storybook and any
// real consuming app). See the Theming docs for the guidance we give consumers.
import '@workday/canvas-tokens-web/css/sana/_variables.css';
import '@workday/canvas-tokens-web/css/sana/_variables-dark.css';

import {CanvasProviderDecorator} from '../utils/storybook';
import routes from './routes';
import theme from './theme';

// After tokens so Sana Sans overrides token font-family defaults in the preview iframe
import './updated-type.css';

// set routes on window for testing the validity of the routes
window.__routes = routes;

/**
 * Sets `data-color-mode` on <html> so the Sana dark/light token overrides apply to the whole
 * preview iframe (stories and docs pages), including portaled content like popups and modals.
 */
const withColorMode = (Story, context) => {
  const mode = context.globals.colorMode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-color-mode', mode);
  document.body.style.backgroundColor = 'var(--cnvs-sys-color-bg-default)';
  return Story();
};

export const decorators = [withColorMode, CanvasProviderDecorator];

export const globalTypes = {
  colorMode: {
    description: 'Color mode (sets data-color-mode on <html>)',
    defaultValue: 'light',
    toolbar: {
      title: 'Color mode',
      icon: 'circlehollow',
      items: [
        {value: 'light', title: 'Light', icon: 'sun'},
        {value: 'dark', title: 'Dark', icon: 'moon'},
      ],
      dynamicTitle: true,
    },
  },
};

export const parameters = {
  options: {
    storySort: (a, b) => {
      /** If the string contains a phrase, prefix it. This is useful for making ordering sections */
      const prefix = (phrase, prefix) => (/** @type {string} */ value) => {
        const index = value.indexOf(phrase);
        return index > -1 ? value.substr(0, index) + prefix + value.substr(index) : value;
      };

      const pipe =
        (...fns) =>
        value =>
          fns.reduce((result, fn) => fn(result), value);

      const prefixFn = pipe(
        prefix('welcome-', '0'),
        prefix('guides-', '1'),
        prefix('guides-getting-started', '1'),
        prefix('ai-for-llms-', '1a'),
        prefix('agent-skills-overview', '1b0'),
        prefix('agent-skills-', '1b'),
        prefix('styling-', '2'),
        prefix('styling-getting-started', '1'),
        prefix('styling-getting-started-overview', '1'),
        prefix('styling-getting-started-create-styles', '2'),
        prefix('features-', '3'),
        prefix('assets-', '33'),
        prefix('tokens-', '4'),
        prefix('overview', 'a'),
        prefix('components-', '5'),
        prefix('hooks-and-utilities-', '33'),
        prefix('preview-', '7'),
        prefix('labs-', '8'),
        prefix('overview', 'a'),
        prefix('css-', 'zzzzzz'),
        prefix('css-overview-page', 'zzza'),
        prefix('getting-started', 'aaabc'),
        prefix('stencils', 'aabcd'),
        prefix('functions', 'abcde'),
        prefix('basic', 'aa'),
        prefix('default', 'ab'),
        prefix('testing', 'zzzzz'),
        prefix('examples', 'zzzz'),
        // Guides > Accessibility > Table Patterns sits after Examples and before Testing
        prefix('table-patterns', 'zzzzy'),
        // Make sure upgrade guides follow chronological order by replacing `v9.0` with `v09.0`
        value => value.replace(/v([1-9]\-0)/, '0$1'),
        // Make sure docs stories goes first
        value => value.replace(/docs/, '0000docs')
      );

      const left = prefixFn(a.id);
      const right = prefixFn(b.id);

      return left === right ? 0 : left.localeCompare(right);
    },
  },
  docs: {
    container: DocsContainer,
    page: DocsPage,
    theme,
  },
  chromatic: {
    disable: true,
  },
  controls: {
    expanded: true,
  },
  argTypes: {
    theme: {
      control: 'object',
      defaultValue: defaultCanvasTheme,
    },
  },

  // Make stories available to our internal code sandbox tool
  tesseract: {
    enable: true,
  },
};
