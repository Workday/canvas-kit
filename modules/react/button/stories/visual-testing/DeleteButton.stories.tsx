import React from 'react';

import {DeleteButton} from '@workday/canvas-kit-react/button';
import {PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {trashIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer, customColorTheme} from '../../../../../utils/storybook';
import {stateTableColumnProps} from './utils';

export default {
  title: 'Testing/Buttons/Button/Delete Button',
  component: DeleteButton,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const DeleteButtonTest = ({
  darkMode,
  theme,
}: {
  theme?: PartialEmotionCanvasTheme;
  darkMode?: boolean;
}) => (
  <StaticStates theme={theme}>
    <ComponentStatesTable
      rowProps={permutateProps(
        {
          variant: [
            {value: undefined, label: ''},
            {value: 'outline', label: 'Outline'},
          ],
          size: [
            {value: 'extraSmall', label: 'Extra Small'},
            {value: 'small', label: 'Small'},
            {value: 'medium', label: 'Medium'},
            {value: 'large', label: 'Large'},
          ],
          icon: [
            {value: undefined, label: ''},
            {value: trashIcon, label: ''},
          ],
          iconPosition: [
            {value: undefined, label: ''},
            {value: 'start', label: '& Left Icon'},
            {value: 'end', label: '& Right Icon'},
          ],
        },
        // Filter out permutations where `iconPosition` is provided and not `icon`, and vice versa
        props => (props.iconPosition && props.icon) || (!props.icon && !props.iconPosition)
      )}
      columnProps={stateTableColumnProps}
    >
      {props => (
        <TestCellContainer darkMode={darkMode} centerize>
          <DeleteButton {...props}>Test</DeleteButton>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const DeleteButtonStates = {
  render: () => <DeleteButtonTest />,
};

export const DeleteButtonThemedStates = {
  render: () => <DeleteButtonTest theme={{canvas: customColorTheme}} />,
};

export const DeleteButtonStatesInDarkMode = {
  render: () => <DeleteButtonTest darkMode />,
};
