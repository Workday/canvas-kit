import React from 'react';

import {SegmentedControl} from '@workday/canvas-kit-react/segmented-control';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {gridIcon, listDetailIcon, listViewIcon} from '@workday/canvas-system-icons-web';

import {TestCellContainer} from '../../../../utils/storybook';

export default {
  title: 'Testing/Buttons/Segmented Control',
  component: SegmentedControl,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const stateTableColumnProps = [
  {label: 'Default ', props: {}},
  {label: 'Default Disabled', props: {disabled: true}},
  {label: 'Hover ', props: {itemProps: {className: 'hover'}}},
  {label: 'Hover Disabled', props: {disabled: true, itemProps: {className: 'hover'}}},
  {label: 'Focus ', props: {itemProps: {className: 'focus'}}},
  {label: 'Focus Hover ', props: {itemProps: {className: 'focus hover'}}},
  {label: 'Active/Pressed', props: {itemProps: {className: 'active'}}},
];

const IconOnlyHorizontalStatesTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: [
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
        initialValue: [
          {value: 'table', label: ' with first item selected'},
          {value: 'list', label: ' with second item selected'},
          {value: 'detail', label: ' with third item selected'},
        ],
      })}
      columnProps={stateTableColumnProps}
    >
      {({itemProps, ...props}) => (
        <TestCellContainer darkMode={darkMode}>
          <SegmentedControl shouldSelect={() => false} {...props}>
            <SegmentedControl.List aria-label="View type">
              <SegmentedControl.Item
                data-id="table"
                icon={gridIcon}
                tooltipProps={{title: 'Table'}}
              />
              <SegmentedControl.Item
                data-id="list"
                icon={listViewIcon}
                tooltipProps={{title: 'List'}}
                {...itemProps}
              />
              <SegmentedControl.Item
                data-id="detail"
                icon={listDetailIcon}
                tooltipProps={{title: 'Detail'}}
              />
            </SegmentedControl.List>
          </SegmentedControl>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const IconOnlyHorizontalStates = {
  render: () => <IconOnlyHorizontalStatesTest />,
};

export const IconOnlyHorizontalStatesInDarkMode = {
  render: () => <IconOnlyHorizontalStatesTest darkMode />,
};

const IconOnlyVerticalStatesTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: [
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
        initialValue: [
          {value: 'table', label: ' with first item selected'},
          {value: 'list', label: ' with second item selected'},
          {value: 'detail', label: ' with third item selected'},
        ],
      })}
      columnProps={stateTableColumnProps}
    >
      {({itemProps, ...props}) => (
        <TestCellContainer darkMode={darkMode}>
          <SegmentedControl shouldSelect={() => false} orientation="vertical" {...props}>
            <SegmentedControl.List aria-label="View type">
              <SegmentedControl.Item
                data-id="table"
                icon={gridIcon}
                tooltipProps={{title: 'Table'}}
              />
              <SegmentedControl.Item
                data-id="list"
                icon={listViewIcon}
                tooltipProps={{title: 'List'}}
                {...itemProps}
              />
              <SegmentedControl.Item
                data-id="detail"
                icon={listDetailIcon}
                tooltipProps={{title: 'Detail'}}
              />
            </SegmentedControl.List>
          </SegmentedControl>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const IconOnlyVerticalStates = {
  render: () => <IconOnlyVerticalStatesTest />,
};

export const IconOnlyVerticalStatesInDarkMode = {
  render: () => <IconOnlyVerticalStatesTest darkMode />,
};

const TextAndIconStatesTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: [
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
        initialValue: [
          {value: 'table', label: ' with first item selected'},
          {value: 'list', label: ' with second item selected'},
          {value: 'detail', label: ' with third item selected'},
        ],
      })}
      columnProps={stateTableColumnProps}
    >
      {({itemProps, ...props}) => (
        <TestCellContainer darkMode={darkMode}>
          <SegmentedControl shouldSelect={() => false} {...props}>
            <SegmentedControl.List aria-label="View type">
              <SegmentedControl.Item data-id="table" icon={gridIcon}>
                Table
              </SegmentedControl.Item>
              <SegmentedControl.Item data-id="list" icon={listViewIcon} {...itemProps}>
                List
              </SegmentedControl.Item>
              <SegmentedControl.Item data-id="detail" icon={listDetailIcon}>
                Detail
              </SegmentedControl.Item>
            </SegmentedControl.List>
          </SegmentedControl>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const TextAndIconStates = {
  render: () => <TextAndIconStatesTest />,
};

export const TextAndIconStatesInDarkMode = {
  render: () => <TextAndIconStatesTest darkMode />,
};

const TextOnlyStatesTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        size: [
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
        initialValue: [
          {value: 'table', label: ' with first item selected'},
          {value: 'list', label: ' with second item selected'},
          {value: 'detail', label: ' with third item selected'},
        ],
      })}
      columnProps={stateTableColumnProps}
    >
      {({itemProps, ...props}) => (
        <TestCellContainer darkMode={darkMode}>
          <SegmentedControl shouldSelect={() => false} {...props}>
            <SegmentedControl.List aria-label="View type">
              <SegmentedControl.Item data-id="table">Table</SegmentedControl.Item>
              <SegmentedControl.Item data-id="list" {...itemProps}>
                List
              </SegmentedControl.Item>
              <SegmentedControl.Item data-id="detail">Detail</SegmentedControl.Item>
            </SegmentedControl.List>
          </SegmentedControl>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const TextOnlyStates = {
  render: () => <TextOnlyStatesTest />,
};

export const TextOnlyStatesInDarkMode = {
  render: () => <TextOnlyStatesTest darkMode />,
};
