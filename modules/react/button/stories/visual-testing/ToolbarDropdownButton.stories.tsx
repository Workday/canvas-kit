import * as React from 'react';

import {ToolbarDropdownButton} from '@workday/canvas-kit-react/button';
import {PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {playCircleIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer, customColorTheme} from '../../../../../utils/storybook';
import {stateTableColumnProps} from './utils';

export default {
  title: 'Testing/Buttons/Button/Toolbar Dropdown Button',
  component: ToolbarDropdownButton,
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

const ToolbarDropdownButtonTest = ({
  darkMode,
  theme,
}: {
  theme?: PartialEmotionCanvasTheme;
  darkMode?: boolean;
}) => (
  <React.Fragment>
    <div>
      <h3>Default</h3>
      <StaticStates theme={theme}>
        <ComponentStatesTable rowProps={[{label: 'Default', props: {}}]} columnProps={columnProps}>
          {props => (
            <TestCellContainer darkMode={darkMode} centerize>
              <ToolbarDropdownButton
                icon={playCircleIcon}
                aria-label="Play"
                {...props}
                onChange={() => {}} // eslint-disable-line no-empty-function
              />
            </TestCellContainer>
          )}
        </ComponentStatesTable>
      </StaticStates>
    </div>
  </React.Fragment>
);

export const ToolbarDropdownButtonStates = {render: () => <ToolbarDropdownButtonTest />};

export const ToolbarDropdownButtonThemedStates = {
  render: () => <ToolbarDropdownButtonTest theme={{canvas: customColorTheme}} />,
};

export const ToolbarDropdownButtonStatesInDarkMode = {
  render: () => <ToolbarDropdownButtonTest darkMode />,
};
