import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import test from 'node:test';

import type {ComponentCatalog, IconCatalog, TokenCatalog} from '../lib/catalog-types';
import {buildProjectContext} from '../lib/project-context';
import {validateCanvasCode} from '../lib/validate-code';

const emptyCatalogs = {
  componentCatalog: {
    meta: {generatedAt: '', canvasKitVersion: '16.0.8', releaseChannel: '', sources: []},
    components: [],
  } as ComponentCatalog,
  tokenCatalog: {
    meta: {generatedAt: '', canvasKitVersion: '16.0.8', releaseChannel: '', sources: []},
    tokens: [],
  } as TokenCatalog,
  iconCatalog: {
    meta: {generatedAt: '', canvasKitVersion: '16.0.8', releaseChannel: '', sources: []},
    icons: [],
  } as IconCatalog,
};

test('validateCanvasCode reports unresolvable preview imports', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'canvas-mcp-validate-'));
  const nodeModules = path.join(tempDir, 'node_modules', '@workday', 'canvas-kit-react');
  fs.mkdirSync(nodeModules, {recursive: true});
  fs.writeFileSync(
    path.join(tempDir, 'package.json'),
    JSON.stringify({
      dependencies: {
        '@workday/canvas-kit-react': '^16.0.2',
      },
    })
  );
  fs.writeFileSync(
    path.join(nodeModules, 'package.json'),
    JSON.stringify({name: '@workday/canvas-kit-react', version: '16.0.2'})
  );

  const projectContext = buildProjectContext(tempDir, 'parameter', '16.0.8');
  const result = validateCanvasCode({
    code: "import {StatusIndicator} from '@workday/canvas-kit-preview-react/status-indicator';",
    projectContext,
    ...emptyCatalogs,
  });

  assert.equal(result.summary.unresolvableImports, 1);
  assert.equal(result.issues[0]?.type, 'unresolvable-import');

  fs.rmSync(tempDir, {recursive: true, force: true});
});

const catalogMeta = {generatedAt: '', canvasKitVersion: '16.0.8', releaseChannel: '', sources: []};

test('validateCanvasCode flags active deprecated imports and re-exports, ignoring comments', () => {
  const result = validateCanvasCode({
    code: [
      "// export {AccentIcon} from '@workday/canvas-kit-react/icon';",
      '/*',
      'import {AccentIcon}',
      "  from '@workday/canvas-kit-react/icon';",
      '*/',
      'const example = `import {AccentIcon} from "@workday/canvas-kit-react/icon"`;',
      'import {',
      '  SystemIcon,',
      '  type /* legacy icon, } */ AccentIcon as Accent,',
      "} from '@workday/canvas-kit-react/icon';",
      "export {AccentIcon as LegacyIcon} from '@workday/canvas-kit-react/icon';",
    ].join('\n'),
    projectContext: buildProjectContext(null, 'none', '16.0.8'),
    ...emptyCatalogs,
    componentCatalog: {
      meta: catalogMeta,
      components: [
        {
          name: 'Icon',
          packageName: '@workday/canvas-kit-react',
          subpath: 'icon',
          canonicalImport: '@workday/canvas-kit-react/icon',
          status: 'production',
          exports: ['SystemIcon', 'AccentIcon'],
          deprecated: false,
          recommended: true,
          deprecatedExports: [{name: 'AccentIcon', message: 'Use ExpressiveIcon instead.'}],
          deprecatedProps: [],
          aliases: ['icon'],
        },
      ],
    },
  });

  assert.deepEqual(
    result.issues.map(issue => [issue.type, issue.value, issue.line, issue.suggestion]),
    [
      ['deprecated-export', 'AccentIcon', 7, 'Use ExpressiveIcon instead.'],
      ['deprecated-export', 'AccentIcon', 11, 'Use ExpressiveIcon instead.'],
    ]
  );
});

test('validateCanvasCode suggests the catalog replacement for deprecated tokens', () => {
  const result = validateCanvasCode({
    code: 'const styles = {color: system.color.text.default};',
    projectContext: buildProjectContext(null, 'none', '16.0.8'),
    ...emptyCatalogs,
    tokenCatalog: {
      meta: catalogMeta,
      tokens: [
        {
          key: 'system.color.text.default',
          namespace: 'system',
          value: 'var(--cnvs-base-palette-neutral-800)',
          type: 'color',
          channel: 'production',
          theme: 'canvas',
          deprecated: true,
          deprecationMessage: 'Use sys.color.fg.default instead',
          replacedBy: 'system.color.fg.default',
          aliases: [],
        },
      ],
    },
  });

  assert.equal(result.summary.deprecatedTokens, 1);
  assert.equal(result.issues[0]?.suggestion, 'system.color.fg.default');
  assert.match(result.issues[0]?.message ?? '', /Use sys\.color\.fg\.default instead/);
});
