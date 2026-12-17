import type {JSDoc} from './docTypes';

// Kept in its own module (with no `typescript` import) so browser code can use it
// without bundling the TypeScript compiler through `docParser`.
export const defaultJSDoc: JSDoc = {
  description: '',
  tags: {},
  declarations: [],
};
