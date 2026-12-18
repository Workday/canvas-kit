import * as React from 'react';

import {ToolbarIconButton} from '@workday/canvas-kit-react/button';
import {PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {playCircleIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer, customColorTheme} from '../../../../../utils/storybook';
import {stateTableColumnProps} from './utils';

export default {
  title: 'Testing/Buttons/Button/Toolbar Icon Button',
  component: ToolbarIconButton,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const columnProps = [
  ...stateTableColumnProps,
  {label: 'Mirrored Icon ', props: {shouldMirrorIcon: true, disabled: false}},
];

const ToolbarIconButtonTest = ({
  darkMode,
  theme,
}: {
  theme?: PartialEmotionCanvasTheme;
  darkMode?: boolean;
}) => (
  <StaticStates theme={theme}>
    <ComponentStatesTable
      rowProps={[
        {label: 'Toggled Off', props: {toggled: false}},
        {label: 'Toggled On', props: {toggled: true}},
      ]}
      columnProps={columnProps}
    >
      {(props: any) => (
        <TestCellContainer darkMode={darkMode} centerize>
          <ToolbarIconButton
            icon={playCircleIcon}
            aria-label="Play"
            {...props}
            onChange={() => {}} // eslint-disable-line no-empty-function
          />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const ToolbarIconButtonStates = {render: () => <ToolbarIconButtonTest />};

export const ToolbarIconButtonThemedStates = {
  render: () => <ToolbarIconButtonTest theme={{canvas: customColorTheme}} />,
};

export const ToolbarIconButtonStatesInDarkMode = {
  render: () => <ToolbarIconButtonTest darkMode />,
};
