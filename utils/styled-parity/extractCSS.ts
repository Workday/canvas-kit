import path from 'node:path';
import ts from 'typescript';

import transform from '../../.storybook/typescript-transform';
import {_reset} from '../../modules/styling-transform/lib/styleTransform';

const repoRoot = path.resolve(__dirname, '../..');

/**
 * Run the build-time styling transform over a package the way `tspc` does for `yarn build`, and
 * return the CSS it extracts. The transform writes each CSS file with `ts.sys.writeFile`, which is
 * intercepted here so nothing is written to `modules/css` and the JS output is discarded. The
 * result is keyed by path from `modules` (for example `modules/css/button.css`).
 */
export function extractCSS(packageDir: string): Record<string, string> {
  const tsconfigPath = path.join(repoRoot, 'modules', packageDir, 'tsconfig.es6.json');
  const {config} = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
  const {fileNames, options} = ts.parseJsonConfigFileContent(
    config,
    ts.sys,
    path.dirname(tsconfigPath),
    {incremental: false, noEmit: false},
    tsconfigPath
  );
  const program = ts.createProgram(fileNames, options);

  // The transform caches names and styles at module scope. The build runs one package per process,
  // so each package here must start clean to produce the same CSS.
  _reset();

  const extracted: Record<string, string> = {};
  const writeFile = ts.sys.writeFile;
  ts.sys.writeFile = (file, contents) => {
    // The transform lowercases the whole path, so only the part under `modules/` is stable.
    extracted[file.slice(file.search(/modules\/[^/]+\/[^/]+$/))] = contents;
  };

  try {
    program.emit(undefined, () => undefined, undefined, false, {before: [transform(program)]});
  } finally {
    ts.sys.writeFile = writeFile;
  }

  return extracted;
}

/** One string with each file under a header, sorted so the order can't change between runs. */
export function formatExtractedCSS(extracted: Record<string, string>) {
  return Object.keys(extracted)
    .sort()
    .map(file => `/* ${file} */\n${extracted[file]}\n`)
    .join('\n');
}

/**
 * Keyframe names are generated from the seed and the position of the call in its file, so editing
 * a file above a stencil renames them. Number the names the file defines, where they're defined and
 * where `animation-name` or `animation` uses them, in order of first appearance. Nothing else is
 * renumbered, so a changed declaration can't be mistaken for a rename.
 */
export function canonicalizeCSS(css: string) {
  const keyframeNames = new Set(Array.from(css.matchAll(/@keyframes\s+([\w-]+)/g), m => m[1]));
  const numbered = new Map<string, string>();
  const number = (name: string) => {
    if (!keyframeNames.has(name)) {
      return name;
    }
    const canonicalName = numbered.get(name) ?? `#${numbered.size}`;
    numbered.set(name, canonicalName);
    return canonicalName;
  };

  return css.replace(
    /(@keyframes\s+)([\w-]+)|(animation(?:-name)?\s*:)([^;}]*)/g,
    (_match, atRule: string | undefined, definedName = '', property = '', value = '') =>
      atRule ? `${atRule}${number(definedName)}` : `${property}${value.replace(/[\w-]+/g, number)}`
  );
}
