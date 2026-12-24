import {isInaccessible, render, screen} from '@testing-library/react';
import React from 'react';

import {
  Skeleton,
  SkeletonHeader,
  SkeletonShape,
  SkeletonText,
} from '@workday/canvas-kit-headless-react/skeleton';

describe('Skeleton', () => {
  verifyComponent(SkeletonHeader, {});
  verifyComponent(SkeletonShape, {});
  verifyComponent(SkeletonText, {});

  it('should announce "Loading" by default in visually hidden text', () => {
    render(<Skeleton />);
    const label = screen.getByText('Loading');

    expect(label).toHaveAttribute('data-part', 'skeleton-accessible-hide');
    expect(label).toHaveStyle({position: 'absolute', width: '1px', height: '1px'});
    expect(isInaccessible(label)).toBe(false);
  });

  it('should announce `aria-label` and not apply it to the container', () => {
    const {container} = render(<Skeleton aria-label="Loading items" />);

    expect(screen.getByText('Loading items')).toBeInTheDocument();
    expect(container.firstChild).not.toHaveAttribute('aria-label');
  });

  it('should hide the placeholders from assistive technology', () => {
    render(
      <Skeleton>
        <span>Placeholder</span>
      </Skeleton>
    );
    const content = screen.getByText('Placeholder').parentElement!;

    expect(content).toHaveAttribute('data-part', 'skeleton-content');
    expect(content).toHaveAttribute('aria-hidden', 'true');
  });

  it('should forward the ref, className, attributes and `as` to the container', () => {
    const ref = React.createRef<HTMLElement>();
    const {container} = render(
      <Skeleton as="section" ref={ref} className="my-skeleton" id="skeleton" />
    );

    expect(ref.current).toBe(container.firstChild);
    expect(ref.current?.tagName).toBe('SECTION');
    expect(ref.current).toHaveAttribute('class', 'my-skeleton');
    expect(ref.current).toHaveAttribute('id', 'skeleton');
  });

  it('should forward a className to each part', () => {
    const {container} = render(
      <>
        <Skeleton.Header className="my-header" />
        <Skeleton.Text className="my-text" />
        <Skeleton.Shape className="my-shape" />
      </>
    );
    const [header, text, shape] = Array.from(container.children);

    expect(header).toHaveAttribute('class', 'my-header');
    expect(text).toHaveAttribute('class', 'my-text');
    expect(shape).toHaveAttribute('class', 'my-shape');
  });

  it.each([
    [undefined, 2],
    [1, 1],
    [4, 4],
    [2.5, 2],
  ])('should render %s as %i lines of text', (lineCount, expected) => {
    const {container} = render(<Skeleton.Text lineCount={lineCount} />);

    expect(container.querySelectorAll('[data-part="skeleton-text-lines"]')).toHaveLength(expected);
  });

  it.each([0, -3])('should render nothing for %i lines of text', lineCount => {
    const {container} = render(<Skeleton.Text lineCount={lineCount} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('should render no styles or classes apart from hiding the label', () => {
    const {container} = render(
      <Skeleton>
        <Skeleton.Header />
        <Skeleton.Text />
        <Skeleton.Shape />
      </Skeleton>
    );
    const styled = container.querySelectorAll('[class], [style]');

    expect(Array.from(styled)).toEqual([screen.getByText('Loading')]);
  });
});
