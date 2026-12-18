import {TertiaryButton} from '@workday/canvas-kit-react/button';
import {PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {playCircleIcon, relatedActionsVerticalIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer, customColorTheme} from '../../../../../utils/storybook';
import {stateTableColumnProps} from './utils';

export default {
  title: 'Testing/Buttons/Button/Tertiary Button',
  component: TertiaryButton,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const TertiaryButtonTest = ({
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
          <TertiaryButton {...props}>Tertiary</TertiaryButton>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

const TertiaryIconButtonTest = ({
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
          <TertiaryButton {...props} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const TertiaryButtonStates = {
  render: () => <TertiaryButtonTest />,
};
export const TertiaryIconButtonStates = {
  render: () => <TertiaryIconButtonTest />,
};

export const TertiaryButtonThemedStates = {
  render: () => <TertiaryButtonTest theme={{canvas: customColorTheme}} />,
};

export const TertiaryIconButtonThemedStates = {
  render: () => <TertiaryIconButtonTest theme={{canvas: customColorTheme}} />,
};

export const TertiaryButtonStatesInDarkMode = {
  render: () => <TertiaryButtonTest darkMode />,
};

export const TertiaryIconButtonStatesInDarkMode = {
  render: () => <TertiaryIconButtonTest darkMode />,
};
