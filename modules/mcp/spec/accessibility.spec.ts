import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getStorySlugForAccessibilityComponent,
  resolveAccessibilityScenarioSlugs,
} from '../lib/accessibility-enums';
import fileNames from '../lib/config.json';

test('getStorySlugForAccessibilityComponent maps enum values to discovered story slugs', () => {
  assert.equal(getStorySlugForAccessibilityComponent('text-area'), 'textarea');
  assert.equal(getStorySlugForAccessibilityComponent('multi-select'), 'multiselect');
  assert.equal(getStorySlugForAccessibilityComponent('switch-(new)'), 'switch');
  assert.equal(getStorySlugForAccessibilityComponent('tabs'), 'components-containers-tabs');
  assert.equal(getStorySlugForAccessibilityComponent('checkbox'), 'checkbox');
});

test('standalone form components do not resolve to the tables-with-form-fields guide', () => {
  assert.deepEqual(resolveAccessibilityScenarioSlugs({component: 'checkbox'}), ['overview']);
  assert.deepEqual(resolveAccessibilityScenarioSlugs({component: 'text-input'}), ['overview']);
});

test('the tables scenario still includes form fields in tables', () => {
  assert.ok(resolveAccessibilityScenarioSlugs({scenario: 'tables'}).includes('forms'));
});

test('color-contrast resolves to the color contrast guide, not Windows High Contrast', () => {
  const entries = fileNames.accessibilityFiles as Array<{source: string; slug: string}>;
  const colorContrast = entries.find(entry => entry.slug === 'color-contrast');
  const highContrast = entries.find(entry => entry.slug === 'windows-high-contrast');

  assert.equal(colorContrast?.source, 'tokens/color-contrast.md');
  assert.notEqual(colorContrast?.source, highContrast?.source);
  assert.ok(fileNames.tokenFiles.includes('tokens/color-contrast.md'));
});
