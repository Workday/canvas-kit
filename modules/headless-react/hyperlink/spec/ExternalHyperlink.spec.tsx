import {render, screen} from '@testing-library/react';
import * as React from 'react';

import {ExternalHyperlink} from '@workday/canvas-kit-headless-react/hyperlink';

describe('ExternalHyperlink', () => {
  verifyComponent(ExternalHyperlink, {});

  it('should render a link that opens in a new window', () => {
    render(<ExternalHyperlink href="#details">Details</ExternalHyperlink>);
    const link = screen.getByRole('link', {name: 'Details'});

    expect(link).toHaveAttribute('href', '#details');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });

  it('should let the consumer change the target and rel', () => {
    render(
      <ExternalHyperlink href="#details" target="_self" rel="author">
        Details
      </ExternalHyperlink>
    );
    const link = screen.getByRole('link');

    expect(link).toHaveAttribute('target', '_self');
    expect(link).toHaveAttribute('rel', 'author');
  });

  it('should label the icon with iconLabel and include it in the name of the link', () => {
    render(
      <ExternalHyperlink href="#details" iconLabel="Opens in a new window">
        Details
      </ExternalHyperlink>
    );

    expect(screen.getByRole('img', {name: 'Opens in a new window'})).toHaveAttribute(
      'data-part',
      'external-hyperlink-icon'
    );
    expect(
      screen.getByRole('link', {name: /^Details\s*Opens in a new window$/})
    ).toBeInTheDocument();
  });

  it('should forward a className and ref to the link and render no styles', () => {
    const ref = React.createRef<HTMLAnchorElement>();
    render(
      <ExternalHyperlink href="#details" className="my-link" ref={ref}>
        Details
      </ExternalHyperlink>
    );
    const link = screen.getByRole('link');

    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute('class', 'my-link');
    expect(link).not.toHaveAttribute('style');
    expect(link.querySelector('[data-part="external-hyperlink-children"]')).toHaveTextContent(
      'Details'
    );
    expect(link.querySelector('[data-part="external-hyperlink-icon"]')).not.toHaveAttribute(
      'class'
    );
  });

  it('should keep its behavior when rendered as another element', () => {
    render(
      <ExternalHyperlink as="button" iconLabel="Opens in a new window">
        Details
      </ExternalHyperlink>
    );
    const button = screen.getByRole('button', {name: /^Details\s*Opens in a new window$/});

    expect(button).toHaveAttribute('target', '_blank');
    expect(button).toHaveAttribute('rel', 'noreferrer');
  });
});
