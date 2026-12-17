import {render} from '@testing-library/react';
import * as React from 'react';

import {Tabs as PreviewTabs} from '@workday/canvas-kit-preview-react/tabs';
import {Tabs} from '@workday/canvas-kit-react/tabs';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  basic: () => {
    render(
      <Tabs>
        <Tabs.List>
          <Tabs.Item>First Tab</Tabs.Item>
          <Tabs.Item>Second Tab</Tabs.Item>
          <Tabs.Item disabled>Disabled Tab</Tabs.Item>
        </Tabs.List>
        <Tabs.Panel>Contents of First Tab</Tabs.Panel>
        <Tabs.Panel>Contents of Second Tab</Tabs.Panel>
        <Tabs.Panel>Contents of Disabled Tab</Tabs.Panel>
      </Tabs>
    );
  },
  'preview basic': () => {
    render(
      <PreviewTabs>
        <PreviewTabs.List>
          <PreviewTabs.Item>First Tab</PreviewTabs.Item>
          <PreviewTabs.Item>Second Tab</PreviewTabs.Item>
          <PreviewTabs.Item disabled>Disabled Tab</PreviewTabs.Item>
        </PreviewTabs.List>
        <PreviewTabs.Panel>Contents of First Tab</PreviewTabs.Panel>
        <PreviewTabs.Panel>Contents of Second Tab</PreviewTabs.Panel>
        <PreviewTabs.Panel>Contents of Disabled Tab</PreviewTabs.Panel>
      </PreviewTabs>
    );
  },
  'preview filled': () => {
    render(
      <PreviewTabs variant="filled">
        <PreviewTabs.List>
          <PreviewTabs.Item>First Tab</PreviewTabs.Item>
          <PreviewTabs.Item>Second Tab</PreviewTabs.Item>
        </PreviewTabs.List>
        <PreviewTabs.Panel>Contents of First Tab</PreviewTabs.Panel>
        <PreviewTabs.Panel>Contents of Second Tab</PreviewTabs.Panel>
      </PreviewTabs>
    );
  },
};
