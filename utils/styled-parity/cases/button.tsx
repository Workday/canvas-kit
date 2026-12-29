import {render} from '@testing-library/react';
import * as React from 'react';

import {
  DeleteButton,
  ExternalHyperlink,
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
  'external hyperlink variants and link types': () => {
    render(
      <>
        <ExternalHyperlink href="#default" iconLabel="Opens in a new window">
          Default
        </ExternalHyperlink>
        <ExternalHyperlink href="#inverse" variant="inverse" iconLabel="Opens in a new window">
          Inverse
        </ExternalHyperlink>
        <ExternalHyperlink href="#secondary" variant="secondary" iconLabel="Opens in a new window">
          Secondary
        </ExternalHyperlink>
        <ExternalHyperlink href="#inline" linkType="inline" iconLabel="Opens in a new window">
          Inline
        </ExternalHyperlink>
        <ExternalHyperlink
          href="#standalone"
          linkType="standalone"
          iconLabel="Opens in a new window"
        >
          Standalone
        </ExternalHyperlink>
      </>
    );
  },
  'external hyperlink without iconLabel and with overrides': () => {
    render(
      <>
        <ExternalHyperlink href="#unlabeled">No icon label</ExternalHyperlink>
        <ExternalHyperlink href="#overrides" target="_self" rel="author" className="custom">
          Overrides
        </ExternalHyperlink>
      </>
    );
  },
};
