/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from '@emotion/react';
import {render, screen} from '@testing-library/react';

import {mergeProps} from '@workday/canvas-kit-react/common';

describe('mergeProps', () => {
  it('should merge css props, overriding properties of the target', () => {
    const target = {
      css: {padding: 8, margin: 12},
    };
    const source = {
      css: {padding: 4, fontSize: 16},
    };

    const mergedProps = mergeProps(target, source);
    render(<div data-testid="test" {...mergedProps} />);

    expect(screen.getByTestId('test')).toHaveStyle({
      padding: '4px',
      margin: '12px',
      fontSize: '16px',
    });
  });
});
