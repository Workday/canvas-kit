import {ComponentStatesTable} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../utils/storybook';
import {CountBadge} from '../index';

export default {
  title: 'Testing/Indicators/Badge/CountBadge',
  component: CountBadge,
  parameters: {
    ReadmePath: 'react/badge',
    chromatic: {
      disable: false,
    },
  },
};

export const CountBadgeStates = {
  render: () => {
    return (
      <ComponentStatesTable
        columnProps={[
          {label: 'Single Digit', props: {count: 1}},
          {label: 'Double Digit', props: {count: 23}},
          {label: 'Triple Digit', props: {count: 456}},
          {
            label: 'Greater than 999',
            props: {count: 1000},
          },
          {label: 'Custom Limit', props: {count: 100, limit: 100}},
        ]}
        rowProps={[
          {label: 'Default High Emphasis', props: {}},
          {label: 'Default Low Emphasis', props: {emphasis: 'low'}},
          {label: 'Dark Mode High Emphasis', props: {darkMode: true, emphasis: 'high'}},
          {label: 'Dark Mode Low Emphasis', props: {darkMode: true, emphasis: 'low'}},
          {label: 'Inverse High Emphasis', props: {variant: 'inverse'}},
          {label: 'Inverse Low Emphasis', props: {emphasis: 'low', variant: 'inverse'}},
          {
            label: 'Dark Mode Inverse High Emphasis',
            props: {darkMode: true, variant: 'inverse'},
          },
          {
            label: 'Dark Mode Inverse Low Emphasis',
            props: {darkMode: true, emphasis: 'low', variant: 'inverse'},
          },
        ]}
      >
        {({darkMode, ...props}) => (
          <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
            <CountBadge {...props} />
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    );
  },
};
