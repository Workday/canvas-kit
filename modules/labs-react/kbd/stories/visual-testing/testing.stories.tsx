import {KBD} from '@workday/canvas-kit-labs-react/kbd';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';

import {TestCellContainer} from '../../../../../utils/storybook';

export default {
  title: 'Testing/Labs/KBD',
  component: KBD,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const KBDTest = ({darkMode}: {darkMode?: boolean}) => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={permutateProps({
        variant: [
          {value: 'default', label: 'Default'},
          {value: 'plain', label: 'Plain'},
        ],
      })}
      columnProps={permutateProps({
        size: [
          {value: 'small', label: 'Small'},
          {value: 'medium', label: 'Medium'},
          {value: 'large', label: 'Large'},
        ],
      })}
    >
      {props => (
        <TestCellContainer darkMode={darkMode}>
          <KBD {...props}>
            <KBD.Item>⌘</KBD.Item>
            <KBD.Item>C</KBD.Item>
          </KBD>
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const KBDStates = () => <KBDTest />;

export const KBDStatesInDarkMode = () => <KBDTest darkMode />;
