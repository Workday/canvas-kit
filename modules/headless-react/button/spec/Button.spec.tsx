import {fireEvent, render, screen} from '@testing-library/react';

import {Button} from '@workday/canvas-kit-headless-react/button';
import {SystemIcon} from '@workday/canvas-kit-headless-react/icon';
import {plusIcon} from '@workday/canvas-system-icons-web';

describe('Button', () => {
  verifyComponent(Button, {});

  it('should render a button with type="button"', () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole('button', {name: 'Save'})).toHaveAttribute('type', 'button');
  });

  it('should let the consumer change the type', () => {
    render(<Button type="submit">Save</Button>);

    expect(screen.getByRole('button', {name: 'Save'})).toHaveAttribute('type', 'submit');
  });

  it('should forward a className and render no styles or other classes', () => {
    render(<Button className="my-button">Save</Button>);
    const button = screen.getByRole('button', {name: 'Save'});

    expect(button).toHaveAttribute('class', 'my-button');
    expect(button).not.toHaveAttribute('style');
  });

  it('should not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>
    );

    fireEvent.click(screen.getByRole('button', {name: 'Save'}));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('should take its accessible name from aria-label for an icon-only button', () => {
    render(
      <Button aria-label="Add">
        <SystemIcon icon={plusIcon} />
      </Button>
    );

    expect(screen.getByRole('button', {name: 'Add'})).toBeInTheDocument();
  });
});
