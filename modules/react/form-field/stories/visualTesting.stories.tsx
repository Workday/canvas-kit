import * as React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {TextInput} from '@workday/canvas-kit-react/text-input';

import {TestCellContainer, customColorTheme} from '../../../../utils/storybook';

export default {
  title: 'Testing/Inputs/Form Field',
  component: FormField,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const FormFieldTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={[
        {label: 'Required', props: {isRequired: true}},
        {label: 'Horizontal Start', props: {orientation: 'horizontalStart'}},
        {label: 'Grow', props: {grow: true}},
        {label: 'Horizontal End', props: {orientation: 'horizontalEnd'}},
      ]}
      columnProps={permutateProps({
        error: [
          {value: undefined, label: 'Default'},
          {value: 'caution', label: 'Caution'},
          {value: 'error', label: 'Error'},
        ],
      })}
    >
      {props => (
        <TestCellContainer darkMode={darkMode}>
          <FormField {...props}>
            <FormField.Label>Label</FormField.Label>
            <FormField.Field>
              <FormField.Input as={TextInput} />
              <FormField.Hint>Helpful text goes here.</FormField.Hint>
            </FormField.Field>
          </FormField>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const FormFieldStates = () => <FormFieldTest />;

export const FormFieldStatesInDarkMode = () => <FormFieldTest darkMode />;

export const FormFieldThemedStates = () => <FormFieldStates />;
FormFieldThemedStates.parameters = {
  canvasProviderDecorator: {
    theme: customColorTheme,
  },
};
