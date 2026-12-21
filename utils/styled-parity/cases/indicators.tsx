import {render} from '@testing-library/react';
import * as React from 'react';

import {StatusIndicator} from '@workday/canvas-kit-preview-react/status-indicator';
import {CountBadge} from '@workday/canvas-kit-react/badge';
import {LoadingDots} from '@workday/canvas-kit-react/loading-dots';
import {Skeleton} from '@workday/canvas-kit-react/skeleton';
import {checkCircleIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

export const cases: Record<string, ParityCase> = {
  'count badge': () => {
    render(
      <>
        <CountBadge count={5} />
        <CountBadge count={1000} limit={1000} emphasis="low" />
        <CountBadge count={12} variant="inverse" />
      </>
    );
  },
  'loading dots': () => {
    render(
      <>
        <LoadingDots />
        <LoadingDots variant="inverse" loadingDotColor="red" animationDurationMs="400ms" />
      </>
    );
  },
  skeleton: () => {
    render(
      <Skeleton aria-label="Loading content">
        <Skeleton.Header />
        <Skeleton.Text lineCount={3} />
        <Skeleton.Shape width={40} height={40} borderRadius={20} backgroundColor="gray" />
      </Skeleton>
    );
  },
  'status indicator': () => {
    render(
      <>
        <StatusIndicator variant="positive" emphasis="high">
          <StatusIndicator.Icon icon={checkCircleIcon} />
          <StatusIndicator.Label>Published</StatusIndicator.Label>
        </StatusIndicator>
        <StatusIndicator variant="blue">
          <StatusIndicator.Label>Deprecated variant</StatusIndicator.Label>
        </StatusIndicator>
      </>
    );
  },
};
