import * as React from 'react';

import {ErrorType, PartialEmotionCanvasTheme} from '@workday/canvas-kit-react/common';
import {FormField} from '@workday/canvas-kit-react/form-field';
import {Select, useSelectModel} from '@workday/canvas-kit-react/select';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {createStyles, px2rem} from '@workday/canvas-kit-styling';

import {TestCellContainer, customColorTheme} from '../../../../utils/storybook';

export default {
  title: 'Testing/Inputs/Select',
  component: Select,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const options = [
  {id: 'E-mail', data: {textValue: 'foo'}},
  {id: 'Phone'},
  {id: 'Fax (disabled)', disabled: true},
  {id: 'Mail'},
  {id: 'Mobile Phone'},
  {
    id: 'The Ontologically Anthropocentric Sensory Immersive Simulation',
    disabled: false,
  },
];

const disabledItems = options.filter(item => item.disabled === true).map(item => item.id);

export const SelectStates = ({theme}: {theme?: PartialEmotionCanvasTheme}) => {
  const model = useSelectModel({
    items: options,
    nonInteractiveIds: disabledItems,
  });
  return (
    <StaticStates theme={theme}>
      <ComponentStatesTable
        rowProps={[
          {label: 'Default', props: {}},
          {label: 'Caution', props: {error: ErrorType.Caution}},
          {label: 'Error', props: {error: ErrorType.Error}},
          {label: 'Default (Dark Mode)', props: {darkMode: true}},
          {label: 'Caution (Dark Mode)', props: {error: ErrorType.Caution, darkMode: true}},
          {label: 'Error (Dark Mode)', props: {error: ErrorType.Error, darkMode: true}},
        ]}
        columnProps={permutateProps(
          {
            className: [
              {label: 'Default', value: ''},
              {label: 'Hover', value: 'hover'},
              {label: 'Focus', value: 'focus'},
              {label: 'Focus Hover', value: 'focus hover'},
              {label: 'Active', value: 'active'},
              {label: 'Active Hover', value: 'active hover'},
            ],
            disabled: [
              {label: '', value: false},
              {label: 'Disabled', value: true},
            ],
          },
          props => {
            return !props.disabled || !props.className || props.className === 'hover';
          }
        )}
      >
        {({darkMode, ...props}) => (
          <TestCellContainer darkMode={darkMode}>
            <FormField>
              <FormField.Label>Contact</FormField.Label>
              <Select model={model}>
                <FormField.Input as={Select.Input} {...props} id="contact-select" />
                <Select.Popper>
                  <Select.Card cs={{maxHeight: px2rem(200)}}>
                    {model.state.items.length > 0 && (
                      <Select.List>
                        {item => {
                          return (
                            <Select.Item aria-disabled={item.disabled ? item.disabled : undefined}>
                              {item.id}
                            </Select.Item>
                          );
                        }}
                      </Select.List>
                    )}
                  </Select.Card>
                </Select.Popper>
              </Select>
            </FormField>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  );
};

export const StandaloneDisabledSelect = () => (
  <StaticStates>
    <TestCellContainer>
      <Select items={options}>
        <Select.Input disabled aria-label="Contact" />
      </Select>
    </TestCellContainer>
    <TestCellContainer darkMode>
      <Select items={options}>
        <Select.Input disabled aria-label="Contact" />
      </Select>
    </TestCellContainer>
  </StaticStates>
);

const customTheme = createStyles({
  '--cnvs-brand-primary-base': 'purple',
  '--cnvs-brand-primary-accent': 'turquoise',
  '--cnvs-brand-focus': 'turquoise',
  '--cnvs-brand-alert-inner': 'coral',
  '--cnvs-brand-error-inner': 'crimson',
  '--cnvs-brand-success-base': 'aquamarine',
  '--cnvs-brand-neutral-base': 'gray',
});

const SelectOpenMenuCell = ({
  darkMode,
  className,
  open,
  ...props
}: {
  darkMode?: boolean;
  open?: boolean;
  className?: React.HTMLAttributes<HTMLDivElement>['className'];
  error?: ErrorType;
}) => {
  // Each cell needs its own model. A shared model has one `targetRef`, so every open menu would
  // anchor to the same input and stack on top of the others.
  const model = useSelectModel({
    items: options,
    nonInteractiveIds: disabledItems,
    initialVisibility: open ? 'visible' : 'hidden',
  });
  return (
    <TestCellContainer darkMode={darkMode}>
      <FormField>
        <FormField.Label>Contact</FormField.Label>
        <Select model={model}>
          <FormField.Input as={Select.Input} {...props} />
          <Select.Popper>
            {/* The popper portals under `body`, so it doesn't inherit the color mode from `TestCellContainer`. We set it on the card. */}
            {/* We are only adding the custom theme via class name for testing purposes. Custom themes should be set on the :root element in CSS using CSS variables */}
            <Select.Card
              cs={{maxHeight: px2rem(200)}}
              className={className}
              data-color-mode={darkMode ? 'dark' : undefined}
            >
              {!!model.state.items.length && (
                <Select.List>
                  {item => (
                    <Select.Item aria-disabled={item.disabled ? item.disabled : undefined}>
                      {item.id}
                    </Select.Item>
                  )}
                </Select.List>
              )}
            </Select.Card>
          </Select.Popper>
        </Select>
      </FormField>
    </TestCellContainer>
  );
};

export const SelectOpenMenuStates = (selectProps: {
  className?: React.HTMLAttributes<HTMLDivElement>['className'];
}) => (
  <div style={{height: 400}}>
    <StaticStates>
      <ComponentStatesTable
        rowProps={[
          {label: 'Light Mode', props: {}},
          {label: 'Dark Mode', props: {darkMode: true}},
        ]}
        columnProps={[
          {label: 'Default', props: {}},
          {label: 'Caution', props: {error: ErrorType.Caution}},
          {label: 'Error', props: {error: ErrorType.Error}},
        ]}
      >
        {({darkMode, error}) => {
          // Only the first light cell and the last dark cell are open
          const open = (!darkMode && !error) || (darkMode && error === ErrorType.Error);
          return (
            <SelectOpenMenuCell
              darkMode={darkMode}
              error={error}
              open={open}
              className={selectProps.className}
            />
          );
        }}
      </ComponentStatesTable>
    </StaticStates>
  </div>
);
