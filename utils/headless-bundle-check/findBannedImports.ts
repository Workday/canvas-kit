import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import {build} from 'vite';

const repoRoot = path.resolve(__dirname, '../..');

/**
 * Emotion, plus the Canvas packages that emit styles. `@workday/canvas-system-icons-web` isn't here:
 * it's plain SVG strings.
 */
const bannedPackage =
  /^(@emotion\/|@workday\/canvas-(kit-styling|tokens-web|kit-react|kit-preview-react|kit-labs-react|kit-css|kit-preview-css|kit-labs-css)(\/|$))/;

/** Peer dependencies. The application brings its own, so they aren't part of the bundle. */
const peerPackage = /^react(-dom)?(\/|$)/;

export interface BannedImport {
  /** The importing file, relative to the directory that was checked. */
  importer: string;
  specifier: string;
}

export const isBannedPackage = (specifier: string) => bannedPackage.test(specifier);

/** Every file under `dir` whose path matches `pattern`, ignoring installed packages. */
export function findFiles(dir: string, pattern: RegExp, ignoredDirs: string[] = []): string[] {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return ['node_modules', ...ignoredDirs].includes(entry.name)
        ? []
        : findFiles(file, pattern, ignoredDirs);
    }
    return pattern.test(entry.name) ? [file] : [];
  });
}

/**
 * Read the imports of each file without bundling. This finds every form, including the ones that are
 * erased from a bundle: `import type`, `import('…')` types and `/// <reference types="…" />`.
 * Relative imports that leave `rootDir` are reported too, because they reach another package
 * without naming it.
 */
export function findBannedImportsInFiles(rootDir: string, files: string[]): BannedImport[] {
  return files.flatMap(file => {
    const {importedFiles, typeReferenceDirectives} = ts.preProcessFile(
      fs.readFileSync(file, 'utf8'),
      true,
      true
    );

    return [...importedFiles, ...typeReferenceDirectives]
      .map(({fileName}) => fileName)
      .filter(specifier => {
        if (!specifier.startsWith('.')) {
          return isBannedPackage(specifier);
        }
        const target = path.resolve(path.dirname(file), specifier);
        return path.relative(rootDir, target).startsWith('..');
      })
      .map(specifier => ({importer: path.relative(rootDir, file), specifier}));
  });
}

/**
 * Bundle `entries` the way an application would, following dependencies, and report every banned
 * package that any module asks for. A banned package is marked external as soon as it's asked for,
 * so it doesn't have to be installed. An import that can't be resolved fails the bundle.
 */
export async function findBannedImportsInBundle({
  rootDir,
  entries,
  aliases = {},
}: {
  rootDir: string;
  entries: string[];
  aliases?: Record<string, string>;
}): Promise<BannedImport[]> {
  const found = new Map<string, BannedImport>();

  await build({
    configFile: false,
    logLevel: 'silent',
    root: rootDir,
    plugins: [
      {
        name: 'find-banned-imports',
        enforce: 'pre',
        resolveId(specifier, importer = '') {
          if (isBannedPackage(specifier)) {
            // The CommonJS plugin asks a second time from a virtual module, whose id starts
            // with `\0`. The first request, from the real file, is the useful one.
            if (!importer.startsWith('\0')) {
              const violation = {importer: path.relative(rootDir, importer), specifier};
              found.set(`${violation.importer} ${specifier}`, violation);
            }
            return {id: specifier, external: true};
          }
          if (peerPackage.test(specifier)) {
            return {id: specifier, external: true};
          }
          return aliases[specifier] ?? null;
        },
      },
    ],
    build: {
      write: false,
      minify: false,
      lib: {entry: entries, formats: ['es']},
      // Without these, `require()` is left in the output and never resolved.
      commonjsOptions: {include: [/.*/], transformMixedEsModules: true, ignoreTryCatch: false},
    },
  });

  return [...found.values()];
}

/**
 * Compile a workspace package the way `yarn build` does, into `outDir` instead of its `dist`. CI
 * runs the unit tests without building, and a stale local `dist` would hide a leak. Output lands in
 * `outDir/<packageDir>`.
 */
export function compilePackage(packageDir: string, outDir: string): void {
  execFileSync(
    process.execPath,
    [
      require.resolve('typescript/bin/tsc'),
      '--project',
      path.join(repoRoot, 'modules', packageDir, 'tsconfig.json'),
      '--rootDir',
      path.join(repoRoot, 'modules'),
      '--outDir',
      outDir,
      '--incremental',
      'false',
    ],
    // `tsc` reports type errors on stdout, so let them through.
    {cwd: repoRoot, stdio: 'inherit'}
  );
}
