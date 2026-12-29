import {render, screen} from '@testing-library/react';

import {CountBadge} from '@workday/canvas-kit-headless-react/badge';

describe('CountBadge', () => {
  verifyComponent(CountBadge, {});

  it('should render 0 by default', () => {
    render(<CountBadge data-testid="badge" />);

    expect(screen.getByTestId('badge')).toHaveTextContent('0');
  });

  it('should render the count when it is below the limit', () => {
    render(<CountBadge data-testid="badge" count={42} />);

    expect(screen.getByTestId('badge')).toHaveTextContent('42');
  });

  it('should render `{limit - 1}+` when the count reaches the limit', () => {
    render(<CountBadge data-testid="badge" count={100} limit={100} />);

    expect(screen.getByTestId('badge')).toHaveTextContent('99+');
  });

  it('should forward a className and render no styles or other classes', () => {
    render(<CountBadge data-testid="badge" className="my-badge" />);
    const badge = screen.getByTestId('badge');

    expect(badge).toHaveAttribute('class', 'my-badge');
    expect(badge).not.toHaveAttribute('style');
  });
});
