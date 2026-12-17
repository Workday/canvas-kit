import assert from 'node:assert/strict';
import test from 'node:test';

import {getCanvasUpgradePath} from '../lib/upgrade-path';

test('getCanvasUpgradePath emits one runnable codemod command per major', () => {
  const result = getCanvasUpgradePath({fromVersion: '14.2.0', toVersion: '16.0.0'});

  assert.deepEqual(result.codemods, [
    'npx @workday/canvas-kit-codemod@16 v15 <path>',
    'npx @workday/canvas-kit-codemod@16 v16 <path>',
  ]);
  assert.deepEqual(
    result.guides.map(guide => guide.uri),
    ['docs://upgrade-guides/15.0-UPGRADE-GUIDE', 'docs://upgrade-guides/16.0-UPGRADE-GUIDE']
  );
});

test('getCanvasUpgradePath skips v10, which has no codemod', () => {
  const result = getCanvasUpgradePath({fromVersion: '9.1.0', toVersion: '11.0.0'});

  assert.deepEqual(result.codemods, ['npx @workday/canvas-kit-codemod@11 v11 <path>']);
});

test('getCanvasUpgradePath rejects targets newer than its upgrade guides', () => {
  const result = getCanvasUpgradePath({fromVersion: '14.2.0', toVersion: '1000.0.0'});

  assert.deepEqual(result.guides, []);
  assert.deepEqual(result.codemods, []);
  assert.match(result.notes.join('\n'), /Unsupported target Canvas Kit version/);
});

test('getCanvasUpgradePath returns no codemods when the installed version is unknown', () => {
  const result = getCanvasUpgradePath({fromVersion: null, toVersion: '16.0.0'});

  assert.deepEqual(result.codemods, []);
  assert.ok(result.guides.length > 0);
});

test('getCanvasUpgradePath notes reference MCP resources, not repo files', () => {
  const result = getCanvasUpgradePath({fromVersion: '13.0.0', toVersion: '16.0.0'});
  const notes = result.notes.join('\n');

  assert.match(notes, /docs:\/\/llm-token-migration-14/);
  assert.doesNotMatch(notes, /\.txt\b/);
  assert.doesNotMatch(notes, /v16 promotes preview components/);
});
