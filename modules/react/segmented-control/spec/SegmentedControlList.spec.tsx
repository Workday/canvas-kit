import {render, screen} from '@testing-library/react';
import * as path from 'path';
import React from 'react';
import * as ts from 'typescript';

import {SegmentedControl} from '../';

/**
 * Type-checks a TSX snippet placed next to this spec and returns the diagnostics for that snippet.
 * The bug is type-only, so vitest's runtime cannot observe it; the TypeScript compiler can.
 */
function typeCheckSnippet(source: string): string[] {
  const root = process.cwd();
  const configFile = ts.readConfigFile(path.join(root, 'tsconfig.spec.json'), ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, root);
  const fileName = path.join(root, 'modules/react/segmented-control/spec/__type-check__.tsx');
  const options: ts.CompilerOptions = {...parsed.options, noEmit: true, incremental: false};
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile;
  host.getSourceFile = (name, languageVersion, ...rest) =>
    path.resolve(name) === fileName
      ? ts.createSourceFile(name, source, languageVersion, true, ts.ScriptKind.TSX)
      : getSourceFile(name, languageVersion, ...rest);

  const program = ts.createProgram([fileName], options, host);
  const sourceFile = program.getSourceFile(fileName);
  if (!sourceFile) {
    throw new Error('Type-check snippet was not included in the program');
  }
  return ts.getPreEmitDiagnostics(program, sourceFile).map(diagnostic => {
    const {line} = diagnostic.file
      ? diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start ?? 0)
      : {line: -1};
    return `line ${line + 1}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`;
  });
}

describe('SegmentedControl.List', () => {
  it('should accept aria-labelledby without aria-label and name the group', () => {
    render(
      <>
        <h3 id="density-label">Density</h3>
        <SegmentedControl>
          <SegmentedControl.List aria-labelledby="density-label">
            <SegmentedControl.Item data-id="high">High</SegmentedControl.Item>
            <SegmentedControl.Item data-id="low">Low</SegmentedControl.Item>
          </SegmentedControl.List>
        </SegmentedControl>
      </>
    );
    expect(screen.getByRole('group', {name: 'Density'})).toHaveAttribute(
      'aria-labelledby',
      'density-label'
    );
  });

  it('should type aria-labelledby alone and aria-label alone, but reject a list with no name', () => {
    const errors = typeCheckSnippet(`
import * as React from 'react';
import {SegmentedControl} from '../';
import type {SegmentedControlListProps} from '../';

export const labelledByOnly = <SegmentedControl.List aria-labelledby="density-label"><SegmentedControl.Item data-id="high">High</SegmentedControl.Item></SegmentedControl.List>;
export const labelOnly = <SegmentedControl.List aria-label="Density"><SegmentedControl.Item data-id="high">High</SegmentedControl.Item></SegmentedControl.List>;
interface ConsumerListProps extends SegmentedControlListProps { custom: true; }
export const extendableProps: ConsumerListProps = {children: 'High', 'aria-label': 'Density', custom: true};
// @ts-expect-error the exported interface keeps aria-label required for existing consumers
export const unnamedConsumerProps: SegmentedControlListProps = {children: 'High'};
// @ts-expect-error a list needs aria-label or aria-labelledby
export const unnamed = <SegmentedControl.List><SegmentedControl.Item data-id="high">High</SegmentedControl.Item></SegmentedControl.List>;
`);
    expect(errors).toEqual([]);
  }, 60000);
});
