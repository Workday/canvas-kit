// @vitest-environment node
import fs from 'node:fs';
import path from 'node:path';

import {
  compilePackage,
  findBannedImportsInBundle,
  findBannedImportsInFiles,
  findFiles,
  isBannedPackage,
} from '../findBannedImports';

const repoRoot = path.resolve(__dirname, '../../..');
const headlessDir = path.join(repoRoot, 'modules/headless-react');

// Compiling and bundling take a few seconds alone, and several times that when the rest of the
// suite is running in parallel.
const timeout = 300_000;

// Inside `node_modules` so that dependencies of the compiled output resolve as they would in an app.
const cacheDir = path.join(repoRoot, 'node_modules/.cache');
let tempDir: string;

beforeAll(() => {
  fs.mkdirSync(cacheDir, {recursive: true});
  tempDir = fs.mkdtempSync(path.join(cacheDir, 'headless-bundle-check-'));
});

afterAll(() => {
  fs.rmSync(tempDir, {recursive: true, force: true});
});

describe('headless bundle check: the built package', () => {
  let outDir: string;
  let builtDir: string;

  beforeAll(() => {
    outDir = path.join(tempDir, 'built');
    builtDir = path.join(outDir, 'headless-react');
    compilePackage('headless-react', outDir);
    compilePackage('popup-stack', outDir);
  }, timeout);

  it('should compile every entry point', () => {
    const entryPoints = (dir: string, extension: string) =>
      findFiles(dir, new RegExp(`^index\\.${extension}$`), ['dist', 'spec', 'stories'])
        .map(file => path.relative(dir, path.dirname(file)))
        .sort();

    expect(entryPoints(builtDir, 'js')).toEqual(entryPoints(headlessDir, 'ts'));
  });

  it('should not bundle Emotion or Canvas styling code', {timeout}, async () => {
    const entries = findFiles(builtDir, /\.js$/);
    const aliases = Object.fromEntries(
      entries
        .filter(file => path.basename(file) === 'index.js')
        .map(file => [
          path.posix.join(
            '@workday/canvas-kit-headless-react',
            path.relative(builtDir, path.dirname(file))
          ),
          file,
        ])
    );
    aliases['@workday/canvas-kit-popup-stack'] = path.join(outDir, 'popup-stack/index.js');

    expect(await findBannedImportsInBundle({rootDir: outDir, entries, aliases})).toEqual([]);
  });

  it('should not refer to Emotion or Canvas styling types in its declarations', () => {
    expect(findBannedImportsInFiles(outDir, findFiles(outDir, /\.d\.ts$/))).toEqual([]);
  });

  it('should not import Emotion or Canvas styling code in its source', () => {
    const files = findFiles(headlessDir, /\.([cm]?[jt]s|[jt]sx)$/, ['dist', 'spec', 'stories']);

    expect(findBannedImportsInFiles(headlessDir, files)).toEqual([]);
  });

  it('should not list Emotion or Canvas styling packages as dependencies', () => {
    const {dependencies, peerDependencies} = JSON.parse(
      fs.readFileSync(path.join(headlessDir, 'package.json'), 'utf8')
    );

    expect(Object.keys({...dependencies, ...peerDependencies}).filter(isBannedPackage)).toEqual([]);
  });
});

// Fixtures that prove the check can fail. They're written here instead of committed because
// installed packages live in `node_modules`, which is gitignored.
describe('headless bundle check: fixtures', () => {
  function writeFixture(name: string, files: Record<string, string>): string {
    const fixtureDir = path.join(tempDir, name);
    Object.entries(files).forEach(([file, contents]) => {
      fs.mkdirSync(path.dirname(path.join(fixtureDir, file)), {recursive: true});
      fs.writeFileSync(path.join(fixtureDir, file), contents);
    });
    return fixtureDir;
  }

  const dependency = (name: string, contents: string): Record<string, string> => ({
    [`node_modules/${name}/package.json`]: JSON.stringify({name, main: 'index.js'}),
    [`node_modules/${name}/index.js`]: contents,
  });

  async function bundleFixture(name: string, files: Record<string, string>) {
    const rootDir = writeFixture(name, files);
    const violations = await findBannedImportsInBundle({
      rootDir,
      entries: [path.join(rootDir, 'entry.js')],
    });
    return violations.map(({specifier}) => specifier).sort();
  }

  it.each([
    ['a static import', `import '@emotion/react';`, '@emotion/react'],
    ['a re-export', `export * from '@workday/canvas-kit-styling';`, '@workday/canvas-kit-styling'],
    [
      'require()',
      `export const load = () => require('@workday/canvas-tokens-web');`,
      '@workday/canvas-tokens-web',
    ],
    [
      'a dynamic import()',
      `export const load = () => import('@workday/canvas-kit-react/button');`,
      '@workday/canvas-kit-react/button',
    ],
  ])('should fail for %s', {timeout}, async (_, source, specifier) => {
    expect(await bundleFixture(specifier.replace(/\W/g, '-'), {'entry.js': source})).toEqual([
      specifier,
    ]);
  });

  it('should fail when a dependency imports a banned package', {timeout}, async () => {
    const violations = await bundleFixture('through-dependency', {
      'entry.js': `export * from 'es-dependency'; export * from 'cjs-dependency';`,
      ...dependency('es-dependency', `import '@emotion/css'; export const a = 1;`),
      ...dependency('cjs-dependency', `module.exports = require('@emotion/styled');`),
    });

    expect(violations).toEqual(['@emotion/css', '@emotion/styled']);
  });

  it('should fail for a banned package imported by an .mjs file', {timeout}, async () => {
    const violations = await bundleFixture('mjs', {
      'entry.js': `import './helper.mjs';`,
      'helper.mjs': `import '@emotion/css';`,
    });

    expect(violations).toEqual(['@emotion/css']);
  });

  it('should allow @workday/canvas-system-icons-web', {timeout}, async () => {
    const violations = await bundleFixture('system-icons', {
      'entry.js': `export {CanvasIconTypes} from '@workday/canvas-system-icons-web';`,
    });

    expect(violations).toEqual([]);
  });

  it.each([
    ['import type', `import type {CSSObject} from '@emotion/serialize';`, '@emotion/serialize'],
    [
      'an import() type',
      `export declare const css: import('@workday/canvas-kit-styling').CS;`,
      '@workday/canvas-kit-styling',
    ],
    ['a type reference', `/// <reference types="@emotion/react" />`, '@emotion/react'],
    ['a relative path out of the package', `export * from '../react/common';`, '../react/common'],
  ])('should fail for %s in a file', (_, source, specifier) => {
    const rootDir = writeFixture(`file-${specifier.replace(/\W/g, '-')}`, {'index.ts': source});

    expect(findBannedImportsInFiles(rootDir, [path.join(rootDir, 'index.ts')])).toEqual([
      {importer: 'index.ts', specifier},
    ]);
  });
});
