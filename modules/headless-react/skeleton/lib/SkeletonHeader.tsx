import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * A placeholder for a heading, as a `div` with no styles. Give it a size with your own CSS.
 */
export const SkeletonHeader = createComponent('div')({
  displayName: 'Skeleton.Header',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
