import {render, screen} from '@testing-library/react';

import {LoadingDots} from '@workday/canvas-kit-headless-react/loading-dots';

describe('LoadingDots', () => {
  verifyComponent(LoadingDots, {});

  it('should render three dots', () => {
    render(<LoadingDots data-testid="dots" />);

    expect(
      screen.getByTestId('dots').querySelectorAll('[data-part="loading-animation-dot"]')
    ).toHaveLength(3);
  });

  it('should forward a className and render no styles or other classes', () => {
    render(<LoadingDots data-testid="dots" className="my-dots" />);
    const dots = screen.getByTestId('dots');

    expect(dots).toHaveAttribute('class', 'my-dots');
    expect(dots).not.toHaveAttribute('style');
    dots.querySelectorAll('[data-part]').forEach(dot => {
      expect(dot).not.toHaveAttribute('class');
      expect(dot).not.toHaveAttribute('style');
    });
  });
});
