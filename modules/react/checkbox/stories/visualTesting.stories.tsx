import * as React from 'react';

import {Checkbox} from '@workday/canvas-kit-react/checkbox';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';

import {TestCellContainer, customColorTheme} from '../../../../utils/storybook';

export default {
  title: 'Testing/Inputs/Checkbox',
  component: Checkbox,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const CheckboxTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps(
        {
          checked: [
            {value: true, label: 'Checked'},
            {value: false, label: 'Unchecked'},
          ],
          indeterminate: [
            {value: true, label: 'Indeterminate'},
            {value: false, label: ''},
          ],
          error: [
            {value: undefined, label: ''},
            {value: Checkbox.ErrorType.Caution, label: 'Caution'},
            {value: Checkbox.ErrorType.Error, label: 'Error'},
          ],
        },
        props => {
          if (props.indeterminate && !props.checked) {
            return false;
          }
          return true;
        }
      )}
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
          if (props.disabled && !['', 'hover'].includes(props.className)) {
            return false;
          }
          return true;
        }
      )}
    >
      {props => (
        <TestCellContainer darkMode={darkMode}>
          <Checkbox
            {...props}
            onChange={() => {}} // eslint-disable-line no-empty-function
            label="Checkbox"
          />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const CheckboxStates = () => <CheckboxTest />;

export const CheckboxStatesInDarkMode = () => <CheckboxTest darkMode />;

const InverseCheckboxTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps(
        {
          checked: [
            {value: true, label: 'Checked'},
            {value: false, label: 'Unchecked'},
          ],
          indeterminate: [
            {value: true, label: 'Indeterminate'},
            {value: false, label: ''},
          ],
          error: [
            {value: undefined, label: ''},
            {value: Checkbox.ErrorType.Caution, label: 'Caution'},
            {value: Checkbox.ErrorType.Error, label: 'Error'},
          ],
        },
        props => {
          if (props.indeterminate && !props.checked) {
            return false;
          }
          return true;
        }
      )}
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
          if (props.disabled && !['', 'hover'].includes(props.className)) {
            return false;
          }
          return true;
        }
      )}
    >
      {props => (
        <TestCellContainer variant="inverse" darkMode={darkMode}>
          <Checkbox
            {...props}
            onChange={() => {}} // eslint-disable-line no-empty-function
            variant="inverse"
            label="Checkbox"
          />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const InverseCheckboxStates = () => <InverseCheckboxTest />;

export const InverseCheckboxStatesInDarkMode = () => <InverseCheckboxTest darkMode />;

export const CheckboxThemedStates = () => <CheckboxStates />;
CheckboxThemedStates.parameters = {
  canvasProviderDecorator: {
    theme: customColorTheme,
  },
};

export const InverseCheckboxThemedStates = () => <InverseCheckboxStates />;
InverseCheckboxThemedStates.parameters = {
  canvasProviderDecorator: {
    theme: customColorTheme,
  },
};
