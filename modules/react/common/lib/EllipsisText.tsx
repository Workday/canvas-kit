import {CSProps, createStyles, handleCsProp} from '@workday/canvas-kit-styling';

import {createComponent} from './utils';

const ellipsisStyles = createStyles({
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
});

export interface EllipsisTextProps extends CSProps {
  children: React.ReactNode;
}

// The explicit type keeps the emitted declaration on the public `./utils` path. Without it,
// TypeScript names the type by its source file inside canvas-kit-headless-react.
export const EllipsisText: import('./utils').ElementComponent<'span', EllipsisTextProps> =
  createComponent('span')({
    displayName: 'EllipsisText',
    Component({children, ...elemProps}: EllipsisTextProps, ref, Element) {
      return (
        <Element ref={ref} {...handleCsProp(elemProps, ellipsisStyles)}>
          {children}
        </Element>
      );
    },
  });
