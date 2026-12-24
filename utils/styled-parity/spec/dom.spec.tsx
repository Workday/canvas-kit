import fs from 'node:fs';
import path from 'node:path';

import {cases as actionBar} from '../cases/action-bar';
import {cases as avatar} from '../cases/avatar';
import {cases as banner} from '../cases/banner';
import {cases as breadcrumbs} from '../cases/breadcrumbs';
import {cases as button} from '../cases/button';
import {cases as checkbox} from '../cases/checkbox';
import {cases as indicators} from '../cases/indicators';
import {cases as informationHighlight} from '../cases/information-highlight';
import {cases as menu} from '../cases/menu';
import {cases as pill} from '../cases/pill';
import {cases as popup} from '../cases/popup';
import {cases as segmentedControl} from '../cases/segmented-control';
import {cases as select} from '../cases/select';
import {cases as skeleton} from '../cases/skeleton';
import {cases as tabs} from '../cases/tabs';
import {cases as tooltip} from '../cases/tooltip';
import {expectCommittedSnapshot, snapshotNames} from '../committedSnapshot';
import {fingerprintCases} from '../fingerprint';

// Add a component's cases here, in the same PR that adds `cases/<name>.tsx` and its snapshot.
const components = {
  'action-bar': actionBar,
  avatar,
  banner,
  breadcrumbs,
  button,
  checkbox,
  indicators,
  'information-highlight': informationHighlight,
  menu,
  popup,
  'segmented-control': segmentedControl,
  select,
  skeleton,
  tabs,
  tooltip,
  // Runs last: it uses React ids, and the counter is shared, so earlier renders shift later ids.
  pill,
};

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
