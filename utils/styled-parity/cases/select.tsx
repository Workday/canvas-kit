import {fireEvent, render, screen} from '@testing-library/react';
import * as React from 'react';

import {FormField} from '@workday/canvas-kit-react/form-field';
import {Select} from '@workday/canvas-kit-react/select';

import type {ParityCase} from '../fingerprint';

const items = ['E-mail', 'Phone', 'Fax', 'Mail'];

const SelectExample = ({error, disabled}: {error?: 'error' | 'caution'; disabled?: boolean}) => (
  <FormField error={error}>
    <FormField.Label>Contact</FormField.Label>
    <FormField.Field>
      <Select items={items} nonInteractiveIds={['Fax']}>
        <FormField.Input as={Select.Input} disabled={disabled} />
        <Select.Popper>
          <Select.Card>
            <Select.List>
              {item => (
                <Select.Item aria-disabled={item === 'Fax' ? true : undefined}>{item}</Select.Item>
              )}
            </Select.List>
          </Select.Card>
        </Select.Popper>
      </Select>
    </FormField.Field>
  </FormField>
);

export const cases: Record<string, ParityCase> = {
  closed: () => {
    render(<SelectExample />);
  },
  open: () => {
    render(<SelectExample />);
    fireEvent.click(screen.getByRole('combobox'));
  },
  selected: () => {
    render(<SelectExample />);
    fireEvent.click(screen.getByRole('combobox'));
    fireEvent.click(screen.getByRole('option', {name: 'Phone'}));
  },
  error: () => {
    render(<SelectExample error="error" />);
  },
  caution: () => {
    render(<SelectExample error="caution" />);
  },
  disabled: () => {
    render(<SelectExample disabled />);
  },
};
