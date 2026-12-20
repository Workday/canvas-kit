import React from 'react';

import {ActionBar} from '@workday/canvas-kit-react/action-bar';
import {PrimaryButton, SecondaryButton} from '@workday/canvas-kit-react/button';
import {ComponentStatesTable, StaticStates} from '@workday/canvas-kit-react/testing';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';
import {editIcon, trashIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Buttons/ActionBar',
  component: ActionBar,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

type MyActionItem = {
  id: string;
  text: React.ReactNode;
};

const containerStyle = createStyles({
  background: system.color.bg.alt.default,
  position: 'relative',
  height: px2rem(120),
  marginBlockEnd: px2rem(12),
  color: system.color.fg.default,
});

export const ActionBarStates = {
  render: () => (
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'With Absolute Positioning', props: {position: 'absolute'}},
          {label: 'With Relative Positioning', props: {position: 'relative'}},
        ]}
        columnProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {dataColorMode: 'dark'}},
        ]}
      >
        {({dataColorMode, ...props}) => (
          <div data-color-mode={dataColorMode} className={containerStyle}>
            <p style={{padding: px2rem(12)}}>Outer Block</p>
            <ActionBar>
              <ActionBar.List {...props}>
                <PrimaryButton>First Action</PrimaryButton>
                <SecondaryButton>Second Action</SecondaryButton>
              </ActionBar.List>
            </ActionBar>
          </div>
        )}
      </ComponentStatesTable>
    </StaticStates>
  ),
};

const ActionBarIconOnlyTest = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={[
        {label: 'Icon-only items', props: {}},
        {label: 'Icon-only items (small)', props: {size: 'small'}},
      ]}
      columnProps={[
        {label: 'Light Mode', props: {}},
        {label: 'Dark Mode', props: {darkMode: true}},
      ]}
    >
      {({darkMode, size}) => (
        <TestCellContainer darkMode={darkMode}>
          <ActionBar>
            <ActionBar.List position="relative">
              <ActionBar.Item icon={editIcon} aria-label="Edit" size={size} />
              <ActionBar.Item icon={trashIcon} aria-label="Delete" size={size} />
            </ActionBar.List>
          </ActionBar>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const ActionBarIconOnlyStates = {
  render: () => <ActionBarIconOnlyTest />,
};

export const ActionBarWithOverflowMenuStates = {
  render: () => {
    const [items] = React.useState<MyActionItem[]>([
      {id: 'first', text: 'First'},
      {id: 'second', text: 'Second'},
      {id: 'third', text: 'Third'},
      {id: 'fourth', text: 'Fourth'},
      {id: 'fifth', text: 'Fifth'},
    ]);

    return (
      <StaticStates>
        <ComponentStatesTable
          rowProps={[
            {label: 'Default Action Bar', props: {}},
            {label: 'Default Action Bar (400px width container)', props: {containerWidth: 400}},
            {
              label: 'Default Action Bar (280px width container)',
              props: {containerWidth: 280},
            },
            {
              label: 'Minimum Visible Items (as 1 button)',
              props: {maximumVisible: 1},
            },
            {
              label: 'Custom Number Visible Items (as 4 button)',
              props: {maximumVisible: 2},
            },
            {
              label: 'Maximum Visible Items (as 5 buttons)',
              props: {maximumVisible: items.length, containerWidth: 560},
            },
            {
              label: 'Maximum Visible Items (400px width)',
              props: {maximumVisible: items.length, containerWidth: 400},
            },
            {
              label: 'Maximum Visible Items (280px width)',
              props: {maximumVisible: items.length, containerWidth: 280},
            },
          ]}
          columnProps={[
            {label: 'Light Mode', props: {}},
            {label: 'Dark Mode', props: {darkMode: true}},
          ]}
        >
          {({darkMode, containerWidth, maximumVisible}) => (
            <TestCellContainer darkMode={darkMode}>
              <ActionBar items={items} maximumVisible={maximumVisible}>
                <ActionBar.List
                  position="relative"
                  overflowButton={<ActionBar.OverflowButton aria-label="More actions" />}
                  cs={{width: px2rem(containerWidth)}}
                >
                  {(item: MyActionItem, index: number) => (
                    <ActionBar.Item as={index === 0 ? PrimaryButton : undefined}>
                      {item.text}
                    </ActionBar.Item>
                  )}
                </ActionBar.List>
                <ActionBar.Menu.Popper>
                  <ActionBar.Menu.Card cs={{maxWidth: px2rem(300), maxHeight: px2rem(200)}}>
                    <ActionBar.Menu.List>
                      {(item: MyActionItem) => (
                        <ActionBar.Menu.Item>{item.text}</ActionBar.Menu.Item>
                      )}
                    </ActionBar.Menu.List>
                  </ActionBar.Menu.Card>
                </ActionBar.Menu.Popper>
              </ActionBar>
            </TestCellContainer>
          )}
        </ComponentStatesTable>
      </StaticStates>
    );
  },
};
