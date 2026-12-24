// `focus-ring.css` in canvas-kit-headless-react can't read Canvas tokens, so it repeats each token's
// value as a literal fallback. It lives here because the headless package can't import tokens.
import fs from 'node:fs';
import path from 'node:path';

import {brand, system} from '@workday/canvas-tokens-web';

const read = (file: string) => fs.readFileSync(path.resolve(__dirname, '../..', file), 'utf8');

const css = read('modules/headless-react/focus-ring.css').replace(/\/\*[\s\S]*?\*\//g, '');
const tokenCss = ['base', 'brand', 'system']
  .map(level => read(`node_modules/@workday/canvas-tokens-web/css/${level}/_variables.css`))
  .join('\n');

/** Follows `var()` references to a concrete value, without a trailing `/ 1` alpha. */
function resolveToken(name: string): string {
  const value = tokenCss.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
  if (!value) {
    throw new Error(`${name} is not in @workday/canvas-tokens-web`);
  }
  const reference = value.match(/^var\((--[\w-]+)\)$/);
  return reference ? resolveToken(reference[1]) : value.replace(/ \/ 1\)$/, ')');
}

/** The literal fallbacks of every `var(--name, fallback)` in the file, keyed by variable name. */
function readFallbacks() {
  const fallbacks: Record<string, Set<string>> = {};
  for (const [, name, fallback] of css.matchAll(/var\((--[\w-]+),\s*([\w-]+\([^)]*\))\)/g)) {
    fallbacks[name] = (fallbacks[name] || new Set()).add(fallback);
  }
  return fallbacks;
}

describe('focus-ring.css', () => {
  it('should fall back to the current token values', () => {
    expect(readFallbacks()).toEqual({
      '--wdt-focus-ring-outer': new Set([resolveToken(brand.common.focusOutline)]),
      '--wdt-focus-ring-inner': new Set([resolveToken(system.color.border.inverse.default)]),
    });
  });

  it('should not read Canvas token names', () => {
    expect(css).not.toContain('--cnvs-');
  });

  it('should only set box-shadow next to an outline, which is what forced colors keeps', () => {
    const rulesWithShadow = css.match(/\{[^{}]*box-shadow[^{}]*\}/g) || [];

    expect(rulesWithShadow.length).toBeGreaterThan(0);
    rulesWithShadow.forEach(rule => expect(rule).toMatch(/outline(-offset)?:/));
  });

  it('should be published and kept by bundlers', () => {
    const packageJson = JSON.parse(read('modules/headless-react/package.json'));

    expect(packageJson.files).toContain('focus-ring.css');
    expect(packageJson.sideEffects).toEqual(['*.css']);
  });
});
