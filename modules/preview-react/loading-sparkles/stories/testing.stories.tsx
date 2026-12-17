import React from 'react';

import {LoadingSparkles} from '@workday/canvas-kit-preview-react/loading-sparkles';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Indicators/Loading Sparkles',
  component: LoadingSparkles,
  parameters: {
    ReadmePath: 'preview-react/loading-sparkles',
    chromatic: {
      disable: false,
    },
  },
};

export const LoadingSparklesStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[{label: 'Default', props: {}}]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({darkMode}) => (
          <TestCellContainer darkMode={darkMode} centerize>
            <LoadingSparkles aria-label="loading" />
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};
