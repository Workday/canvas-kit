import React from 'react';

import {LoadingDots} from '@workday/canvas-kit-react/loading-dots';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Indicators/Loading Dots',
  component: LoadingDots,
  parameters: {
    ReadmePath: 'react/loading-dots',
    chromatic: {
      disable: false,
    },
  },
};

export const LoadingDotsStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Default', props: {}},
          {label: 'Inverse', props: {variant: 'inverse'}},
        ]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({darkMode, ...props}) => (
          <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
            <LoadingDots {...props} />
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};
