import fs from 'node:fs';
import path from 'node:path';

const defaultSnapshotsDir = path.join(__dirname, 'snapshots');

/** Set to `1` to regenerate the committed snapshots. See "Styled parity check" in TESTING.mdx. */
const UPDATE_ENV = 'UPDATE_STYLED_PARITY';

type SnapshotKind = 'dom' | 'css';

interface SnapshotOptions {
  /** Where the `dom` and `css` snapshot folders are. Only specs of this module change it. */
  snapshotsDir?: string;
  /**
   * Number generated names in order of first appearance. When the output differs from the snapshot,
   * comparing canonicalized versions tells a rename of generated names from a changed declaration.
   */
  canonicalize?: (text: string) => string;
}

export const snapshotNames = (kind: SnapshotKind, snapshotsDir = defaultSnapshotsDir) =>
  fs
    .readdirSync(path.join(snapshotsDir, kind))
    .filter(file => file.endsWith('.txt'))
    .map(file => path.basename(file, '.txt'))
    .sort();

/** The part of a long line around the first character that differs from the other line. */
function excerpt(line: string, other: string) {
  let at = 0;
  while (at < line.length && line[at] === other[at]) {
    at += 1;
  }
  const start = Math.max(0, at - 40);
  const end = start + 120;

  return `${start > 0 ? '…' : ''}${line.slice(start, end)}${line.length > end ? '…' : ''}`;
}

function firstDifference(expected: string, actual: string) {
  const expectedLines = expected.split('\n');
  const actualLines = actual.split('\n');
  const index = expectedLines.findIndex((line, i) => line !== actualLines[i]);
  const line = index === -1 ? expectedLines.length : index;
  const [expectedLine, actualLine] = [expectedLines[line] ?? '', actualLines[line] ?? ''];

  return `line ${line + 1}:\n  expected: ${excerpt(expectedLine, actualLine)}\n  received: ${excerpt(
    actualLine,
    expectedLine
  )}`;
}

function describeChange(expected: string, actual: string, canonicalize?: (text: string) => string) {
  if (!canonicalize) {
    return `The output changed. First difference at ${firstDifference(expected, actual)}`;
  }
  const canonicalExpected = canonicalize(expected);
  const canonicalActual = canonicalize(actual);

  return canonicalExpected === canonicalActual
    ? `Only generated names changed. First difference at ${firstDifference(expected, actual)}`
    : `Declarations changed. First difference at ${firstDifference(
        canonicalExpected,
        canonicalActual
      )}`;
}

/**
 * Compare `actual` with the committed snapshot. Unlike Vitest snapshots, a missing file is a
 * failure: snapshots are only written when `UPDATE_STYLED_PARITY` is `1`, never as a side effect of
 * a test run, so deleting or renaming one can't pass unnoticed. Updating is refused in CI.
 */
export function expectCommittedSnapshot(
  kind: SnapshotKind,
  name: string,
  actual: string,
  {snapshotsDir = defaultSnapshotsDir, canonicalize}: SnapshotOptions = {}
) {
  const file = path.join(snapshotsDir, kind, `${name}.txt`);

  if (process.env[UPDATE_ENV] === '1') {
    if (process.env.CI) {
      throw new Error(
        `${UPDATE_ENV} can't be used in CI. Update the snapshots locally and commit.`
      );
    }
    fs.writeFileSync(file, actual);
    return;
  }

  if (!fs.existsSync(file)) {
    throw new Error(
      `Missing styled parity snapshot ${path.relative(process.cwd(), file)}. If this is a new ` +
        `component, add its snapshot with ${UPDATE_ENV}=1 before moving any of its code.`
    );
  }

  const expected = fs.readFileSync(file, 'utf8');
  if (actual !== expected) {
    throw new Error(
      `Styled parity snapshot ${path.relative(process.cwd(), file)} changed. ` +
        describeChange(expected, actual, canonicalize)
    );
  }
}
