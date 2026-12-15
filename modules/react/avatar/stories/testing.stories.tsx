import React from 'react';

import {Avatar} from '@workday/canvas-kit-react/avatar';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {createStyles} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Indicators/Avatar',
  component: Avatar,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const AvatarStates = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Default',
            props: {variant: 'blue'},
          },
          {
            label: 'Amber',
            props: {variant: 'amber'},
          },
          {
            label: 'Teal',
            props: {variant: 'teal'},
          },
          {
            label: 'Purple',
            props: {variant: 'purple'},
          },
          {
            label: 'Magenta',
            props: {variant: 'magenta'},
          },
          {
            label: 'Green',
            props: {variant: 'green'},
          },
        ]}
      >
        {({variant, darkMode}) => {
          return (
            <TestCellContainer darkMode={darkMode} centerize>
              <Avatar variant={variant} name="John Doe" />
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};
