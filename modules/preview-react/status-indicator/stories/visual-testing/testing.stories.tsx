import * as React from 'react';

import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {cloudArrowUpIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer} from '../../../../../utils/storybook';
import {StatusIndicator} from '../../index';

export default {
  title: 'Testing/Preview/Status Indicator',
  component: StatusIndicator,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const StatusIndicatorTest = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: [
          {value: 'info', label: 'Info'},
          {value: 'neutral', label: 'Neutral'},
          {value: 'caution', label: 'Caution'},
          {value: 'positive', label: 'Positive'},
          {value: 'critical', label: 'Critical'},
          {value: 'transparent', label: 'Transparent'},
        ],
        icon: [
          {value: undefined, label: ''},
          {value: cloudArrowUpIcon, label: 'With Icon'},
        ],
      })}
      columnProps={permutateProps({
        emphasis: [
          {value: 'low', label: 'Low Emphasis'},
          {value: 'high', label: 'High Emphasis'},
        ],
        darkMode: [
          {value: undefined, label: 'Light Mode'},
          {value: true, label: 'Dark Mode'},
        ],
      })}
    >
      {props => {
        const {emphasis, icon, variant, darkMode} = props;

        return (
          <TestCellContainer darkMode={darkMode}>
            <StatusIndicator emphasis={emphasis} variant={variant}>
              {icon && <StatusIndicator.Icon icon={icon} />}
              <StatusIndicator.Label>Lorem impsum dolor</StatusIndicator.Label>
            </StatusIndicator>
          </TestCellContainer>
        );
      }}
    </ComponentStatesTable>
  </StaticStates>
);

export const StatusIndicatorStates = () => <StatusIndicatorTest />;
