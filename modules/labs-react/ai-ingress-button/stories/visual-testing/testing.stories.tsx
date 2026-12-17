import {AIIngressButton} from '@workday/canvas-kit-labs-react/ai-ingress-button';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Labs/AI Ingress Button',
  component: AIIngressButton,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const AIIngressButtonTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: [
          {value: undefined, label: 'Default'},
          {value: 'inverse', label: 'Inverse'},
        ],
        toggled: [
          {value: false, label: 'Not Toggled'},
          {value: true, label: 'Toggled'},
        ],
      })}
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
        props => !props.disabled || !props.className || props.className === 'hover'
      )}
    >
      {props => (
        <TestCellContainer darkMode={darkMode} variant={props.variant} centerize>
          <AIIngressButton {...props} />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const AiIngressButtonStates = () => <AIIngressButtonTest />;

export const AiIngressButtonStatesInDarkMode = () => <AIIngressButtonTest darkMode />;
