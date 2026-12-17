import {CanvasProviderTheme} from '@workday/canvas-kit-react/common';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {TextArea} from '@workday/canvas-kit-react/text-area';

import {
  TestCellContainer,
  customNumericalTheme,
  toCanvasProviderTheme,
} from '../../../../utils/storybook';

export default {
  title: 'Testing/Inputs/Text Area',
  component: TextArea,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const TextAreaTest = ({darkMode, theme}: {darkMode?: boolean; theme?: CanvasProviderTheme}) => (
  <StaticStates theme={toCanvasProviderTheme(theme)}>
    <ComponentStatesTable
      rowProps={permutateProps(
        {
          value: [
            {value: 'Input value', label: 'With Value'},
            {value: '', label: 'No Value'},
          ],
          placeholder: [{value: 'Placeholder', label: 'Placeholder'}],
          error: [
            {value: undefined, label: ''},
            {value: TextArea.ErrorType.Caution, label: 'Caution'},
            {value: TextArea.ErrorType.Error, label: 'Error'},
          ],
        },
        props => {
          if (props.value === '' && !props.placeholder) {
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
          <TextArea
            {...props}
            style={{minWidth: 60, width: 100}}
            onChange={() => {}} // eslint-disable-line no-empty-function
          />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const TextAreaStates = ({theme}: {theme?: CanvasProviderTheme} = {}) => (
  <TextAreaTest theme={theme} />
);

export const TextAreaThemedStates = () => <TextAreaStates theme={customNumericalTheme} />;

export const TextAreaStatesInDarkMode = () => <TextAreaTest darkMode />;
