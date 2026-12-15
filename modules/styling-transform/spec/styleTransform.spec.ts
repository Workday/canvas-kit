import {_reset, transform, withDefaultContext} from '../lib/styleTransform';
import {compileCSS} from '../lib/utils/createStyleObjectNode';
import {createProgramFromSource} from './createProgramFromSource';

describe('style transform', () => {
  beforeEach(() => _reset());

  it('should keep styles at matching offsets distinct across source files', () => {
    const source = (color: string) => `
      import {createStyles} from '@workday/canvas-kit-styling';
      export const ${color}Styles = createStyles({color: '${color}'});
    `;
    const program = createProgramFromSource([
      {filename: 'a/red.ts', source: source('red')},
      {filename: 'a/tan.ts', source: source('tan')},
      {filename: 'b/red.ts', source: source('red')},
    ]);
    const context = withDefaultContext(program.getTypeChecker(), {
      getFileName: file => file.split('/')[0] + '.css',
    });

    const names = program.getRootFileNames().map(file => {
      const output = transform(program, file, context);
      return output.match(/name: "(\w+)"/)![1];
    });

    expect(new Set(names).size).toBe(3);
    expect(context.styles).toEqual({
      'a.css': [compileCSS('.css-red{color:red;}'), compileCSS('.css-tan{color:tan;}')],
      'b.css': [compileCSS('.css-red{color:red;}')],
    });
  });
});
