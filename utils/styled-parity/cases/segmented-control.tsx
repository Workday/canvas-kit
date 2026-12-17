import {render} from '@testing-library/react';
import * as React from 'react';

import {SegmentedControl} from '@workday/canvas-kit-react/segmented-control';
import {gridIcon, listViewIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  'text items': () => {
    render(
      <SegmentedControl initialValue="first">
        <SegmentedControl.List aria-label="Options">
          <SegmentedControl.Item data-id="first">First</SegmentedControl.Item>
          <SegmentedControl.Item data-id="second">Second</SegmentedControl.Item>
          <SegmentedControl.Item data-id="third" disabled>
            Third
          </SegmentedControl.Item>
        </SegmentedControl.List>
      </SegmentedControl>
    );
  },
  'icon items': () => {
    render(
      <SegmentedControl initialValue="table">
        <SegmentedControl.List aria-label="View type">
          <SegmentedControl.Item data-id="table" icon={gridIcon} tooltipProps={{title: 'Table'}} />
          <SegmentedControl.Item
            data-id="list"
            icon={listViewIcon}
            tooltipProps={{title: 'List'}}
          />
        </SegmentedControl.List>
      </SegmentedControl>
    );
  },
};
