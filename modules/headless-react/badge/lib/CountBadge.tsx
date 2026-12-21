import {createComponent} from '@workday/canvas-kit-headless-react/common';

export interface CountBadgeProps {
  /**
   * Sets the count displayed in the badge
   *
   * @default 0
   */
  count?: number;
  /**
   * Sets the maximum count to display before formatting the number.
   * E.g. Given a count of `100` and a limit of `100`, the badge would display `99+`.
   *
   * @default 1000
   */
  limit?: number;
}

/**
 * A `span` that shows a count, formatted as `{limit - 1}+` once it reaches `limit`. It renders no
 * styles or classes.
 */
export const CountBadge = createComponent('span')({
  displayName: 'CountBadge',
  Component: ({count = 0, limit = 1000, ...elemProps}: CountBadgeProps, ref, Element) => {
    const formattedCount = count < limit ? `${count}` : `${limit - 1}+`;

    return (
      <Element ref={ref} {...elemProps}>
        {formattedCount}
      </Element>
    );
  },
});
