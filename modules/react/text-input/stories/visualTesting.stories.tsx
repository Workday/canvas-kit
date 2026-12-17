import {TertiaryButton} from '@workday/canvas-kit-react/button';
import {
  CanvasProvider,
  CanvasProviderTheme,
  PartialCanvasTheme,
} from '@workday/canvas-kit-react/common';
import {SystemIcon} from '@workday/canvas-kit-react/icon';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {InputGroup, TextInput} from '@workday/canvas-kit-react/text-input';
import {px2rem} from '@workday/canvas-kit-styling';
import {searchIcon, xSmallIcon} from '@workday/canvas-system-icons-web';
import {system} from '@workday/canvas-tokens-web';

import {
  TestCellContainer,
  customColorTheme,
  toCanvasProviderTheme,
} from '../../../../utils/storybook';

type VisualTestingTheme = PartialCanvasTheme | CanvasProviderTheme;

export default {
  title: 'Testing/Inputs/Text Input',
  component: TextInput,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const TextInputTest = ({darkMode, theme}: {darkMode?: boolean; theme?: VisualTestingTheme}) => (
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
            {value: TextInput.ErrorType.Caution, label: 'Caution'},
            {value: TextInput.ErrorType.Error, label: 'Error'},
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
          <TextInput
            {...props}
            cs={{minWidth: px2rem(60), width: px2rem(100)}}
            onChange={() => {}} // eslint-disable-line no-empty-function
          />
        </TestCellContainer>
      )}
    </ComponentStatesTable>
  </StaticStates>
);

export const TextInputStates = ({theme}: {theme?: VisualTestingTheme} = {}) => (
  <TextInputTest theme={theme} />
);

export const TextInputThemedStates = () => <TextInputStates theme={customColorTheme} />;

export const TextInputStatesInDarkMode = () => <TextInputTest darkMode />;

export const InputGroupStates = () => (
  <StaticStates>
    <ComponentStatesTable
      rowProps={[
        {
          label: 'Start',
          props: {
            start: [
              <InputGroup.InnerStart>
                <SystemIcon icon={searchIcon} size="sm" />
              </InputGroup.InnerStart>,
            ],
          },
        },
        {
          label: 'End',
          props: {
            end: [
              <InputGroup.InnerEnd>
                <TertiaryButton role="presentation" icon={xSmallIcon} size="small" tabIndex={-1} />
              </InputGroup.InnerEnd>,
            ],
          },
        },
        {
          label: 'Both',
          props: {
            start: [
              <InputGroup.InnerStart>
                <SystemIcon icon={searchIcon} size="sm" />
              </InputGroup.InnerStart>,
            ],
            end: [
              <InputGroup.InnerEnd>
                <TertiaryButton role="presentation" icon={xSmallIcon} size="small" tabIndex={-1} />
              </InputGroup.InnerEnd>,
            ],
          },
        },
        {
          label: 'Multiple',
          props: {
            start: [
              <InputGroup.InnerStart>
                <span>1</span>
              </InputGroup.InnerStart>,
              <InputGroup.InnerStart>
                <span>2</span>
              </InputGroup.InnerStart>,
              <InputGroup.InnerStart>
                <span>3</span>
              </InputGroup.InnerStart>,
            ],
            end: [
              <InputGroup.InnerEnd>
                <span>4</span>
              </InputGroup.InnerEnd>,
              <InputGroup.InnerEnd>
                <span>5</span>
              </InputGroup.InnerEnd>,
              <InputGroup.InnerEnd>
                <span>6</span>
              </InputGroup.InnerEnd>,
            ],
          },
        },
        {
          label: 'ClearButton w/ value',
          props: {
            placeholder: 'Placeholder',
            value: 'Some Value',
            start: [],
            end: [
              <InputGroup.InnerEnd>
                <InputGroup.ClearButton />
              </InputGroup.InnerEnd>,
            ],
          },
        },
        {
          label: 'ClearButton w/o value',
          props: {
            placeholder: '',
            value: '',
            start: [],
            end: [
              <InputGroup.InnerEnd>
                <InputGroup.ClearButton />
              </InputGroup.InnerEnd>,
            ],
          },
        },
        {
          label: 'Variable Width',
          props: {
            end: [
              <InputGroup.InnerEnd width="10px" cs={{background: system.color.surface.info.strong}}>
                <span>1</span>
              </InputGroup.InnerEnd>,
              <InputGroup.InnerEnd
                width="20px"
                cs={{background: system.color.surface.warning.strong}}
              >
                <span>2</span>
              </InputGroup.InnerEnd>,
              <InputGroup.InnerEnd
                width="30px"
                cs={{background: system.color.surface.success.strong}}
              >
                <span>3</span>
              </InputGroup.InnerEnd>,
            ],
          },
        },
      ]}
      columnProps={[
        {label: 'LTR', props: {dir: 'ltr'}},
        {label: 'RTL', props: {dir: 'rtl'}},
        {label: 'LTR Dark Mode', props: {dir: 'ltr', darkMode: true}},
        {label: 'RTL Dark Mode', props: {dir: 'rtl', darkMode: true}},
      ]}
    >
      {({value, placeholder, darkMode, ...props}) => (
        <CanvasProvider dir={props.dir}>
          <TestCellContainer darkMode={darkMode}>
            <InputGroup cs={{width: px2rem(300), justifyContent: 'end'}}>
              {props.start}
              <InputGroup.Input
                placeholder={placeholder}
                value={value ?? 'Very Long Text. Very Long Text. Very Long Text.'}
              />
              {props.end}
            </InputGroup>
          </TestCellContainer>
        </CanvasProvider>
      )}
    </ComponentStatesTable>
  </StaticStates>
);
