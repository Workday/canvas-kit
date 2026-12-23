import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * The image of an `Avatar`, as an `img` with no styles.
 */
export const AvatarImage = createComponent('img')({
  displayName: 'AvatarImage',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
