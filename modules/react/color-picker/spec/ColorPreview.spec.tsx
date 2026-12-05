import {render} from '@testing-library/react';
import * as React from 'react';

import {ErrorType} from '@workday/canvas-kit-react/common';
import {system} from '@workday/canvas-tokens-web';

import {ColorPreview} from '../lib/ColorPreview';

const id = 'color-preview';
const value = 'eee';

describe('ColorPreview', () => {
  verifyComponent(ColorPreview, {});

  describe('when rendered', () => {
    describe('with a value', () => {
      test('should render ColorPreview with value', () => {
        const {getByTestId} = render(<ColorPreview value={value} data-testid={id} />);
        expect(getByTestId(id)).toHaveValue(value);
      });
    });

    describe('with a value', () => {
      test('should render ColorPreview as readonly', () => {
        const {getByTestId} = render(<ColorPreview value={value} data-testid={id} />);
        expect(getByTestId(id)).toHaveAttribute('readonly');
      });
    });

    describe('with disabled attribute', () => {
      test('should render a disabled ColorPreview', () => {
        const {getByTestId} = render(
          <ColorPreview value={value} disabled={true} data-testid={id} />
        );
        expect(getByTestId(id)).toBeDisabled();
      });
    });

    describe('with an id', () => {
      test('should render a ColorPreview with an id', () => {
        const {getByTestId} = render(<ColorPreview id="my-id" value={value} data-testid={id} />);
        expect(getByTestId(id)).toHaveAttribute('id', 'my-id');
      });
    });

    describe('without a value', () => {
      test('should render a ColorPreview with an id', () => {
        const {getByTestId} = render(<ColorPreview id="my-id" value="eee" data-testid={id} />);
        expect(getByTestId(id)).toHaveAttribute('id', 'my-id');
      });
    });

    describe('with a value that has a hash', () => {
      test('the value is stripped', () => {
        const {getByTestId} = render(<ColorPreview value={'#eee'} data-testid={id} />);
        expect(getByTestId(id)).toHaveValue(value);
      });
    });

    describe('with a value more than 6 characters in length', () => {
      test('the value is stripped', () => {
        const {getByTestId} = render(<ColorPreview value={'123456789'} data-testid={id} />);
        expect(getByTestId(id)).toHaveValue('123456');
      });
    });
  });
});

describe('ColorPreview hover', () => {
  // Returns the emitted hover rules that reset the border to the base color for the rendered element
  const getHoverResetSelectors = (element: HTMLElement) => {
    const classes = element.className.split(' ');
    const css = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent)
      .join('\n');
    // Emitted CSS contains resolved `var(...)` values, so compare against the token's own value
    const baseBorder = system.legacy.color.border.inverse.default;
    // Split the emitted CSS into `selector{declarations}` pairs
    return Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g))
      .filter(([, , body]) => body.includes(`border-color:${baseBorder};`))
      .map(([, selector]) => selector)
      .filter(
        selector => selector.includes(':hover') && classes.some(cls => selector.includes(`.${cls}`))
      );
  };

  test('should reset the input hover border so hovering a linked label does not style the read-only preview', () => {
    const {getByTestId} = render(<ColorPreview value={value} data-testid={id} />);
    const classes = getByTestId(id).className.split(' ');
    const hoverResetSelectors = getHoverResetSelectors(getByTestId(id));
    const hasSpecificity = (selector: string) =>
      classes.some(cls => selector.includes(`.${cls}.${cls}`));

    expect(
      hoverResetSelectors.some(selector => selector.includes(':hover') && hasSpecificity(selector))
    ).toBe(true);
    expect(
      hoverResetSelectors.some(selector => selector.includes('.hover') && hasSpecificity(selector))
    ).toBe(true);
    expect(
      hoverResetSelectors.every(selector => selector.includes(':not(:focus-visible):not(.focus)'))
    ).toBe(true);
  });

  test.each([ErrorType.Error, ErrorType.Caution])(
    'should not reset the hover border when error is %s so the error border is kept',
    error => {
      const {getByTestId} = render(<ColorPreview value={value} error={error} data-testid={id} />);
      expect(getHoverResetSelectors(getByTestId(id))).toHaveLength(0);
    }
  );
});
