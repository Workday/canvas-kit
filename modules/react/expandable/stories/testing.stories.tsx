import {Meta} from '@storybook/react';

import {CanvasProvider} from '@workday/canvas-kit-react/common';
import {useDisclosureModel} from '@workday/canvas-kit-react/disclosure';
import {Expandable} from '@workday/canvas-kit-react/expandable';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Containers/Expandable',
  component: Expandable,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const StartIcon = () => {
  const model = useDisclosureModel();

  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'No Avatar', props: {}},
          {label: 'Avatar', props: {avatar: true}},
          {label: 'Depth', props: {depth: system.depth[3]}},
          {label: 'RTL', props: {dir: 'rtl'}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Closed',
            props: {visibility: 'hidden', id: '1'},
          },
          {
            label: 'Opened',
            props: {visibility: 'visible', id: '1'},
          },
        ]}
      >
        {props => {
          const state = {visibility: props.visibility, id: props.id};

          return (
            <CanvasProvider dir={props?.dir}>
              <TestCellContainer darkMode={props.darkMode}>
                <Expandable model={{...model, state}} cs={{boxShadow: props.depth}}>
                  <Expandable.Target headingLevel="h2">
                    <Expandable.Icon iconPosition="start" />
                    {props.avatar && <Expandable.Avatar name="Logan McNeil" />}
                    <Expandable.Title>Hello</Expandable.Title>
                  </Expandable.Target>
                  <Expandable.Content>Content</Expandable.Content>
                </Expandable>
              </TestCellContainer>
            </CanvasProvider>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const EndIcon = () => {
  const model = useDisclosureModel();

  return (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'No Avatar', props: {}},
          {label: 'Avatar', props: {avatar: true}},
          {label: 'Depth', props: {depth: system.depth[3]}},
          {label: 'RTL', props: {dir: 'rtl'}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
        columnProps={[
          {
            label: 'Closed',
            props: {visibility: 'hidden', id: '1'},
          },
          {
            label: 'Opened',
            props: {visibility: 'visible', id: '1'},
          },
        ]}
      >
        {props => {
          const state = {visibility: props.visibility, id: props.id};

          return (
            <CanvasProvider dir={props?.dir}>
              <TestCellContainer darkMode={props.darkMode}>
                <Expandable model={{...model, state}} cs={{boxShadow: props.depth}}>
                  <Expandable.Target headingLevel="h3">
                    {props?.avatar && <Expandable.Avatar name="Logan McNeil" />}
                    <Expandable.Title>Hello</Expandable.Title>
                    <Expandable.Icon iconPosition="end" />
                  </Expandable.Target>
                  <Expandable.Content>Content</Expandable.Content>
                </Expandable>
              </TestCellContainer>
            </CanvasProvider>
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  );
};
