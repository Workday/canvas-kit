import React from 'react';

import {Combobox, useComboboxModel} from '@workday/canvas-kit-react/combobox';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {px2rem} from '@workday/canvas-kit-styling';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Combobox',
  component: Combobox,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

export const ComboboxStates = {
  render: () => {
    return (
      <StaticStates>
        <ComponentStatesTable
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
          rowProps={[
            {
              label: 'Closed',
              props: {visibility: 'hidden'},
            },
            {
              label: 'Opened',
              props: {visibility: 'visible'},
            },
          ]}
        >
          {({visibility, darkMode, ...props}) => {
            // Do this work to make the test look correct

            const model = useComboboxModel({
              initialVisibility: visibility,
            });

            React.useLayoutEffect(() => {
              if (visibility === 'visible') {
                model.events.setWidth(model.state.inputRef.current.getBoundingClientRect().width);
              }
            }, [visibility, model.events, model.state.inputRef]);
            return (
              <TestCellContainer darkMode={darkMode}>
                <Combobox model={model} {...props}>
                  <Combobox.Input />
                  <Combobox.Menu.Popper>
                    {/* Portaled under `body`, so set the color mode on the card itself */}
                    <Combobox.Menu.Card data-color-mode={darkMode ? 'dark' : undefined}>
                      <Combobox.Menu.List cs={{maxHeight: px2rem(200)}}>
                        <Combobox.Menu.Item className="focus">Option 1</Combobox.Menu.Item>
                        <Combobox.Menu.Item>Option 2</Combobox.Menu.Item>
                        <Combobox.Menu.Item>Option 3</Combobox.Menu.Item>
                      </Combobox.Menu.List>
                    </Combobox.Menu.Card>
                  </Combobox.Menu.Popper>
                </Combobox>
              </TestCellContainer>
            );
          }}
        </ComponentStatesTable>
        <div style={{height: 110}} /* Leave room for the menu */ />
      </StaticStates>
    );
  },
};
