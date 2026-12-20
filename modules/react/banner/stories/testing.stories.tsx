import React from 'react';

import {Banner} from '@workday/canvas-kit-react/banner';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Indicators/Banner',
  component: Banner,
  parameters: {
    ReadmePath: 'react/banner',
    chromatic: {
      disable: false,
    },
  },
};

export const BannerStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Default', props: {}},
          {label: 'Error', props: {hasError: true}},
        ]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({darkMode, hasError}) => (
          <TestCellContainer darkMode={darkMode}>
            <Banner hasError={hasError}>
              <Banner.Icon />
              <Banner.Label>{hasError ? '3 Errors' : '3 Warnings'}</Banner.Label>
              <Banner.ActionText />
            </Banner>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};
