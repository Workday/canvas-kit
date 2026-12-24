import {render} from '@testing-library/react';
import * as React from 'react';

import {InformationHighlight} from '@workday/canvas-kit-react/information-highlight';
import {infoIcon} from '@workday/canvas-system-icons-web';

import type {ParityCase} from '../fingerprint';

const Parts = () => (
  <>
    <InformationHighlight.Icon />
    <InformationHighlight.Heading>Heading</InformationHighlight.Heading>
    <InformationHighlight.Body>Body</InformationHighlight.Body>
    <InformationHighlight.Link href="#link">Link</InformationHighlight.Link>
  </>
);

export const cases: Record<string, ParityCase> = {
  default: () => {
    render(
      <InformationHighlight>
        <Parts />
      </InformationHighlight>
    );
  },
  'variants and emphasis': () => {
    render(
      <>
        <InformationHighlight variant="informational" emphasis="high">
          <Parts />
        </InformationHighlight>
        <InformationHighlight variant="caution">
          <Parts />
        </InformationHighlight>
        <InformationHighlight variant="critical" emphasis="high">
          <Parts />
        </InformationHighlight>
      </>
    );
  },
  'action at the end and custom icon': () => {
    render(
      <InformationHighlight actionPlacement="end">
        <InformationHighlight.Icon icon={infoIcon} size="lg" />
        <InformationHighlight.Heading size="medium">Heading</InformationHighlight.Heading>
        <InformationHighlight.Body>Body</InformationHighlight.Body>
        <InformationHighlight.Link href="#link">Link</InformationHighlight.Link>
      </InformationHighlight>
    );
  },
};
