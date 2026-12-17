import {render} from '@testing-library/react';
import * as React from 'react';

import {Checkbox} from '@workday/canvas-kit-react/checkbox';

import type {ParityCase} from '../fingerprint';

const noop = () => undefined;

export const cases: Record<string, ParityCase> = {
  'unchecked and checked': () => {
    render(
      <>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" checked onChange={noop} />
      </>
    );
  },
  indeterminate: () => {
    render(<Checkbox label="Indeterminate" indeterminate checked onChange={noop} />);
  },
  disabled: () => {
    render(
      <>
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled checked" disabled checked onChange={noop} />
      </>
    );
  },
  error: () => {
    render(
      <>
        <Checkbox label="Error" error={Checkbox.ErrorType.Error} />
        <Checkbox label="Caution" error={Checkbox.ErrorType.Caution} />
      </>
    );
  },
  inverse: () => {
    render(
      <>
        <Checkbox label="Inverse" variant="inverse" />
        <Checkbox label="Inverse checked" variant="inverse" checked onChange={noop} />
      </>
    );
  },
};
