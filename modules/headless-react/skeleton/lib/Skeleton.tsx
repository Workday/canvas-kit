import * as React from 'react';

import {AccessibleHide, createComponent} from '@workday/canvas-kit-headless-react/common';

import {SkeletonHeader} from './SkeletonHeader';
import {SkeletonShape} from './SkeletonShape';
import {SkeletonText} from './SkeletonText';
import {useSkeleton} from './useSkeleton';

export interface SkeletonProps {
  /**
   * The text screen readers announce while content loads. It's rendered as visually hidden text,
   * `data-part="skeleton-accessible-hide"`, and the attribute isn't applied to the container.
   * @default 'Loading'
   */
  'aria-label'?: string;
  children?: React.ReactNode;
}

/**
 * A loading placeholder. Its only styles hide the label visually. The placeholders are in a
 * container hidden from screen readers, `data-part="skeleton-content"`.
 */
export const Skeleton = createComponent('div')({
  displayName: 'Skeleton',
  Component: ({children, 'aria-label': ariaLabel, ...elemProps}: SkeletonProps, ref, Element) => {
    const {labelProps, contentProps} = useSkeleton({'aria-label': ariaLabel});

    return (
      <Element ref={ref} {...elemProps}>
        <AccessibleHide {...labelProps} />
        <div data-part="skeleton-content" {...contentProps}>
          {children}
        </div>
      </Element>
    );
  },
  subComponents: {
    /**
     * A placeholder for header content, such as headings.
     */
    Header: SkeletonHeader,
    /**
     * Placeholder lines for text content, such as paragraphs.
     */
    Text: SkeletonText,
    /**
     * A placeholder for graphic elements, such as icons, avatars and small images.
     */
    Shape: SkeletonShape,
  },
});
