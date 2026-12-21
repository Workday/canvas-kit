import {render} from '@testing-library/react';
import * as React from 'react';

import {Banner} from '@workday/canvas-kit-react/banner';
import {infoIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  warning: () => {
    render(
      <Banner id="banner">
        <Banner.Icon />
        <Banner.Label>3 Warnings</Banner.Label>
        <Banner.ActionText />
      </Banner>
    );
  },
  error: () => {
    render(
      <Banner id="banner" hasError>
        <Banner.Icon />
        <Banner.Label>3 Errors</Banner.Label>
        <Banner.ActionText>Show details</Banner.ActionText>
      </Banner>
    );
  },
  sticky: () => {
    render(
      <Banner id="banner" isSticky>
        <Banner.Icon />
        <Banner.Label>3 Warnings</Banner.Label>
        <Banner.ActionText />
      </Banner>
    );
  },
  'custom icon and size': () => {
    render(
      <Banner id="banner">
        <Banner.Icon icon={infoIcon} size={24} />
        <Banner.Label>Information</Banner.Label>
      </Banner>
    );
  },
};
