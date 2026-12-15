import * as React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Radio, RadioGroup} from '@workday/canvas-kit-react/radio';
import {
  ComponentStatesTable,
  StaticStates,
  permutateProps,
} from '@workday/canvas-kit-react/testing';
import {cssVar} from '@workday/canvas-kit-styling';
import {system} from '@workday/canvas-tokens-web';

import {TestCellContainer, customColorTheme} from '../../../../utils/storybook';

export default {
  title: 'Testing/Inputs/Radio',
  component: RadioGroup,
  parameters: {
    chromatic: {
      disable: false,
    },
  },
};

const testGroup = (
  <FormField.Input as={RadioGroup} name="contact" value={'email'}>
    <Radio id="1" value="email" label="E-mail" />
    <Radio id="2" value="phone" label="Phone" />
    <Radio id="3" value="fax" label="Fax (disabled)" disabled={true} />
    <Radio
      id="4"
      value="mail"
      label="Mail (US Postal Service aka USPS), a longer than normal label"
    />
  </FormField.Input>
);

const RadioTest = ({darkMode}: {darkMode?: boolean}) => (
  <div>
    <h3>Radio</h3>
    <StaticStates>
      <ComponentStatesTable
        rowProps={permutateProps({
          checked: [
            {value: true, label: 'Checked'},
            {value: false, label: 'Unchecked'},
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
            <Radio
              {...props}
              onChange={() => {}} // eslint-disable-line no-empty-function
              label="Radio"
            />
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>

    <h3>Radio Group</h3>
    <StaticStates>
      <ComponentStatesTable
        rowProps={permutateProps({
          error: [
            {value: undefined, label: 'No Error'},
            {value: 'caution', label: 'Caution'},
            {value: 'error', label: 'Error'},
          ],
        })}
        columnProps={[
          {
            label: 'Left Label',
            props: {label: 'Contact', orientation: 'horizontalStart'},
          },
          {
            label: 'Top Label',
            props: {label: 'Contact'},
          },
        ]}
      >
        {props => (
          <TestCellContainer darkMode={darkMode}>
            <FormField as="fieldset" {...props}>
              <FormField.Label>{props.label}</FormField.Label>
              {props.orientation === 'horizontalStart' ? (
                <FormField.Field>
                  {testGroup}
                  {props.error && <FormField.Hint>hintText</FormField.Hint>}
                </FormField.Field>
              ) : (
                <>
                  <FormField.Field>
                    {testGroup}
                    {props.error && <FormField.Hint>hintText</FormField.Hint>}
                  </FormField.Field>
                </>
              )}
            </FormField>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
    <h3>Radio Group (grow)</h3>
    <StaticStates>
      <ComponentStatesTable
        rowProps={permutateProps({
          error: [
            {value: undefined, label: 'No Error'},
            {value: 'caution', label: 'Caution'},
            {value: 'error', label: 'Error'},
          ],
        })}
        columnProps={[
          {
            label: 'Grow',
            props: {label: 'Contact', grow: true},
          },
        ]}
      >
        {props => (
          <TestCellContainer darkMode={darkMode}>
            <FormField as="fieldset" {...props} cs={{width: props.grow ? '100%' : undefined}}>
              <FormField.Label>{props.label}</FormField.Label>
              {testGroup}
              {props.orientation === 'horizontal' && (
                <FormField.Field>
                  {testGroup} {props.error && <FormField.Hint>hintText</FormField.Hint>}
                </FormField.Field>
              )}
              {props.error && <FormField.Hint>hintText</FormField.Hint>}
            </FormField>
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>

    <h3>RadioGroup (wrapping)</h3>
    <TestCellContainer darkMode={darkMode}>
      <div
        style={{
          maxWidth: 480,
          display: 'flex',
          flexDirection: 'column',
          gap: cssVar(system.gap.lg),
        }}
      >
        <FormField orientation="horizontalStart" as="fieldset">
          <FormField.Label as="legend">
            Really long label. Really long label. Really long label. Really long label. Really long
            label. Really long label.
          </FormField.Label>
          {testGroup}
        </FormField>
        <FormField as="fieldset">
          <FormField.Label as="legend">
            Really long label. Really long label. Really long label. Really long label. Really long
            label. Really long label. Really long label. Really long label. Really long label.
            Really long label. Really long label. Really long label. Really long label. Really long
            label. Really long label. Really long label. Really long label. Really long label.
            Really long label. Really long label. Really long label. Really long label. Really long
            label. Really long label. Really long label. Really long label.
          </FormField.Label>
          {testGroup}
        </FormField>
      </div>
    </TestCellContainer>
  </div>
);

export const RadioStates = () => <RadioTest />;

export const RadioStatesInDarkMode = () => <RadioTest darkMode />;

const InverseRadioTest = ({darkMode}: {darkMode?: boolean}) => (
  <div>
    <StaticStates>
      <ComponentStatesTable
        rowProps={permutateProps({
          checked: [
            {value: true, label: 'Checked'},
            {value: false, label: 'Unchecked'},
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
            <Radio
              {...props}
              variant="inverse"
              onChange={() => {}} // eslint-disable-line no-empty-function
              label="Radio"
            />
          </TestCellContainer>
        )}
      </ComponentStatesTable>
    </StaticStates>
  </div>
);

export const InverseRadioStates = () => <InverseRadioTest />;

export const InverseRadioStatesInDarkMode = () => <InverseRadioTest darkMode />;

export const RadioThemedStates = () => <RadioStates />;
RadioThemedStates.parameters = {
  canvasProviderDecorator: {
    theme: customColorTheme,
  },
};

export const RadioInverseThemedStates = () => <InverseRadioStates />;
RadioInverseThemedStates.parameters = {
  canvasProviderDecorator: {
    theme: customColorTheme,
  },
};
