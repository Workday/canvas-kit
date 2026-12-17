import fs from 'node:fs';
import path from 'node:path';

import {cases as button} from '../cases/button';
import {cases as checkbox} from '../cases/checkbox';
import {cases as menu} from '../cases/menu';
import {cases as popup} from '../cases/popup';
import {expectCommittedSnapshot, snapshotNames} from '../committedSnapshot';
import {fingerprintCases} from '../fingerprint';

// Add a component's cases here, in the same PR that adds `cases/<name>.tsx` and its snapshot.
const components = {button, checkbox, menu, popup};

describe('styled parity: DOM and CSS fingerprints', () => {
  Object.entries(components).forEach(([name, cases]) => {
    it(`should match the committed fingerprint of ${name}`, () => {
      expectCommittedSnapshot('dom', name, fingerprintCases(cases));
    });
  });

  it('should have a case module for every component and a snapshot for each', () => {
    const caseModules = fs
      .readdirSync(path.join(__dirname, '../cases'))
      .map(file => path.basename(file, '.tsx'))
      .sort();

    expect(Object.keys(components).sort()).toEqual(caseModules);
    expect(snapshotNames('dom')).toEqual(caseModules);
  });
});
