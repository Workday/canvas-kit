import {stateTableColumnProps} from '@workday/canvas-kit-react/button/stories/visual-testing/utils';
import {Pill} from '@workday/canvas-kit-react/pill';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../utils/storybook';
// @ts-ignore: Cannot find module error
import testAvatar from './examples/test-avatar.png';

export default {
  title: 'Testing/Indicators/Pill',
  component: Pill,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const ReadOnlyPillStates = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Default read only', props: {}},
          {label: 'With max width', props: {maxWidth: 200}},
        ]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({maxWidth, darkMode}) => {
          return (
            <TestCellContainer darkMode={darkMode}>
              <Pill variant="readOnly" maxWidth={maxWidth}>
                {maxWidth ? 'This is a super long te that should overflow' : 'PillLabel'}
              </Pill>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const PillStates = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={stateTableColumnProps}
        columnProps={[
          {label: 'With Icon (Light Mode)', props: {}},
          {label: 'With Icon (Dark Mode)', props: {darkMode: true}},
        ]}
      >
        {({darkMode, ...props}) => {
          return (
            <TestCellContainer darkMode={darkMode}>
              <Pill onClick={() => console.warn('clicked')} {...props}>
                <Pill.Icon aria-label="add" />
                <Pill.Label>Regina Skeltor</Pill.Label>
              </Pill>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const PillStatesAvatar = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={stateTableColumnProps}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
      >
        {({darkMode, ...props}) => {
          return (
            <TestCellContainer darkMode={darkMode}>
              <Pill onClick={() => console.warn('clicked')} {...props}>
                <Pill.Avatar name="Avatar" url={testAvatar} />
                <Pill.Label>Regina Skeltor</Pill.Label>
              </Pill>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const PillStatesCount = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={stateTableColumnProps}
        columnProps={[
          {label: 'With Count (Light Mode)', props: {count: true}},
          {label: 'With Count (Dark Mode)', props: {count: true, darkMode: true}},
        ]}
      >
        {({darkMode, ...props}) => {
          return (
            <TestCellContainer darkMode={darkMode}>
              <Pill onClick={() => console.warn('clicked')} {...props}>
                <Pill.Label>Shoes</Pill.Label>
                <Pill.Count>30</Pill.Count>
              </Pill>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const RemovablePillStates = () => {
  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Removable', props: {}},
          {label: 'With Avatar', props: {avatar: true}},
          {label: 'With Max Width', props: {maxWidth: 250}},
          {label: 'Removable (Dark Mode)', props: {darkMode: true}},
          {label: 'With Avatar (Dark Mode)', props: {avatar: true, darkMode: true}},
          {label: 'With Max Width (Dark Mode)', props: {maxWidth: 250, darkMode: true}},
        ]}
        columnProps={stateTableColumnProps}
      >
        {({avatar, maxWidth, darkMode, ...props}) => {
          return (
            <TestCellContainer darkMode={darkMode}>
              <Pill variant="removable" {...props}>
                {avatar && <Pill.Avatar name="Avatar" url={testAvatar} />}
                {maxWidth ? (
                  <Pill.Label>This is a super long text that should overflow</Pill.Label>
                ) : (
                  <Pill.Label>PillLabel</Pill.Label>
                )}
                <Pill.IconButton aria-label="Remove" {...props} />
              </Pill>
            </TestCellContainer>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};
