import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {expectCommittedSnapshot} from '../committedSnapshot';
import {canonicalizeCSS} from '../extractCSS';

const extractedCSS = (keyframesName: string, opacity: string) =>
  [
    `@keyframes ${keyframesName} {from {opacity: 0;} to {opacity: ${opacity};}}`,
    `.cnvs-fade {animation-name: ${keyframesName};}`,
    '',
  ].join('\n');

describe('styled parity committed snapshots', () => {
  let snapshotsDir: string;
  let snapshotFile: string;

  const expectSnapshot = (actual: string) =>
    expectCommittedSnapshot('css', 'example', actual, {
      snapshotsDir,
      canonicalize: canonicalizeCSS,
    });

  beforeEach(() => {
    snapshotsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'styled-parity-'));
    fs.mkdirSync(path.join(snapshotsDir, 'css'));
    snapshotFile = path.join(snapshotsDir, 'css', 'example.txt');
    fs.writeFileSync(snapshotFile, extractedCSS('animation-abc123', '1'));
    vi.stubEnv('CI', '');
    vi.stubEnv('UPDATE_STYLED_PARITY', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(snapshotsDir, {recursive: true});
  });

  it('should pass when the output is unchanged', () => {
    expect(() => expectSnapshot(extractedCSS('animation-abc123', '1'))).not.toThrow();
  });

  it('should fail when a snapshot is missing', () => {
    fs.rmSync(snapshotFile);

    expect(() => expectSnapshot(extractedCSS('animation-abc123', '1'))).toThrow(
      /Missing styled parity snapshot/
    );
    expect(fs.existsSync(snapshotFile)).toBe(false);
  });

  it('should fail and say only generated names changed when keyframes are renamed', () => {
    expect(() => expectSnapshot(extractedCSS('animation-xyz789', '1'))).toThrow(
      /Only generated names changed. First difference at line 1:/
    );
  });

  it('should fail and say declarations changed when a rule changes', () => {
    expect(() => expectSnapshot(extractedCSS('animation-abc123', '0.5'))).toThrow(
      /Declarations changed. First difference at line 1:/
    );
  });

  it('should fail and say declarations changed when a rename comes with a changed rule', () => {
    expect(() => expectSnapshot(extractedCSS('animation-xyz789', '0.5'))).toThrow(
      /Declarations changed/
    );
  });

  it('should say declarations changed when a quoted value changes along with a rename', () => {
    // Only `@keyframes` names and `animation` values are renumbered, so a string that happens to
    // match a keyframes name is compared as is.
    const withContent = (keyframesName: string) =>
      `${extractedCSS(keyframesName, '1')}.cnvs-label::after {content: "${keyframesName}";}\n`;
    fs.writeFileSync(snapshotFile, withContent('animation-abc123'));

    expect(() => expectSnapshot(withContent('animation-xyz789'))).toThrow(/Declarations changed/);
  });

  describe('when UPDATE_STYLED_PARITY is not exactly "1"', () => {
    ['0', 'false', 'true', ''].forEach(value => {
      it(`should not write the snapshot when it is "${value}"`, () => {
        vi.stubEnv('UPDATE_STYLED_PARITY', value);

        expect(() => expectSnapshot('changed')).toThrow(/changed/);
        expect(fs.readFileSync(snapshotFile, 'utf8')).toBe(extractedCSS('animation-abc123', '1'));
      });
    });
  });

  describe('when UPDATE_STYLED_PARITY is "1"', () => {
    beforeEach(() => {
      vi.stubEnv('UPDATE_STYLED_PARITY', '1');
    });

    it('should write the snapshot', () => {
      expect(() => expectSnapshot('updated')).not.toThrow();
      expect(fs.readFileSync(snapshotFile, 'utf8')).toBe('updated');
    });

    it('should refuse to write in CI', () => {
      vi.stubEnv('CI', 'true');

      expect(() => expectSnapshot('updated')).toThrow(/can't be used in CI/);
      expect(fs.readFileSync(snapshotFile, 'utf8')).toBe(extractedCSS('animation-abc123', '1'));
    });
  });
});
