import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * A placeholder for a graphic, such as an icon or avatar, as a `div` with no styles. Give it a size
 * with your own CSS.
 */
export const SkeletonShape = createComponent('div')({
  displayName: 'Skeleton.Shape',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
