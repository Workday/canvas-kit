import {createComponent} from '@workday/canvas-kit-headless-react/common';

/**
 * The count of a `Pill`, as a `span` with no styles.
 */
export const PillCount = createComponent('span')({
  displayName: 'Pill.Count',
  Component: (elemProps: {}, ref, Element) => {
    return <Element ref={ref} {...elemProps} />;
  },
});
