import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * A `div` with three dot elements and no styles. Style and animate the dots through
 * `[data-part="loading-animation-dot"]`.
 */
export const LoadingDots = createComponent('div')({
  displayName: 'LoadingDots',
  Component: (elemProps: {}, ref, Element) => {
    return (
      <Element ref={ref} {...elemProps}>
        <div data-part="loading-animation-dot" />
        <div data-part="loading-animation-dot" />
        <div data-part="loading-animation-dot" />
      </Element>
    );
  },
});
