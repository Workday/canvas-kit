import {defaultJSDoc} from '../defaultJSDoc';

// Mocking `typescript` to throw proves that neither defaultJSDoc nor the browser-facing
// widget that consumes it (enhancedComponent and its import graph) loads the TypeScript compiler.
vi.mock('typescript', () => {
  throw new Error('typescript must not be loaded by defaultJSDoc or enhancedComponent');
});

describe('defaultJSDoc', () => {
  it('should be an empty JSDoc without loading typescript', () => {
    expect(defaultJSDoc).toEqual({description: '', tags: {}, declarations: []});
  });

  it('should load enhancedComponent without loading typescript', async () => {
    await expect(import('../../lib/widgets/enhancedComponent')).resolves.toBeDefined();
  });
});
