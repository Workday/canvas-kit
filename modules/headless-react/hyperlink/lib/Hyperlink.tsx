import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * An `a` element with no styles or classes. Style it with your own CSS through `className` and the
 * state contract (`:hover`, `:focus-visible`, `:visited`).
 */
export const Hyperlink = createComponent('a')({
  displayName: 'Hyperlink',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
