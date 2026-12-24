import {createComponent} from '@workday/canvas-kit-headless-react/common';

import {useSkeletonTextLines} from './useSkeletonTextLines';

export interface SkeletonTextProps {
  /**
   * The number of lines. Each is a `div` with `data-part="skeleton-text-lines"`. With no lines,
   * nothing renders.
   * @default 2
   */
  lineCount?: number;
}

/**
 * Placeholder lines for text, in a `div` with no styles.
 */
export const SkeletonText = createComponent('div')({
  displayName: 'Skeleton.Text',
  Component: ({lineCount, ...elemProps}: SkeletonTextProps, ref, Element) => {
    const lines = useSkeletonTextLines(lineCount);

    return lines.length > 0 ? (
      <Element ref={ref} {...elemProps}>
        {lines.map((lineProps, index) => (
          <div key={index} {...lineProps} />
        ))}
      </Element>
    ) : null;
  },
});
