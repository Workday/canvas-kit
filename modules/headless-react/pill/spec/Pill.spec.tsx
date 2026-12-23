import {fireEvent, render, screen} from '@testing-library/react';
import React from 'react';

import {Pill, usePillModel} from '@workday/canvas-kit-headless-react/pill';
import {checkIcon} from '@workday/canvas-system-icons-web';

describe('Pill', () => {
  verifyComponent(Pill, {});

  describe('Pill.Avatar', () => {
    verifyComponent(Pill.Avatar, {modelFn: usePillModel, props: {name: 'Regina Skeltor'}});
  });

  describe('Pill.Count', () => {
    verifyComponent(Pill.Count, {});
  });

  describe('Pill.Icon', () => {
    verifyComponent(Pill.Icon, {modelFn: usePillModel, props: {'aria-label': 'Add'}});
  });

  describe('Pill.Label', () => {
    verifyComponent(Pill.Label, {modelFn: usePillModel});
  });

  it('should render an interactive pill as a button', () => {
    const onClick = vi.fn();
    render(<Pill onClick={onClick}>Shoes</Pill>);

    fireEvent.click(screen.getByRole('button', {name: 'Shoes'}));

    expect(onClick).toHaveBeenCalled();
  });

  it('should disable the button of a disabled interactive pill', () => {
    render(<Pill disabled>Shoes</Pill>);

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('should render a read only pill as a span with the model id', () => {
    render(
      <Pill variant="readOnly" id="pill">
        Shoes
      </Pill>
    );
    const pill = screen.getByText('Shoes');

    expect(pill.tagName).toBe('SPAN');
    expect(pill).toHaveAttribute('id', 'pill');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('should not give a removable pill the model id', () => {
    render(<Pill variant="removable">Shoes</Pill>);
    const pill = screen.getByText('Shoes');

    expect(pill.tagName).toBe('SPAN');
    expect(pill).not.toHaveAttribute('id');
  });

  it.each(['readOnly', 'removable'] as const)(
    'should use the element passed to `as` for a %s pill',
    variant => {
      render(
        <Pill variant={variant} as="div">
          Shoes
        </Pill>
      );

      expect(screen.getByText('Shoes').tagName).toBe('DIV');
    }
  );

  it.each(['readOnly', 'removable'] as const)(
    'should mark a disabled %s pill with `data-disabled`',
    variant => {
      const {container, rerender} = render(
        <Pill variant={variant} disabled>
          Shoes
        </Pill>
      );

      expect(container.firstChild).toHaveAttribute('data-disabled', '');

      rerender(<Pill variant={variant}>Shoes</Pill>);

      expect(container.firstChild).not.toHaveAttribute('data-disabled');
    }
  );

  it('should name the remove button from its label and the pill label', () => {
    render(
      <Pill variant="removable" id="pill">
        <Pill.Label>Shoes</Pill.Label>
        <Pill.IconButton aria-label="Remove" />
      </Pill>
    );
    const button = screen.getByRole('button', {name: 'Remove Shoes'});

    expect(button).toHaveAttribute('aria-labelledby', 'removable-pill label-pill');
    expect(screen.getByText('Shoes')).toHaveAttribute('id', 'label-pill');
  });

  it('should disable the remove button of a disabled pill', () => {
    render(
      <Pill variant="removable" disabled>
        <Pill.IconButton aria-label="Remove" />
      </Pill>
    );

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('should forward the ref, className and `as` to the remove button', () => {
    const ref = React.createRef<HTMLButtonElement>();
    const {rerender} = render(
      <Pill variant="removable">
        <Pill.IconButton aria-label="Remove" ref={ref} className="my-button" />
      </Pill>
    );

    expect(ref.current).toBe(screen.getByRole('button'));
    expect(ref.current).toHaveAttribute('class', 'my-button');

    rerender(
      <Pill variant="removable">
        <Pill.IconButton aria-label="Remove" as="div" />
      </Pill>
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('should show the remove icon by default', () => {
    render(
      <Pill variant="removable">
        <Pill.IconButton aria-label="Remove" />
      </Pill>
    );
    const icon = screen.getByRole('button').firstElementChild;

    expect(icon).toHaveAttribute('data-part', 'pill-icon-button-icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon?.querySelector('svg')).toHaveClass('wd-icon-x-small');
  });

  it('should show the icon passed to `Pill.IconButton`', () => {
    render(
      <Pill variant="removable">
        <Pill.IconButton aria-label="Done" icon={checkIcon} />
      </Pill>
    );

    expect(screen.getByRole('button').querySelector('svg')).toHaveClass('wd-icon-check');
  });

  it('should show a plus icon by default in `Pill.Icon`', () => {
    render(
      <Pill>
        <Pill.Icon aria-label="Add" />
      </Pill>
    );

    expect(screen.getByRole('img', {name: 'Add'}).querySelector('svg')).toHaveClass('wd-icon-plus');
  });

  it('should show the icon passed to `Pill.Icon`', () => {
    render(
      <Pill>
        <Pill.Icon aria-label="Done" icon={checkIcon} />
      </Pill>
    );

    expect(screen.getByRole('img', {name: 'Done'}).querySelector('svg')).toHaveClass(
      'wd-icon-check'
    );
  });

  it('should render a decorative avatar', () => {
    render(
      <Pill>
        <Pill.Avatar name="Regina Skeltor" />
      </Pill>
    );

    expect(screen.getByText('RS')).toHaveAttribute('aria-hidden', 'true');
  });

  it('should forward a className to the pill and its parts', () => {
    const {container} = render(
      <Pill variant="removable" className="my-pill">
        <Pill.Avatar name="Regina Skeltor" className="my-avatar" />
        <Pill.Icon aria-label="Add" className="my-icon" />
        <Pill.Label className="my-label">Shoes</Pill.Label>
        <Pill.Count className="my-count">3</Pill.Count>
      </Pill>
    );
    const pill = container.firstElementChild!;
    const [avatar, icon, label, count] = Array.from(pill.children);

    expect(pill).toHaveAttribute('class', 'my-pill');
    expect(avatar).toHaveAttribute('class', 'my-avatar');
    expect(icon).toHaveAttribute('class', 'my-icon');
    expect(label).toHaveAttribute('class', 'my-label');
    expect(count).toHaveAttribute('class', 'my-count');
  });

  it('should render no styles or classes', () => {
    const {container} = render(
      <Pill variant="removable">
        <Pill.Avatar name="Regina Skeltor" />
        <Pill.Label>Shoes</Pill.Label>
        <Pill.Count>3</Pill.Count>
      </Pill>
    );

    expect(container.querySelector('[class], [style]')).not.toBeInTheDocument();
  });
});
