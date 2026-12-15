import React from 'react';

import {PrimaryButton} from '@workday/canvas-kit-react/button';
import {PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {createStyles} from '@workday/canvas-kit-styling';
import {playCircleIcon, relatedActionsVerticalIcon} from '@workday/canvas-system-icons-web';
import {brand} from '@workday/canvas-tokens-web';

import {TestCellContainer, customColorTheme} from '../../../../../utils/storybook';
import {stateTableColumnProps} from './utils';

export default {
  title: 'Testing/Buttons/Button/Primary Button',
  component: PrimaryButton,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const customActionTheme = createStyles({
  [brand.action.base]: 'teal',
  [brand.action.accent]: 'white',
  [brand.action.dark]: 'hsla(180, 100%, 20%)',
  [brand.action.darkest]: 'hsla(180, 100%, 16%)',
});

const PrimaryButtonTest = ({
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
            {value: 'inverse', label: 'Inverse'},
          ],
          size: [
            {value: 'extraSmall', label: 'Extra Small'},
            {value: 'small', label: 'Small'},
            {value: 'medium', label: 'Medium'},
            {value: 'large', label: 'Large'},
          ],
          icon: [
            {value: undefined, label: ''},
            // We don't need a label here, because `iconPosition` provides it
            {value: playCircleIcon, label: ''},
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
        <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
          <PrimaryButton {...props}>Test</PrimaryButton>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

const PrimaryIconButtonTest = ({
  darkMode,
  theme,
}: {
  theme?: PartialEmotionCanvasTheme;
  darkMode?: boolean;
}) => (
  <StaticStates theme={theme}>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: [
          {value: undefined, label: ''},
          {value: 'inverse', label: 'Inverse'},
        ],
        size: [
          {value: 'extraSmall', label: 'Extra Small'},
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
        icon: [{value: relatedActionsVerticalIcon, label: ''}],
      })}
      columnProps={stateTableColumnProps}
    >
      {props => (
        <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
          <PrimaryButton {...props} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const PrimaryButtonStates = {
  render: () => <PrimaryButtonTest />,
};

export const PrimaryIconButtonStates = {
  render: () => <PrimaryIconButtonTest />,
};

export const PrimaryButtonThemedStates = {
  render: () => {
    return <PrimaryButtonTest theme={{canvas: customColorTheme}} />;
  },
};

export const PrimaryButtonThemedActionStates = {
  render: () => (
    <div className={customActionTheme}>
      <PrimaryButtonTest theme={{canvas: customColorTheme}} />
    </div>
  ),
};

export const PrimaryIconButtonThemedStates = {
  render: () => <PrimaryIconButtonTest theme={{canvas: customColorTheme}} />,
};

export const PrimaryButtonStatesInDarkMode = {
  render: () => <PrimaryButtonTest darkMode />,
};

export const PrimaryIconButtonStatesInDarkMode = {
  render: () => <PrimaryIconButtonTest darkMode />,
};
