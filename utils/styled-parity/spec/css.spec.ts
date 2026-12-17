import {expectCommittedSnapshot, snapshotNames} from '../committedSnapshot';
import {canonicalizeCSS, extractCSS, formatExtractedCSS} from '../extractCSS';

// The build (`yarn build`) extracts CSS from each of these packages into `modules/css`,
// `modules/preview-css` and `modules/labs-css`.
const packages = ['react', 'preview-react', 'labs-react'];

// Creating a TypeScript program for a whole package takes 5-15 seconds, and several times that when
// the rest of the suite is running in parallel.
const timeout = 300_000;

describe('styled parity: extracted CSS', () => {
  packages.forEach(packageDir => {
    it(`should match the committed CSS extracted from ${packageDir}`, {timeout}, () => {
      expectCommittedSnapshot('css', packageDir, formatExtractedCSS(extractCSS(packageDir)), {
        canonicalize: canonicalizeCSS,
      });
    });
  });

  it('should have a snapshot for each package and no others', () => {
    expect(snapshotNames('css')).toEqual([...packages].sort());
  });
});
