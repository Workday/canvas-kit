import {act, fireEvent, render, screen} from '@testing-library/react';
import * as React from 'react';

import {TertiaryButton} from '@workday/canvas-kit-react/button';
import {Tooltip} from '@workday/canvas-kit-react/tooltip';
import {xIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

const showDelay = 300;

/** Hovers the target and waits out the tooltip's show delay. */
const openTooltip = (target: HTMLElement) => {
  vi.useFakeTimers();
  fireEvent.mouseEnter(target);
  act(() => {
    vi.advanceTimersByTime(showDelay);
  });
  vi.useRealTimers();
};

export const cases: Record<string, ParityCase> = {
  closed: () => {
    render(
      <Tooltip title="Close">
        <TertiaryButton icon={xIcon} aria-label="Close" />
      </Tooltip>
    );
  },
  open: () => {
    render(
      <Tooltip title="Close">
        <TertiaryButton icon={xIcon} aria-label="Close" />
      </Tooltip>
    );
    openTooltip(screen.getByRole('button'));
  },
  'open alt': () => {
    render(
      <Tooltip title="Close" variant="alt">
        <TertiaryButton icon={xIcon} aria-label="Close" />
      </Tooltip>
    );
    openTooltip(screen.getByRole('button'));
  },
  'open description': () => {
    render(
      <Tooltip title="Closes the dialog" type="description">
        <TertiaryButton icon={xIcon} aria-label="Close" />
      </Tooltip>
    );
    openTooltip(screen.getByRole('button'));
  },
};
