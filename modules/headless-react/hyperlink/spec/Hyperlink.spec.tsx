import {render, screen} from '@testing-library/react';

import {Hyperlink} from '@workday/canvas-kit-headless-react/hyperlink';

describe('Hyperlink', () => {
  verifyComponent(Hyperlink, {});

  it('should render a link', () => {
    render(<Hyperlink href="#details">Details</Hyperlink>);

    expect(screen.getByRole('link', {name: 'Details'})).toHaveAttribute('href', '#details');
  });

  it('should forward a className and render no styles or other classes', () => {
    render(
      <Hyperlink href="#details" className="my-link">
        Details
      </Hyperlink>
    );
    const link = screen.getByRole('link', {name: 'Details'});

    expect(link).toHaveAttribute('class', 'my-link');
    expect(link).not.toHaveAttribute('style');
  });
});
