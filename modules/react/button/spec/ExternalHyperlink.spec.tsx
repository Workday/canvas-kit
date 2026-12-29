import {render, screen} from '@testing-library/react';
import * as React from 'react';

import {ExternalHyperlink, externalHyperlinkStencil} from '@workday/canvas-kit-react/button';

describe('ExternalHyperlink', () => {
  // The names are public API and must match the headless `ExternalHyperlink`
  it('should render each stencil part with its public `data-part` name', () => {
    render(
      <ExternalHyperlink href="#details" iconLabel="Opens in a new window">
        Details
      </ExternalHyperlink>
    );
    const {externalHyperlinkChildren, externalHyperlinkIcon} = externalHyperlinkStencil.parts;

    expect(externalHyperlinkChildren['data-part']).toBe('external-hyperlink-children');
    expect(externalHyperlinkIcon['data-part']).toBe('external-hyperlink-icon');
    expect(screen.getByText('Details')).toHaveAttribute('data-part', 'external-hyperlink-children');
    expect(screen.getByRole('img', {name: 'Opens in a new window'})).toHaveAttribute(
      'data-part',
      'external-hyperlink-icon'
    );
  });
});
