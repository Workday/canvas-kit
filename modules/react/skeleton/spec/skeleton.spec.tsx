import {render} from '@testing-library/react';
import * as React from 'react';

import {Skeleton} from '../lib/Skeleton';

describe('Skeleton', () => {
  it('should render', () => {
    const screen = render(
      <Skeleton>
        <span>Hello</span>
      </Skeleton>
    );

    expect(screen.container).toHaveTextContent('Hello');
  });

  it('Skeleton should spread extra props', () => {
    const screen = render(<Skeleton data-propspread="test" />);
    expect(screen.container.firstChild).toHaveAttribute('data-propspread', 'test');
  });

  // The names are public API and must match the headless `Skeleton`
  it('should render its label and text lines with their public `data-part` names', () => {
    const {container, getByText} = render(
      <Skeleton>
        <Skeleton.Text lineCount={3} />
      </Skeleton>
    );

    expect(getByText('Loading')).toHaveAttribute('data-part', 'skeleton-accessible-hide');
    expect(container.querySelectorAll('[data-part="skeleton-text-lines"]')).toHaveLength(3);
  });

  describe('Accessibility', () => {
    it('should add aria-hidden to all of the children', () => {
      const screen = render(
        <Skeleton>
          <span data-testid="span">Hello</span>
        </Skeleton>
      );

      expect(screen.getByTestId('span').parentElement).toHaveAttribute('aria-hidden', 'true');
    });

    it('should have a text element with the loading label', () => {
      const screen = render(
        <Skeleton>
          <span data-testid="span">Hello</span>
        </Skeleton>
      );

      expect(screen.container).toHaveTextContent('Loading');
    });

    it('should have a text element with a custom loading label', () => {
      const screen = render(
        <Skeleton aria-label="Loading items">
          <span data-testid="span">Hello</span>
        </Skeleton>
      );

      expect(screen.container).toHaveTextContent('Loading items');
    });
  });
});
