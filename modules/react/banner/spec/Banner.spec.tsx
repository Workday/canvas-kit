import {render, screen} from '@testing-library/react';

import {Banner} from '@workday/canvas-kit-react/banner';

describe('Banner', () => {
  it('should render Banner.Icon as the element passed to `as`, with the styled icon', () => {
    render(
      <Banner>
        <Banner.Icon as="i" />
      </Banner>
    );
    const icon = screen.getByRole('button').firstElementChild;

    expect(icon?.tagName).toBe('I');
    expect(icon).toHaveAttribute('data-part', 'exclamation-triangle-icon');
    expect(icon).toHaveAttribute('class');
    expect(icon?.querySelector('svg')).toHaveClass('wd-icon-exclamation-triangle');
  });
});
