import assert from 'node:assert/strict';
import test from 'node:test';

import type {ComponentCatalog, TokenCatalog} from '../lib/catalog-types';
import componentIndex from '../lib/component-index.json';
import tokenIndex from '../lib/token-index.json';

const components = (componentIndex as ComponentCatalog).components;
const tokens = (tokenIndex as TokenCatalog).tokens;

function findComponent(canonicalImport: string) {
  const entry = components.find(component => component.canonicalImport === canonicalImport);
  assert.ok(entry, `${canonicalImport} is missing from component-index.json`);
  return entry;
}

function findToken(key: string) {
  const entry = tokens.find(token => token.key === key && token.channel === 'production');
  assert.ok(entry, `${key} is missing from token-index.json`);
  return entry;
}

test('layout is not marked deprecated by its deprecated `layout` style function', () => {
  assert.equal(findComponent('@workday/canvas-kit-react/layout').deprecated, false);
});

test('deprecated components stay deprecated', () => {
  assert.equal(findComponent('@workday/canvas-kit-react/switch').deprecated, true);
  assert.equal(findComponent('@workday/canvas-kit-preview-react/side-panel').deprecated, true);
});

test('components in several packages resolve to their own tier story', () => {
  assert.equal(
    findComponent('@workday/canvas-kit-react/tabs').storySlug,
    'components-containers-tabs'
  );
  assert.equal(findComponent('@workday/canvas-kit-preview-react/tabs').storySlug, 'preview-tabs');
});

test('deprecated export messages come from a single JSDoc block', () => {
  const icon = findComponent('@workday/canvas-kit-react/icon');
  const accentIcon = icon.deprecatedExports.find(entry => entry.name === 'AccentIcon');

  assert.ok(accentIcon);
  assert.match(accentIcon.message, /AccentIcon/);
  assert.ok(!icon.deprecatedExports.some(entry => entry.name === 'SystemIconCircleProps'));
});

test('token catalog carries deprecation data from the token package', () => {
  const bgPrimary = findToken('system.color.bg.primary.default');
  assert.equal(bgPrimary.deprecated, true);
  assert.equal(bgPrimary.replacedBy, 'system.color.brand.accent.primary');

  const spaceX4 = findToken('system.space.x4');
  assert.equal(spaceX4.deprecated, true);
  assert.ok(spaceX4.deprecationMessage);

  assert.equal(findToken('system.color.surface.default').deprecated, undefined);
});

test('every token replacement exists in the catalog', () => {
  const keys = new Set(tokens.map(token => `${token.channel}:${token.key}`));
  const dangling = tokens.filter(
    token => token.replacedBy && !keys.has(`${token.channel}:${token.replacedBy}`)
  );

  assert.deepEqual(
    dangling.map(token => token.key),
    []
  );
});
