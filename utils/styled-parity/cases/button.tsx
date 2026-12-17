import {render} from '@testing-library/react';
import * as React from 'react';

import {
  DeleteButton,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
} from '@workday/canvas-kit-react/button';
import {plusIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  'primary, secondary, tertiary and delete': () => {
    render(
      <>
        <PrimaryButton>Primary</PrimaryButton>
        <SecondaryButton>Secondary</SecondaryButton>
        <TertiaryButton>Tertiary</TertiaryButton>
        <DeleteButton>Delete</DeleteButton>
      </>
    );
  },
  disabled: () => {
    render(
      <>
        <PrimaryButton disabled>Primary</PrimaryButton>
        <SecondaryButton disabled>Secondary</SecondaryButton>
        <TertiaryButton disabled>Tertiary</TertiaryButton>
        <DeleteButton disabled>Delete</DeleteButton>
      </>
    );
  },
  'sizes and grow': () => {
    render(
      <>
        <PrimaryButton size="small">Small</PrimaryButton>
        <PrimaryButton size="medium">Medium</PrimaryButton>
        <PrimaryButton size="large">Large</PrimaryButton>
        <PrimaryButton grow>Grow</PrimaryButton>
      </>
    );
  },
  'inverse and icon positions': () => {
    render(
      <>
        <PrimaryButton variant="inverse">Inverse</PrimaryButton>
        <SecondaryButton variant="inverse">Inverse</SecondaryButton>
        <SecondaryButton icon={plusIcon}>Icon start</SecondaryButton>
        <SecondaryButton icon={plusIcon} iconPosition="end">
          Icon end
        </SecondaryButton>
      </>
    );
  },
  'icon only': () => {
    render(<TertiaryButton icon={plusIcon} aria-label="Add" />);
  },
};
