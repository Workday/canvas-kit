import {render, screen} from '@testing-library/react';

import {StatusIndicator} from '@workday/canvas-kit-headless-react/status-indicator';
import {checkCircleIcon} from '@workday/canvas-system-icons-web';

describe('StatusIndicator', () => {
  verifyComponent(StatusIndicator, {});

  describe('StatusIndicator.Label', () => {
    verifyComponent(StatusIndicator.Label, {});
  });

  it('should render the icon and label', () => {
    render(
      <StatusIndicator data-testid="status">
        <StatusIndicator.Icon icon={checkCircleIcon} />
        <StatusIndicator.Label>Published</StatusIndicator.Label>
      </StatusIndicator>
    );

    const status = screen.getByTestId('status');
    expect(status.querySelector('svg')).toHaveClass('wd-icon-check-circle');
    expect(status).toHaveTextContent('Published');
  });

  it('should render no icon element when no icon is set', () => {
    render(
      <StatusIndicator data-testid="status">
        <StatusIndicator.Icon icon={undefined as any} />
        <StatusIndicator.Label>Published</StatusIndicator.Label>
      </StatusIndicator>
    );

    expect(screen.getByTestId('status').children).toHaveLength(1);
  });

  it('should forward a className to each part and render no styles', () => {
    render(
      <StatusIndicator data-testid="status" className="my-status">
        <StatusIndicator.Icon icon={checkCircleIcon} className="my-icon" />
        <StatusIndicator.Label className="my-label">Published</StatusIndicator.Label>
      </StatusIndicator>
    );
    const status = screen.getByTestId('status');

    expect(status).toHaveAttribute('class', 'my-status');
    expect(status.children[0]).toHaveAttribute('class', 'my-icon');
    expect(status.children[1]).toHaveAttribute('class', 'my-label');
    [status, ...Array.from(status.children)].forEach(element => {
      expect(element).not.toHaveAttribute('style');
    });
  });
});
